const assert=require("node:assert/strict");
const {createHash}=require("node:crypto");
const fs=require("node:fs"),path=require("node:path");
const {newer,latest,selectRelease,download}=require("../out/main/updates");
const dir=fs.mkdtempSync(path.resolve("work/update-test-"));
const data=Buffer.from("offline test fixture");
const name="Flow-Paste-1.10.0-Windows-x64-Setup.exe";
const url="https://github.com/zhourongxuan8-a11y/flow-paste/releases/download/v1.10.0/"+name;
const asset={name,state:"uploaded",browser_download_url:url,size:data.length,digest:"sha256:"+createHash("sha256").update(data).digest("hex")};
const release={tag_name:"v1.10.0",draft:false,prerelease:false,assets:[asset]};
async function test(){
  assert(newer("1.10.0","1.9.0"));
  assert(!newer("1.8.0","1.8.0"));
  assert(!newer("1.8.1-beta","1.8.0"));
  for(const patch of [{draft:true},{prerelease:true},{tag_name:"v1.0.0"}]){
    assert.equal(selectRelease({...release,...patch},"1.8.0"),null);
  }
  for(const patch of [{digest:null},{browser_download_url:"https://example.org/setup.exe"},{size:1e10}]){
    assert.throws(()=>selectRelease({...release,assets:[{...asset,...patch}]},"1.8.0"));
  }
  const fetcher=async (link,opts)=>{
    assert.equal(opts.credentials,"omit");
    assert.equal(opts.method,"GET");
    assert.equal(opts.body,undefined);
    if(link===url)return new Response(data);
    assert.equal(link,"https://api.github.com/repos/zhourongxuan8-a11y/flow-paste/releases/latest");
    return Response.json(release);
  };
  const info=await latest(fetcher,"1.8.0");
  await assert.rejects(download(fetcher,{...info,digest:"sha256:"+"a".repeat(64)},dir));
  await assert.rejects(download(fetcher,{...info,size:1},dir));
  assert.deepEqual(fs.readdirSync(dir),[]);
  assert.deepEqual(fs.readFileSync(await download(fetcher,info,dir)),data);
  console.log("PASS stable updates, rollback prevention, GET-only, URL, download integrity and cleanup");
}
test().finally(()=>fs.rmSync(dir,{force:true,recursive:true}));
