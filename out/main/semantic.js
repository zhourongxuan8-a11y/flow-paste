"use strict";
const fs=require("node:fs"),path=require("node:path");
const {createHash}=require("node:crypto");
const {pipeline}=require("node:stream/promises");
const base="https://huggingface.co/Xenova/multilingual-e5-small/resolve/761b726dd34fb83930e26aab4e9ac3899aa1fa78/";
const files=[
  ["sentencepiece.bpe.model",5069051,"cfc8146abe2a0488e9e2a0c56de7952f7c11ab059eca145a0a727afce0db2865"],
  ["onnx/model_int8.onnx",118054593,"4d24e2bc01a447951524466ef533e52944bf48509e6552810bcee1a2711cb02c"]
];
async function transfer(source,target,size,expected,progress,signal){
  let bytes=0;
  const hash=createHash("sha256");
  await pipeline(source,async function*(input){
    for await(const chunk of input){
      if((bytes+=chunk.length)>size)throw Error("文件大小异常");
      hash.update(chunk);progress(chunk.length);
      yield chunk;
    }
  },fs.createWriteStream(target,{flags:"wx"}),{signal});
  if(bytes!==size || hash.digest("hex")!==expected)throw Error("模型文件校验失败");
}
exports.service=({root,electron,notify,call,enabled,save,visible,owner})=>{
  const dir=path.join(root,"e5-int8-v1");
  let download,percent=0,child,idle,serial=0,pending,verified=false;
  const state=()=>({busy:!!download,percent,ready:files.every(([name,size])=>{
    try{return fs.statSync(path.join(dir,path.basename(name))).size===size}catch{return false}
  })});
  const report=()=>notify("semanticState",state());
  function release(){
    clearTimeout(idle);
    const previous=child;
    child=null;
    pending?.reject(Error("语义搜索已停止"));
    pending=null;
    previous?.kill();
  }
  function cancel(){
    serial++;
    if(!pending)return;
    pending.resolve(null);
    pending=null;
    child?.postMessage({id:serial,cancel:true});
  }
  async function install(folder){
    if(download)return;
    download=new AbortController();
    const signal=AbortSignal.any([download.signal,AbortSignal.timeout(600000)]);
    let total=0;
    percent=0;report();
    try{
      await fs.promises.mkdir(dir,{recursive:true});
      for(const [name,size,hash] of files){
        const file=path.join(dir,path.basename(name));
        const temp=file+".part";
        await fs.promises.rm(temp,{force:true});
        let source;
        if(folder)source=fs.createReadStream(path.join(folder,path.basename(name)));
        else{
          const response=await electron.net.fetch(base+name,{credentials:"omit",cache:"no-store",signal});
          if(!response.ok)throw Error("模型下载失败");
          source=response.body;
        }
        await transfer(source,temp,size,hash,n=>{
          total+=n;
          const value=Math.floor(total*100/files.reduce((sum,row)=>sum+row[1],0));
          if(value!==percent){percent=value;report()}
        },signal);
        signal.throwIfAborted();
        await fs.promises.rename(temp,file);
      }
      signal.throwIfAborted();
      verified=true;
      await save(true);
    }catch(e){
      if(!download.signal.aborted)throw Error(folder?"导入失败，请选择包含原版模型和词表的文件夹。":"下载或校验失败，请重试或导入离线模型。");
    }finally{
      for(const [name] of files)await fs.promises.rm(path.join(dir,path.basename(name)+".part"),{force:true}).catch(()=>{});
      download=null;report();
    }
  }
  async function verify(){
    if(verified)return;
    for(const [name,size,hash] of files){
      const file=path.join(dir,path.basename(name));
      const digest=createHash("sha256");
      if((await fs.promises.stat(file)).size!==size)throw Error("模型不完整");
      for await(const data of fs.createReadStream(file))digest.update(data);
      if(digest.digest("hex")!==hash)throw Error("模型文件校验失败");
    }
    verified=true;
  }
  function compute(id,docs,search){
    clearTimeout(idle);
    if(!child){
      const processHandle=electron.utilityProcess.fork(path.join(__dirname,"semantic-worker.js"),[],{serviceName:"Flow Paste E5"});
      child=processHandle;
      processHandle.on("exit",()=>{
        if(child!==processHandle)return;
        child=null;
        pending?.reject(Error("模型进程意外退出"));
        pending=null;
      });
      processHandle.on("message",result=>{
        if(child!==processHandle || result.id!==pending?.id)return;
        if(result.error)release();
        else {
          clearTimeout(idle);
          idle=setTimeout(release,30000);
          pending.resolve(result);pending=null;
        }
      });
    }
    idle=setTimeout(release,30000);
    return new Promise((resolve,reject)=>{
      pending={id,resolve,reject};
      child.postMessage({id,dir,docs,search});
    });
  }
  async function search(q){
    cancel();
    if(!enabled() || !visible() || !q.search?.trim() || !(q.library || q.quick))return [];
    const id=serial;
    let done=0,query;
    try{
      await verify();
      while(id===serial){
        const docs=await call("semanticMissing",q);
        if(id!==serial)return [];
        if(!docs.length && query)break;
        const result=await compute(id,docs,query?"":q.search.trim());
        if(!result || id!==serial)return [];
        query ??= result.query;
        if(result.rows.length){
          await call("semanticSave",result.rows);
          done+=result.rows.length;
          if(id===serial)notify("semanticProgress",done);
        }
        if(docs.length<24)break;
      }
      return id===serial ? await call("semanticRank",q,query) : [];
    }catch{
      if(id===serial)throw Error("语义搜索不可用，请在设置中重新下载模型。");
      return [];
    }
  }
  async function manage(action){
    if(action==="cancel")download?.abort();
    if(action==="download")await install();
    if(action==="import" && !download){
      const r=await electron.dialog.showOpenDialog(owner(),{title:"选择含 model_int8.onnx 和 sentencepiece.bpe.model 的文件夹",properties:["openDirectory"]});
      if(!r.canceled)await install(r.filePaths[0]);
    }
    if(action==="enable" && !download){await verify();await save(true)}
    if((action==="disable"||action==="remove") && !download){
      cancel();release();await save(false);
      if(action==="remove"){
        verified=false;
        for(const [name] of files)await fs.promises.rm(path.join(dir,path.basename(name)),{force:true});
        await call("clearVectors");
      }
    }
    return state();
  }
  return {manage,install,cancel,search,stop(){download?.abort();cancel();release()}};
};
