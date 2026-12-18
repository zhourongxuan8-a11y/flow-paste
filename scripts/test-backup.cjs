const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { Worker } = require("node:worker_threads");
const { createHash, randomUUID } = require("node:crypto");
const { once } = require("node:events");
const dir = fs.mkdtempSync(path.resolve("backup-test-"));
const file = path.join(dir, "fixture.pastebackup");
const hash = b => createHash("sha256").update(b).digest("hex");
const png = fs.readFileSync(path.join(__dirname, "../resources/icon.png"));

async function database(name, task) {
  const root = path.join(dir, name);
  const worker = new Worker(path.resolve(__dirname,"../out/main/database.js"), {workerData:{root}});
  try {
    assert.ok((await once(worker,"message"))[0].ready);
    async function call(method,...args) {
      worker.postMessage({id:1,method,args});
      const [m] = await once(worker,"message");
      if (!m.ok) throw Error(m.error);
      return m.result;
    }
    await task(call,root);
    await call("close");
  } finally { await worker.terminate(); }
}

async function test() {
  await database("from", async (call,root) => {
    await call("saveSettings",{retentionDays:0,panelPosition:"right"});
    await call("boardSave",{name:"示例",color:"#102030"});
    await call("boardSave",{name:"示例二",color:"#102030"});
    const ids = [];
    for (const type of ["image","link","text","text"]) {
      const id = randomUUID(), now = Date.now() - (ids.length >= 2 ? 365 * 86400000 : 0);
      const text = type === "link" ? "https://example.org" : "测试 "+ids.length;
      const html = "<b>"+text+"</b>", rtf = Buffer.from("{rtf}").toString("base64");
      const c = {id,type,title:"标题",text,html,rtf,source:"Example",sourcePath:"PRIVATE_SOURCE_PATH",
        image:"",thumb:"",width:0,height:0,createdAt:now,copiedAt:now,bytes:100,
        hash:hash(JSON.stringify([type,text,html,rtf]))};
      if (type==="image") {
        Object.assign(c,{image:id+".png",thumb:id+"-thumb.png",hash:hash(png)});
        for (const name of [c.image,c.thumb]) fs.writeFileSync(path.join(root,"images",name),png);
      }
      ids.push(id);
      await call("add",c);
    }
    for (const board of await call("boards")) await call("pin",ids.slice(0,3),board.id,true);
    assert.deepEqual(await call("exportData",file),{count:4,boards:2});
    assert.ok(!fs.readFileSync(file).includes("PRIVATE_SOURCE_PATH"));
  });
  await database("to", async (call,root) => {
    const invalid = file+".bad", bytes = fs.readFileSync(file);
    bytes[bytes.length-1] ^= 1;
    fs.writeFileSync(invalid,bytes);
    await assert.rejects(call("importData",invalid),/损坏/);
    assert.equal((await call("boards")).length,0);
    assert.equal((await call("stats")).count,0);
    assert.equal((await call("integrity")).images,0);
    await call("saveSettings",{maxBytes:1});
    await assert.rejects(call("importData",file),/空间不足/);
    assert.equal((await call("stats")).count,0);
    await call("saveSettings",{maxBytes:1e8});
    assert.deepEqual(await call("importData",file),{count:3,boards:2,pins:6,duplicates:0,expired:1});
    const {items} = await call("query",{});
    assert.ok(items.every(c => c.boardIds.length===2 && c.sourcePath==="" && c.html && c.rtf));
    const img = items.find(c=>c.type==="image");
    assert.ok(fs.readFileSync(path.join(root,"images",img.image)).equals(png));
    await call("update",img.id,{title:"本机标题"});
    assert.deepEqual(await call("importData",file),{count:0,boards:0,pins:0,duplicates:3,expired:1});
    assert.equal((await call("get",img.id)).title,"本机标题");
    assert.equal((await call("settings")).panelPosition,"bottom");
    assert.equal((await call("integrity")).result,"ok");
  });
  console.log("PASS backup round trip, multi-board pins, local settings, retention, deduplication, quota and corruption rollback");
}
test().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>fs.rmSync(dir,{recursive:true,force:true}));
