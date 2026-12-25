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
  await database("library",async call=>{
    await call("boardSave",{name:"工作",color:"#123456"});
    const boardId=(await call("boards"))[0].id;
    const save=(text,trigger="")=>call("librarySave",{kind:"phrase",title:text,text,trigger,tags:["沟通","常用"],boardId});
    const a=await save("你好，{{姓名}}"),b=await save("example@example.org",";yx");
    await assert.rejects(save("不应保存",";yx"),/缩写/);
    const p=await call("librarySave",{kind:"profile",title:"资料",fields:[{name:"姓名",value:"示例"}],tags:[]});
    assert.equal((await call("query",{category:"邮箱"})).total,1);
    assert.equal((await call("query",{search:"沟通"})).total,2);
    assert.equal((await call("query",{tag:"常用",library:true})).total,2);
    assert.equal((await call("query",{quick:true,search:";yx"})).items[0].id,b);
    const [first,second]=(await call("query",{boardId})).items;
    await call("arrange",boardId,first.id,second.id);
    assert.equal((await call("query",{boardId})).items[0].id,second.id);
    await call("arrange",boardId,first.id,second.id);
    assert.equal((await call("query",{boardId})).items[0].id,first.id);
    await call("arrange",boardId,b,"toggle");
    assert.equal((await call("query",{boardId})).items[0].id,b);
    await call("note",b,"私人备注示例");
    await call("used",[b]); await call("star",b);
    await call("remove",[a,b]);
    assert.equal((await call("query",{boardId})).total,0);
    assert.equal(await call("undo"),2);
    assert.equal((await call("get",b)).note,"私人备注示例");
    assert.equal((await call("query",{boardId})).items[0].fixed,1);
    await assert.rejects(call("undo"),/撤销/);
    assert.equal((await call("query",{search:"gt"})).total,2);
    assert.equal((await call("query",{search:"gongzuo"})).total,2);
    assert.equal((await call("query",{search:"私人备注"})).total,1);
    assert.equal((await call("query",{frequent:true})).items[0].id,b);
    const addr=await save("收发地址");
    const child=await call("librarySave",{kind:"phrase",title:"邮件",text:"你好{{光标}}\n{{引用:收发地址}}",trigger:";mail",tags:[]});
    assert.equal((await call("query",{search:"sfdz"})).items.some(x=>x.id===addr),true);
    assert.equal((await call("get",child)).expanded,"你好{{光标}}\n收发地址");
    await assert.rejects(call("librarySave",{id:addr,kind:"phrase",title:"收发地址",text:"{{引用:邮件}}",tags:[]}),/循环/);
    await call("librarySave",{id:addr,kind:"phrase",title:"收发地址",text:"新地址",tags:[]});
    assert.equal((await call("triggers")).find(t=>t.key===";mail").text,"你好{{光标}}\n新地址");
    await call("remove",[child,addr]);
    await call("clearHistory");
    assert.equal((await call("get",p)).fields[0].value,"示例");
    await call("exportData",file);
  });
  await database("restore-library",async call=>{
    await call("importData",file);
    await call("importData",file);
    const boardId=(await call("boards"))[0].id;
    const rows=(await call("query",{boardId})).items;
    assert.equal(rows[0].fixed,1);
    assert.equal(rows[0].trigger,";yx");
    assert.equal(rows[0].uses,1);
    assert.equal(rows[0].star,1);
    assert.equal(rows[0].note,"私人备注示例");
    assert.deepEqual(await call("triggers"),[{key:";yx",text:"example@example.org"}]);
    assert.equal((await call("query",{library:true})).total,3);
    assert.equal((await call("query",{search:"示例"})).items.find(x=>x.kind==="profile").fields[0].value,"示例");
    await call("pin",[rows[0].id],boardId,false);
    await call("clearHistory");
    assert.equal((await call("query",{library:true})).total,3);
    assert.equal((await call("integrity")).result,"ok");
  });
  const picture={png,thumb:png,width:png.readUInt32BE(16),height:png.readUInt32BE(20)};
  const phrase={kind:"phrase",title:"图文测试",text:"你好{{称呼}}",tags:[],picture};
  await database("pictures",async (call,root)=>{
    const id=await call("librarySave",phrase);
    await assert.rejects(call("librarySave",phrase),/内容已存在/);
    const plain=await call("librarySave",{...phrase,picture:null});
    await assert.rejects(call("librarySave",{...phrase,id:plain}),/新建/);
    const other=fs.readFileSync(path.resolve("out/renderer/orbit.png"));
    const second=await call("librarySave",{...phrase,picture:{...picture,png:other}});
    await call("librarySave",{...phrase,id:second,text:"移除图片",picture:null});
    assert.equal((await call("get",second)).image,"");
    const first=await call("get",id);
    await call("librarySave",{...phrase,id,text:"已修改{{称呼}}",picture:undefined});
    assert.equal((await call("get",id)).image,first.image);
    await call("clearHistory");
    await call("exportData",file);
  });
  await database("restore-pictures",async(call,root)=>{
    await call("importData",file);
    await call("importData",file);
    const items=(await call("query",{library:true,summary:true})).items;
    assert.equal(items.length,3);
    const restored=items.find(c=>c.image);
    assert.equal(restored.text,"已修改{{称呼}}");
    assert.deepEqual(fs.readFileSync(path.join(root,"images",restored.image)),png);
    assert.equal((await call("get",restored.id)).bytes,png.length*2+Buffer.byteLength(restored.text));
  });
  await database("trees",async call=>{
    const board=(name,scope="favorite")=>call("boardSave",{name,scope,color:"#ab7560"});
    const leaf=await board("项目/甲/邀请"), sibling=await board("项目/甲/跟进");
    const empty=await board("资料/书目","tag");
    const card={kind:"phrase",title:"问候",text:"你好！",folder:"项目/甲/邀请",tags:["项目/甲/邀请","项目/甲/跟进","其他"]};
    const id=await call("librarySave",card);
    const other=await call("librarySave",{kind:"phrase",title:"其他",text:"另一个",tags:["项目组/甲"]});
    await call("pin",[id],leaf,true);
    await call("pin",[id],sibling,true);
    const boards=await call("boards");
    const group=(scope,name)=>boards.find(b=>b.name===name && b.scope===scope);
    const root=group("favorite","项目");
    assert.equal(root.count,1);
    assert.equal(group("tag","项目").count,1);
    assert.equal(group("library","项目").count,1);
    assert.equal((await call("query",{boardId:root.id,tag:"项目/甲",summary:true})).total,1);
    assert.equal((await call("query",{tag:"项目"})).total,1);
    assert.equal((await call("query",{library:true,unfiled:true})).items[0].id,other);
    assert.equal((await call("query",{favorites:true})).total,1);
    await call("boardSave",{...root,name:"工作/乙"});
    assert.equal((await call("query",{boardId:root.id})).total,1);
    await assert.rejects(call("boardSave",{...root,name:"工作/乙/自指"}),/下级/);
    await call("boardSave",{...group("tag","项目"),from:"项目",name:"活动/测试"});
    assert.deepEqual((await call("get",id)).tags,["活动/测试/甲/邀请","活动/测试/甲/跟进","其他"]);
    assert.equal((await call("query",{tag:"项目"})).total,0);
    assert.equal((await call("query",{search:"#活动/测试"})).total,1);
    await call("update",other,{title:"其他",tags:["A_%/B"]});
    assert.equal((await call("query",{tag:"A_%"})).total,1);
    await assert.rejects(call("update",other,{title:"回滚",tags:["长".repeat(41)]}),/40/);
    assert.equal((await call("get",other)).title,"其他");
    await call("update",other,{tags:[]});
    assert.equal((await call("query",{untagged:true})).total,1);
    await call("remove",[id]); await call("undo");
    await call("exportData",file);
    await call("boardDelete",root.id);
    await call("boardDelete",empty);
    assert.equal((await call("query",{favorites:true})).total,0);
    assert.equal((await call("query",{library:true})).total,2);
  });
  await database("trees-copy",async call=>{
    await call("importData",file);
    await call("importData",file);
    const boards=await call("boards");
    assert(boards.some(b=>b.name==="资料/书目"&&b.scope==="tag"&&b.count===0));
    assert(boards.some(b=>b.name==="工作/乙/甲/邀请"&&b.scope==="favorite"&&b.count===1));
    const parent=boards.find(b=>b.name==="项目" && b.scope==="library");
    const [item]=(await call("query",{boardId:parent.id,library:true})).items;
    assert.equal(item.tags.length,3);
    await call("boardSave",{scope:"tag",from:"活动",name:"活动",color:"#123456",deleting:true});
    assert.deepEqual((await call("get",item.id)).tags,["其他"]);
    await call("librarySave",{...item,folder:""});
    assert.equal((await call("query",{library:true,unfiled:true})).total,2);
  });
  console.log("PASS folder scopes, subtree counts, rename, delete, undo, tag boundaries, atomic edits and backup");
  console.log("PASS picture phrases, editing, deduplication, restore and quota accounting");
  console.log("PASS library, triggers, tags, category, ordering and restore");
  console.log("PASS backup round trip, multi-board pins, local settings, retention, deduplication, quota and corruption rollback");
}
test().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>fs.rmSync(dir,{recursive:true,force:true}));
