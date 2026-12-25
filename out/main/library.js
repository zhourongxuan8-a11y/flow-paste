"use strict";
const { randomUUID, createHash } = require("node:crypto");

function classify(type, text) {
  if (type === "link") return "链接";
  if (type === "image") return "图片";
  const s = text.slice(0, 2048).trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) return "邮箱";
  if (/^\+?[\d ()-]{7,24}$/.test(s) && s.replace(/\D/g,"").length >= 7) return "电话";
  if (/^(?:[a-z]:\\|\\\\|\/(?:home|usr|Users|var|tmp)\/)/i.test(s)) return "路径";
  if (/^(?:const |let |var |function |class |def |import |SELECT .+ FROM |<\w+[^>]*>|[{\[]\s*["{])/i.test(s)) return "代码";
  return "文本";
}
function validate(m) {
  if (!m || !["clip","saved","phrase","profile"].includes(m.kind)) throw Error("无效的卡片类型");
  const tags = require("./groups.js").validateTags(m.tags);
  const trigger = (m.trigger || "").trim().toLowerCase();
  if (trigger && (m.kind!=="phrase" || !/^;[a-z0-9]{1,24}$/.test(trigger))) throw Error("缩写请用英文分号加字母或数字，例如 ;dz");
  const fields = m.kind==="profile" ? m.fields.map(f=>({name:f.name.trim(), value:f.value.trim()})) : [];
  if (m.kind==="profile" && (!fields.length || fields.length>30 || fields.some(f=>!f.name || !f.value || f.name.length>40 || f.value.length>10000))) throw Error("请填写完整的字段名称和内容，最多 30 项");
  return {kind:m.kind, tags, trigger, fields};
}

module.exports = function library(db, insert, settings, extra, root, groups) {
  const fs=require("node:fs"), path=require("node:path");
  const folder=path.join(root,"images");
  db.exec("CREATE TABLE IF NOT EXISTS details(clipId TEXT PRIMARY KEY REFERENCES clips(id) ON DELETE CASCADE, kind TEXT NOT NULL,tags TEXT NOT NULL,triggerKey TEXT NOT NULL,fields TEXT NOT NULL);"+
    "CREATE UNIQUE INDEX IF NOT EXISTS shortcut_keys ON details(triggerKey) WHERE triggerKey<>'';"+
    "CREATE INDEX IF NOT EXISTS detail_kind ON details(kind);"+
    "CREATE TABLE IF NOT EXISTS layout(clipId TEXT,boardId TEXT,top INTEGER DEFAULT 0,rank INTEGER,PRIMARY KEY(clipId,boardId),FOREIGN KEY(clipId,boardId) REFERENCES pins(clipId,boardId) ON DELETE CASCADE)");
  db.function("category",{deterministic:true},classify);
  const read = db.prepare("SELECT kind,tags,triggerKey,fields FROM details WHERE clipId=?");
  const write = db.prepare("INSERT OR REPLACE INTO details VALUES(?,?,?,?,?)");
  const clash = db.prepare("SELECT clipId FROM details WHERE triggerKey=? AND clipId<>?");
  const get = db.prepare("SELECT * FROM clips WHERE id=?");
  const decorate = (c,m=read.get(c.id)) => {
    return {...c,saved:!!m && m.kind!=="clip",kind:m?.kind==="saved"?"clip":m?.kind || "clip",tags:m?JSON.parse(m.tags):[],trigger:m?.triggerKey || "",fields:m?JSON.parse(m.fields):[],category:classify(c.type,c.text)};
  };
  function set(id,m,importing=false) {
    const {kind,tags,trigger,fields}=validate(m);
    let key=trigger;
    if (trigger && clash.get(trigger,id)) {
      if (!importing) throw Error("这个缩写已被使用");
      key="";
    }
    const previous=read.get(id)?.kind || "clip";
    const storedKind=kind==="clip" && (m.saved || previous==="saved")?"saved":kind;
    if(!importing && previous==="clip" && storedKind!=="clip")extra.markAdded(id);
    write.run(id,storedKind,JSON.stringify(tags),key,JSON.stringify(fields));
  }
  const saveTransaction = db.transaction((m,written)=>{
    const meta=validate(m);
    const id=m.id || randomUUID(), prev=m.id && get.get(id);
    if (m.id && !prev) throw Error("卡片已删除");
    if (meta.kind==="clip") {
      if (!prev || !["clip","saved"].includes(read.get(id)?.kind || "clip")) throw Error("卡片类型不匹配");
      set(id,{...meta,saved:true});
      return id;
    }
    const text=meta.kind==="profile"?meta.fields.map(f=>f.name+"："+f.value).join("\n"):m.text;
    if (typeof text!=="string" || !text.trim() || text.length>1000000) throw Error("请输入正文，最多 100 万字");

    const now=Date.now(), title=m.title.trim().slice(0,160)||text.split("\n")[0].slice(0,100);
    const existing=prev?.type==="text" && prev.image && read.get(id)?.kind==="phrase";
    if(m.picture && (meta.kind!=="phrase" || (prev && !existing))) throw Error("请从新建模板添加图片");
    let image="",thumb="",width=0,height=0,png,small;
    if(m.picture){
      png=Buffer.from(m.picture.png);
      small=Buffer.from(m.picture.thumb);
      const name=randomUUID();
      image=name+".png";
      thumb=name+"-thumb.png";
      ({width,height}=m.picture);
    }else if(existing && m.picture!==null){
      ({image,thumb,width,height}=prev);
      png=fs.readFileSync(path.join(folder,image));
      small=fs.readFileSync(path.join(folder,thumb));
    }
    const hash=png ? createHash("sha256").update(JSON.stringify(["phrase",text])).update(png).digest("hex")
      : createHash("sha256").update(JSON.stringify(["text",text,"",""])).digest("hex");
    if (db.prepare("SELECT 1 FROM clips WHERE hash=? AND id<>?").get(hash,id)) throw Error("内容已存在，请在原卡片上编辑或转为模板");
    const bytes=Buffer.byteLength(text)+(png?.length||0)+(small?.length||0);
    if (db.prepare("SELECT COALESCE(SUM(bytes),0) n FROM clips").get().n+bytes-(prev?.bytes||0)>settings().maxBytes) throw Error("存储空间不足");
    const source=meta.kind==="phrase"?(png?"图文模板":"模板"):"资料卡";
    if (prev) {
      if (prev.type==="image") throw Error("图片不能转为模板");
      db.prepare("UPDATE clips SET title=?,text=?,type='text',source=?,hash=?,bytes=?,html='',rtf='',image=?,thumb=?,width=?,height=? WHERE id=?").run(title,text,source,hash,bytes,image,thumb,width,height,id);
    } else insert.run({id,type:"text",title,text,source,hash,bytes,html:"",rtf:"",image,thumb,width,height,sourcePath:"",createdAt:now,copiedAt:now});
    set(id,meta);
    if(meta.kind==="phrase"){
      const result=extra.resolve(text,[id]);
      if(png && (meta.trigger || result.includes("{{光标}}")))throw Error("图文模板不支持缩写和光标定位");
      if(meta.trigger&&(result.length>10000||/\{\{[^{}]+\}\}/.test(result.replace("{{光标}}",""))))throw Error("缩写只支持固定文本、固定引用和一个光标位置");
    }
    if (m.folder !== undefined) groups.assign(id, m.folder);
    if(m.boardId && db.prepare("SELECT scope FROM boards WHERE id=?").get(m.boardId)?.scope!=="favorite") throw Error("请选择收藏分组");
    if(m.boardId) db.prepare("INSERT OR IGNORE INTO pins VALUES(?,?)").run(id,m.boardId);
    if(m.picture) for(const [file,data] of [[image,png],[thumb,small]]){
      const dest=path.join(folder,file);
      const fd=fs.openSync(dest,"wx");
      written.push(dest);
      try{fs.writeFileSync(fd,data)}finally{fs.closeSync(fd)}
    }
    return id;
  });
  function save(m){
    const written=[];
    try{return saveTransaction(m,written)}catch(e){
      for(const dest of written)fs.rmSync(dest,{force:true});
      throw e;
    }
  }
  const place=db.prepare("INSERT OR REPLACE INTO layout VALUES(?,?,?,?)");
  const positions=db.prepare("SELECT boardId,top,rank FROM layout WHERE clipId=?");
  const ordered=db.prepare("SELECT c.id,coalesce(l.top,0) AS fixed FROM pins p JOIN clips c ON p.clipId=c.id LEFT JOIN layout l ON l.clipId=c.id AND l.boardId=p.boardId WHERE p.boardId=? ORDER BY fixed DESC,l.rank IS NULL,l.rank,c.copiedAt DESC,c.id DESC");
  const arrange=db.transaction((board,id,before)=>{
    const rows=ordered.all(board);
    const index=rows.findIndex(c=>c.id===id);
    if(index<0) throw Error("卡片已移出收藏");
    if(before===id) return;
    const [moved]=rows.splice(index,1);
    if(before==="toggle"){
      moved.fixed=1-moved.fixed;
      let at=moved.fixed?0:rows.findIndex(c=>!c.fixed);
      rows.splice(at<0?rows.length:at,0,moved);
    }else{
      const to=rows.findIndex(c=>c.id===before);
      if(to<0) throw Error("请拖到本组的其他卡片上");
      moved.fixed=rows[to].fixed;
      rows.splice(to+(index<=to?1:0),0,moved);
    }
    rows.forEach((c,i)=>place.run(c.id,board,c.fixed,i));
  });
  function decoratePage(items){
    if (!items.length) return items;
    const marks=items.map(()=>"?").join(",");
    const meta=new Map(db.prepare("SELECT * FROM details WHERE clipId IN ("+marks+")").all(...items.map(c=>c.id)).map(m=>[m.clipId,m]));
    return items.map(c=>decorate(c,meta.get(c.id)||null));
  }
  const keep=db.transaction((ids,value)=>{
    const stale=db.prepare("DELETE FROM e5 WHERE clipId=?");
    const drop=db.prepare("UPDATE details SET kind='clip' WHERE clipId=? AND kind='saved'");
    for(const id of ids){
      const meta=read.get(id);
      if(value){
        if(!meta || meta.kind==="clip")set(id,{kind:"clip",saved:true,tags:JSON.parse(meta?.tags||"[]")});
      }else if(drop.run(id).changes)stale.run(id);
    }
  });
  return {save,set,keep,arrange,decorate,decoratePage,
    triggers:()=>db.prepare("SELECT triggerKey AS key,text FROM details JOIN clips ON clips.id=details.clipId WHERE triggerKey<>\x27\x27").all().flatMap(row=>{try{const text=extra.resolve(row.text);return text.length<=10000&&!/\{\{[^{}]+\}\}/.test(text.replace("{{光标}}",""))?[{key:row.key,text}]:[]}catch{return []}}),
    exportMeta(c){
      const m=decorate(c);
      return {...extra.extra.get(c.id),kind:m.saved && m.kind==="clip"?"saved":m.kind,tags:m.tags,fields:m.fields,trigger:m.trigger,layout:positions.all(c.id)};
    },
    restore(c,id,map,existing){
      const m=c.meta;
      if(!m) return;
      validate(m);
      if(!existing)extra.meta(id,m);
      if(m.kind==="profile" && m.fields.map(f=>f.name+"："+f.value).join("\n")!==c.text)throw Error("无效的资料卡");
      if(m.kind==="clip"&&!m.tags.length&&!m.layout.length)return;
      if (["phrase","profile"].includes(m.kind) && c.type!=="text") throw Error("无效的资料");
      if (!existing) {
        set(id,m,true);
      } else {
        const local=decorate(get.get(id));
        const merged=[...new Set([...local.tags,...m.tags])];
        if(local.kind==="clip" && m.kind!=="clip") set(id,{...m,tags:merged},true);
        else set(id,{...local,tags:merged},true);
      }
      for(const p of m.layout) if(map.has(p.boardId) && c.boards.includes(p.boardId) && Number.isSafeInteger(p.rank))
        db.prepare("INSERT OR IGNORE INTO layout VALUES(?,?,?,?)").run(id,map.get(p.boardId),p.top===1?1:0,p.rank);
    }
  };
};
