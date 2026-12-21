"use strict";
const fs=require("node:fs"), path=require("node:path"), crypto=require("node:crypto");
const {execFileSync}=require("node:child_process");
const root=path.resolve(__dirname,".."), files=require("./public-files.json");
const sensitive=[
  /[a-z]:[\\/]+(?:Users|Documents and Settings|00_Workspace)[\\/]+/i,
  /\/(?:Users|home)\/[^/ \r\n]+\/(?:Desktop|Documents|Downloads)\//,
  /(?:gh[pousr]_|github_pat_|sk-(?:proj-)?)[A-Za-z0-9_-]{20,}/,
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  /(?:^|\s)[\w.+-]+@(?:gmail|qq|163|outlook|hotmail)\.com\b/i,
  /(?:AKIA|ASIA)[A-Z0-9]{16}/
];
function check(name,body){
  if(!Object.hasOwn(files,name))throw Error("Unreviewed file: "+name);
  const hash=files[name];
  if(hash!==true && crypto.createHash("sha256").update(body).digest("hex")!==hash)throw Error("Review binary before publishing: "+name);
  for(const encoding of hash===true?["utf8"]:["latin1","utf16le"]){
    const text=body.toString(encoding);
    if((hash===true && text.includes("\0")) || sensitive.some(rule=>rule.test(text)))throw Error("Possible private material: "+name);
  }
}
function audit(){
  for(const name of Object.keys(files)){
    const file=path.join(root,name);
    if(!fs.lstatSync(file).isFile() || fs.realpathSync(file)!==file)throw Error("Unexpected path: "+name);
    check(name,fs.readFileSync(file));
  }
  if(fs.existsSync(path.join(root,".git"))){
    const git=(...args)=>execFileSync("git",args,{cwd:root,maxBuffer:16*1024*1024});
    for(const name of git("ls-files","-z").toString().split("\0").filter(Boolean))check(name,git("show",":"+name));
  }
  console.log("PASS public file list, staged files, binary hashes and privacy patterns");
}
module.exports={audit,check};
if(require.main===module)audit();
