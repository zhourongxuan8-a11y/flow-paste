"use strict";
const fs=require("node:fs"), path=require("node:path"), {createHash}=require("node:crypto");
const tools=path.resolve(__dirname,"../work/semantic-tools");
function prepare(dest){
  const modules=path.join(tools,"node_modules");
  const esbuild=require(path.join(modules,"esbuild"));
  const cpu=path.join(modules,"onnxruntime-node/bin/napi-v6/win32/x64");
  fs.mkdirSync(dest,{recursive:true});
  // Keep only CPU execution. The node binding locates the DLL beside itself.
  const result=esbuild.buildSync({absWorkingDir:tools,platform:"node",bundle:true,write:false,external:["*.node"],define:{"process.platform":'"win32"',"process.arch":'"x64"'},
    stdin:{contents:"exports.ort=require('onnxruntime-node');exports.sp=require('@agnai/sentencepiece-js');",resolveDir:tools}});
  const js=result.outputFiles[0].text;
  const line=js.split("\n").find(l=>l.includes("onnxruntime_binding.node"));
  if(!line?.includes("require("))throw Error("Check ONNX binding path");
  fs.writeFileSync(path.join(dest,"runtime.cjs"),js.replace(line,line.slice(0,line.indexOf("require("))+'require("./onnxruntime_binding.node");'));
  for(const file of ["onnxruntime.dll","onnxruntime_binding.node"])fs.copyFileSync(path.join(cpu,file),path.join(dest,file));
  for(const name of ["ort-license.txt","ort-notices.txt"])fs.copyFileSync(path.join(tools,name),path.join(dest,name));
  fs.copyFileSync(path.join(modules,"@agnai/sentencepiece-js/LICENSE"),path.join(dest,"sentencepiece-license.txt"));
  const hashes=Object.fromEntries(fs.readdirSync(dest).map(file=>[file,createHash("sha256").update(fs.readFileSync(path.join(dest,file))).digest("hex")]));
  if(require.main===module)console.log(JSON.stringify(hashes,null,2));
  else require("node:assert/strict").deepEqual(hashes,require("./runtime-hashes.json"));
}
module.exports=prepare;
if(require.main===module)prepare(path.resolve("work/e5-runtime"));
