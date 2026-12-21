"use strict";
const fs = require("node:fs");
const path = require("node:path");
const {createHash} = require("node:crypto");

const repo = "zhourongxuan8-a11y/flow-paste";
const endpoint = "https://api.github.com/repos/" + repo + "/releases/latest";
const maxBytes = 350 * 1024 * 1024;
const versionPattern = /^(0|[1-9]\d{0,5})\.(0|[1-9]\d{0,5})\.(0|[1-9]\d{0,5})$/;
function newer(next, current) {
  if(!versionPattern.test(next) || !versionPattern.test(current)) return false;
  const old = current.split(".").map(Number);
  for(const [i,n] of next.split(".").map(Number).entries()){
    if(n !== old[i]) return n > old[i];
  }
  return false;
}
function selectRelease(release, current) {
  if(!release || release.draft || release.prerelease || !/^v\d/.test(release.tag_name))return null;
  const version = release.tag_name.slice(1);
  if(!newer(version,current))return null;
  const name = "Flow-Paste-"+version+"-Windows-x64-Setup.exe";
  const url = "https://github.com/"+repo+"/releases/download/v"+version+"/"+name;
  const asset = release.assets?.find(a=>a.name===name && a.state==="uploaded" && a.browser_download_url===url);
  if(!asset || !/^sha256:[a-f0-9]{64}$/.test(asset.digest) || !Number.isSafeInteger(asset.size) ||
     asset.size<1 || asset.size>maxBytes)throw Error("asset");
  return {version,url,size:asset.size,digest:asset.digest};
}
async function request(fetcher,url,timeout) {
  const response = await fetcher(url,{
    method:"GET",credentials:"omit",cache:"no-store",referrerPolicy:"no-referrer",
    headers:{"User-Agent":"Flow-Paste-Updater"},signal:AbortSignal.timeout(timeout)
  });
  if(!response.ok)throw Error("http");
  return response;
}
async function latest(fetcher,current) {
  const response=await request(fetcher,endpoint,20000);
  const chunks=[];
  let size=0;
  for await(const chunk of response.body){
    if((size+=chunk.length)>2*1024*1024)throw Error("metadata");
    chunks.push(chunk);
  }
  return selectRelease(JSON.parse(Buffer.concat(chunks).toString()),current);
}
async function download(fetcher,asset,folder) {
  const response=await request(fetcher,asset.url,10*60*1000);
  const dir=await fs.promises.mkdtemp(path.join(folder,"flow-update-"));
  const file=path.join(dir,"Flow-Paste-Setup.exe");
  try{
    let size=0;
    const hash=createHash("sha256");
    const handle=await fs.promises.open(file,"wx");
    try{
      for await(const chunk of response.body){
        if((size+=chunk.length)>asset.size)throw Error("size");
        hash.update(chunk);
        await handle.writeFile(chunk);
      }
    }finally{await handle.close()}
    if(size!==asset.size || "sha256:"+hash.digest("hex")!==asset.digest)throw Error("integrity");
    return file;
  }catch(error){
    await fs.promises.rm(file,{force:true});
    await fs.promises.rmdir(dir);
    throw error;
  }
}
module.exports={newer,selectRelease,latest,download};
