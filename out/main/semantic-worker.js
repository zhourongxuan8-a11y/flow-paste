"use strict";
const path=require("node:path");
const {parentPort}=process;
let encoder, latest=0, chain=Promise.resolve();
parentPort.on("message",({data})=>{
  latest=data.id;
  if(data.cancel)return;
  chain=chain.then(async ()=>{
    const {id,dir,docs,search}=data;
    if(id!==latest)return;
    encoder ??= require("./encoder.js").open(path.join(process.resourcesPath,"semantic"),dir);
    const encode=await encoder;
    const rows=[];
    for(const {id:clip,key,content,lang} of docs){
      if(id!==latest)return;
      rows.push({id:clip,key,vector:await encode(content,lang)});
    }
    if(id===latest)parentPort.postMessage({id,rows,query:search?await encode(search):null});
  }).catch(()=>parentPort.postMessage({id:data.id,error:true}));
});
