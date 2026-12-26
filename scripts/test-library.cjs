"use strict";
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const {once}=require("node:events"),{Worker}=require("node:worker_threads");
const {randomUUID,createHash}=require("node:crypto");
const dir=fs.mkdtempSync(path.resolve("work/unified-"));
const hash=b=>createHash("sha256").update(b).digest("hex");
async function open(name,task){
  const root=path.join(dir,name);
  const worker=new Worker(require.resolve("../out/main/database.js"),{workerData:{root}});
  try{
    assert((await once(worker,"message"))[0].ready);
    const call=async(method,...args)=>{
      worker.postMessage({method,args,id:1});
      const [r]=await once(worker,"message");
      if(!r.ok)throw Error(r.error);
      return r.result;
    };
    await task(call,root);await call("close");
  }finally{await worker.terminate()}
}
function item(text,type="text"){
  const now=Date.now(),id=randomUUID(),html=type==="text"?"<b>"+text+"</b>":"",rtf=type==="text"?"YWJj":"";
  return {id,type,title:text,text,html,rtf,image:"",thumb:"",width:0,height:0,source:"Test",sourcePath:"",copiedAt:now,createdAt:now,bytes:123,hash:hash(JSON.stringify([type,text,html,rtf]))};
}
const rich=item("Olá, tudo bem?"),url=item("https://example.org","link"),pic=item("","image"),other=item("普通历史");
const old=path.join(dir,"old.pastebackup"),next=path.join(dir,"new.pastebackup");
let phrase;
async function test(){
  const {clickSelection,highlighted}=await import("../out/renderer/tools.js");
  const cards=["a","b","c","d"].map(id=>({id}));
  const multi=clickSelection(cards,["a","b","c"],2,1,true,false);
  assert.deepEqual(multi.ids,["a","c"]);
  assert.equal(cards[multi.index].id,"c");
  const single=clickSelection(cards,multi.ids,multi.index,2,true,false);
  assert.equal(cards[single.index].id,"a");
  const range=clickSelection(cards,["b"],1,3,false,true);
  assert.deepEqual(clickSelection(cards,range.ids,3,2,false,true,range.anchor).ids,["b","c"]);
  assert.equal(highlighted((_,props,child)=>child,"Hello [A+B]","[a+b]")[1],"[A+B]");
  const shortReply="Olá! Quando você vai publicar o vídeo?";
  const showMatch=(text)=>highlighted((_,props,child)=>child,text,"vídeo").join("");
  assert.equal(showMatch(shortReply),shortReply);
  assert.equal(showMatch("x".repeat(200)+"vídeo?"),"…"+"x".repeat(12)+"vídeo?");
  await open("search-context",async call=>{
    const a=item("同一开头\n"+"重复".repeat(3500)+" PROJECT-123 交付时间周四");
    const b=item("同一开头\n项目稍后回复"),image=item("","image");
    a.title=b.title="同一开头";
    image.title="图片";
    a.copiedAt-=5000;
    image.copiedAt-=8000;
    await call("seed",[a,b,image]);
    await call("star",a.id);
    await call("note",b.id,"下周补报价");
    await call("ocrSave",image.id,"发货单 ABC-456");
    await call("librarySave",{kind:"profile",title:"样例地址",fields:[{name:"门牌",value:"私密样例"}],tags:[]});
    const quick=async search=>(await call("query",{quick:true,search})).items;
    assert.equal((await quick(""))[0].id,b.id);
    assert.equal((await call("query",{summary:true})).items[0].id,a.id);
    const hit=(await quick("project-123"))[0];
    assert.match(hit.matchText,/PROJECT-123 交付时间/);
    assert(hit.matchText.length<140 && !("text" in hit));
    assert.equal((await call("get",a.id)).text,a.text);
    assert.match((await quick("补报价"))[0].matchText,/备注 · 下周补报价/);
    assert.match((await quick("ABC-456"))[0].matchText,/图片文字 · 发货单/);
    assert.equal((await quick("私密样例"))[0].matchText,undefined);
    assert.equal((await quick("不存在的词")).length,0);
    assert.equal((await quick("同一开头"))[0].id,a.id);
  });
  await open("order",async call=>{
    const past=item("上个月的邀约"),fresh=item("本周的邮件");
    past.copiedAt-=15*86400000;
    await call("seed",[past,fresh]);
    await call("keep",[fresh.id],true);
    await new Promise(r=>setTimeout(r,10));
    await call("keep",[past.id],true);
    const order=async()=> (await call("query",{library:true})).items.map(c=>c.id);
    assert.deepEqual(await order(),[past.id,fresh.id],"新加入的旧记录应在常用前面");
    assert.equal((await call("query",{})).items[0].id,fresh.id);
    await call("update",fresh.id,{tags:["邮件"]});
    assert.deepEqual(await order(),[past.id,fresh.id]);
    await call("star",fresh.id);
    assert.equal((await order())[0],fresh.id);
    await call("star",fresh.id);
    await call("exportData",path.join(dir,"order.pastebackup"));
  });
  await open("order-restored",async call=>{
    await call("importLibrary",path.join(dir,"order.pastebackup"));
    assert.equal((await call("query",{library:true})).items[0].text,"上个月的邀约");
  });
  await open("legacy",async(call,root)=>{
    for(const suffix of [".png","-thumb.png"])fs.copyFileSync("resources/icon.png",path.join(root,"images",pic.id+suffix));
    Object.assign(pic,{image:pic.id+".png",thumb:pic.id+"-thumb.png",hash:hash(fs.readFileSync("resources/icon.png"))});
    await call("seed",[rich,url,pic,other]);
    await call("boardSave",{name:"工作/催稿",color:"#abcdef"});
    await call("boardSave",{name:"市场/巴西",color:"#abcdef"});
    const board=name=>call("boards").then(bs=>bs.find(b=>b.name===name).id);
    phrase=await call("librarySave",{kind:"phrase",title:"话术",text:"请发视频",folder:"工作/催稿",tags:["委婉"],trigger:";video"});
    await call("pin",[rich.id,pic.id,phrase],await board("工作/催稿"),true);
    await call("pin",[rich.id,phrase],await board("市场/巴西"),true);
    await call("exportData",old);
  });
  await open("legacy",async(call,root)=>{
    const query=async x=>(await call("query",{library:true,...x})).items;
    assert.equal((await query()).length,3,"收藏和模板统一显示且不重复");
    assert.deepEqual(fs.readFileSync(path.join(root,"before-unified-library.pastebackup")),fs.readFileSync(old));
    assert((await call("boards")).every(b=>b.scope==="tag"));
    const r=await call("get",rich.id);
    assert(r.saved && r.html===rich.html && r.rtf===rich.rtf && r.hash===rich.hash);
    assert.equal((await query({tags:["工作","市场/巴西"]})).length,2);
    assert.equal((await query({tags:["工作/催稿","委婉"]}))[0].id,phrase);
    assert.equal((await query({language:"pt",tags:["工作"]}))[0].id,rich.id);
    assert.equal((await call("tagCounts",{library:true,tags:["市场"]}))["工作"],2);
    assert.equal((await call("get",phrase)).trigger,";video");
    await call("keep",[url.id],true);
    assert.equal((await query({untagged:true}))[0].type,"link");
    await call("used",[url.id]);await call("used",[url.id]);await call("used",[rich.id]);
    assert.equal((await query({usage:"frequent"}))[0].id,url.id);
    assert.equal((await query({usage:"recent"})).length,2);
    await call("keep",[url.id],false);
    assert.equal((await query()).length,3);
    assert.equal((await call("get",url.id)).text,url.text);
    await call("keep",[url.id],true);
    await call("librarySave",{kind:"clip",id:url.id,tags:["待整理/链接"]});
    assert((await call("get",url.id)).saved);
    await call("boardSave",{scope:"tag",from:"待整理",name:"示例",color:"#102030"});
    assert.equal((await query({tags:["示例"]}))[0].id,url.id);
    assert.equal((await call("tagCounts",{tags:["示例"],search:"未命中",semanticIds:[url.id]}))["示例"],1);
    await call("librarySave",{kind:"clip",id:rich.id,tags:r.tags});
    assert.equal((await call("get",rich.id)).rtf,rich.rtf);
    const vector=new Float32Array(384);vector[0]=1;
    const docs=await call("semanticMissing",{library:true,tags:["示例"]});
    assert.deepEqual(docs.map(d=>d.id),[url.id]);
    await call("semanticSave",docs.map(d=>({...d,vector})));
    await call("keep",[url.id],false);
    assert.deepEqual(await call("semanticRank",{quick:true},vector),[]);
    await call("keep",[url.id],true);
    assert.equal((await call("semanticMissing",{library:true,tags:["示例"]})).length,1);
    await call("clearHistory");
    assert.equal((await call("stats")).count,4);
    assert.equal((await call("semanticMissing",{quick:true})).length,4);
    await call("exportData",next);
  });
  await open("restore",async call=>{
    await call("importLibrary",old);await call("importLibrary",next);await call("importLibrary",old);
    assert.equal((await call("query",{library:true})).total,4);
    assert.equal((await call("query",{library:true,tags:["工作","市场"]})).total,2);
    assert((await call("boards")).every(b=>b.scope==="tag"));
    assert((await call("query",{library:true,type:"image"})).items[0].image);
    assert.equal((await call("query",{library:true,type:"link"})).items[0].tags[0],"示例/链接");
  });
  console.log("PASS migration backup, multi-tag intersection, original formats, keep/remove, sorting, cleanup and merged imports");
}
test().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>fs.rmSync(dir,{recursive:true,force:true}));
