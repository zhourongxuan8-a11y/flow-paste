"use strict";
const Database = require("better-sqlite3");
const node_worker_threads = require("node:worker_threads");
const node_crypto = require("node:crypto");
const node_path = require("node:path");
const node_fs = require("node:fs");
const types = require("./chunks/types-BLuK7iaR.js");
const root = node_worker_threads.workerData.root;
node_fs.mkdirSync(node_path.join(root, "images"), { recursive: true });
const db = new Database(node_path.join(root, "history.sqlite"));
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");
const schema = db.pragma("user_version", { simple: true });
if (schema > 1) throw new Error("此数据库来自较新版本，请升级应用");
if (schema === 0) db.transaction(() => {
  db.exec(`
    CREATE TABLE clips(id TEXT PRIMARY KEY,type TEXT NOT NULL,title TEXT NOT NULL,text TEXT NOT NULL DEFAULT '',html TEXT NOT NULL DEFAULT '',rtf TEXT NOT NULL DEFAULT '',image TEXT NOT NULL DEFAULT '',thumb TEXT NOT NULL DEFAULT '',width INTEGER NOT NULL DEFAULT 0,height INTEGER NOT NULL DEFAULT 0,source TEXT NOT NULL,sourcePath TEXT NOT NULL DEFAULT '',copiedAt INTEGER NOT NULL,createdAt INTEGER NOT NULL,hash TEXT UNIQUE NOT NULL,bytes INTEGER NOT NULL);
    CREATE INDEX clips_time ON clips(copiedAt DESC,id);
    CREATE INDEX clips_type_time ON clips(type,copiedAt DESC);
    CREATE TABLE boards(id TEXT PRIMARY KEY,name TEXT NOT NULL,color TEXT NOT NULL,position INTEGER NOT NULL);
    CREATE TABLE pins(clipId TEXT REFERENCES clips(id) ON DELETE CASCADE,boardId TEXT REFERENCES boards(id) ON DELETE CASCADE,PRIMARY KEY(clipId,boardId));
    CREATE INDEX pins_board ON pins(boardId,clipId);
    CREATE TABLE settings(key TEXT PRIMARY KEY,value TEXT NOT NULL);
    INSERT INTO settings(key,value) VALUES('theme','"stone"');
    PRAGMA user_version = 1;
  `);
})();
function settings() {
  const out = { ...types.defaults };
  for (const row of db.prepare("SELECT key,value FROM settings").all()) {
    try {
      out[row.key] = JSON.parse(row.value);
    } catch {
    }
  }
  return out;
}
function withPins(row) {
  if (!row) return null;
  const clip = row;
  clip.boardIds = db.prepare("SELECT boardId FROM pins WHERE clipId=?").all(clip.id).map((p) => p.boardId);
  return clip;
}
function imagesGC() {
  const referenced = new Set(db.prepare("SELECT image,thumb FROM clips WHERE image!=''").all().flatMap((c) => [c.image, c.thumb]));
  extra.protect(referenced);
  for (const file of node_fs.readdirSync(node_path.join(root, "images"))) {
    if (!referenced.has(file) && Date.now() - (node_fs.statSync(node_path.join(root, "images", file),{throwIfNoEntry:false})?.mtimeMs??Date.now()) > 6e4) {
      try {
        node_fs.unlinkSync(node_path.join(root, "images", file));
      } catch {
      }
    }
  }
}
function cleanup(sweepImages = true) {
  const s = settings();
  let removed = 0;
  db.transaction(() => {
    if (s.retentionDays > 0) removed += db.prepare("DELETE FROM clips WHERE copiedAt < ? AND NOT EXISTS(SELECT 1 FROM pins WHERE clipId=clips.id) AND NOT EXISTS(SELECT 1 FROM details WHERE clipId=clips.id AND kind!='clip')").run(Date.now() - s.retentionDays * 864e5).changes;
    let bytes = db.prepare("SELECT COALESCE(SUM(bytes),0) AS bytes FROM clips").get().bytes;
    if (bytes <= s.maxBytes) return;
    const candidates = db.prepare("SELECT id,bytes FROM clips WHERE NOT EXISTS(SELECT 1 FROM pins WHERE clipId=clips.id) AND NOT EXISTS(SELECT 1 FROM details WHERE clipId=clips.id AND kind!='clip') ORDER BY copiedAt ASC").all();
    for (const c of candidates) {
      if (bytes <= s.maxBytes) break;
      db.prepare("DELETE FROM clips WHERE id=?").run(c.id);
      bytes -= c.bytes;
      removed++;
    }
  })();
  if (removed || sweepImages) imagesGC();
  return removed;
}
const columns = ["id", "type", "title", "text", "html", "rtf", "image", "thumb", "width", "height", "source", "sourcePath", "copiedAt", "createdAt", "hash", "bytes"];
const insert = db.prepare(`INSERT INTO clips(${columns.join(",")}) VALUES(${columns.map((c) => "@" + c).join(",")})`);
const extra={};
const groups = require("./groups.js").groups(db);
const library = require("./library.js")(db,insert,settings,extra,root,groups);
Object.assign(extra,require("./extras.js")(db,settings,imagesGC));
const smart = require("./semantic-db.js").create(db);
const methods = {
  keep:library.keep,
  tagCounts(q){return methods.query({...q,library:true},"counts")},
  semanticSave:smart.semanticSave,
  semanticMissing(q){return methods.query(q,"missing")},
  semanticRank(q,vector){return methods.query(q,"rank",vector)},
  clearVectors(){db.prepare("DELETE FROM e5").run()},
  note:extra.note, used:extra.used, star:extra.star, undo:extra.undo,
  ocrNext:extra.ocrNext,ocrText:extra.ocrText,ocrSave:extra.ocrSave,
  librarySave:library.save, arrange:library.arrange, triggers:library.triggers,
  ...require("./backup.js")({ db, root, insert, settings, library, groups }),
  settings,
  saveSettings(patch) {
    db.transaction(() => {
      for (const [key, value] of Object.entries(patch)) db.prepare("INSERT INTO settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").run(key, JSON.stringify(value));
    })();
    if ("retentionDays" in patch || "maxBytes" in patch) cleanup();
    return settings();
  },
  query(q,mode,vector) {
    if(mode && !smart.scoped(q))return [];
    const rankArgs=[];
    let rankField="";
    const conditions = [], args = [];
    if(q.library) conditions.push("id IN (SELECT clipId FROM details WHERE kind!='clip')");
    if(q.library && q.usage==="recent")conditions.push("id IN (SELECT id FROM extras WHERE lastUsed>0)");
    if(q.library && q.usage==="frequent")conditions.push("id IN (SELECT id FROM extras WHERE uses>0)");
    for(const tag of q.tags||[]){
      conditions.push("id IN (SELECT d.clipId FROM details d,json_each(d.tags) j WHERE j.value=? OR instr(j.value,?||'/')=1)");
      args.push(tag,tag);
    }
    if(q.tag){
      conditions.push("id IN (SELECT d.clipId FROM details d,json_each(d.tags) j WHERE j.value=? OR instr(j.value,?||'/')=1)");
      args.push(q.tag,q.tag);
    }
    if(q.tagged) conditions.push("id IN (SELECT clipId FROM details WHERE tags!='[]')");
    if(q.untagged) conditions.push("id NOT IN (SELECT clipId FROM details WHERE tags!='[]')");
    if(q.unfiled) conditions.push("id NOT IN (SELECT clipId FROM pins JOIN boards ON boards.id=pins.boardId WHERE scope='library')");
    if(q.favorites) conditions.push("id IN (SELECT clipId FROM pins JOIN boards ON boards.id=pins.boardId WHERE scope='favorite')");
    if(q.category){
      conditions.push("category(type,substr(text,1,2048))=?");
      args.push(q.category);
    }
    if ((!mode || mode==="counts") && q.search?.trim()) {
      const start=args.length;
      const term = "%" + q.search.trim().replace(/^[#＃](?=.)/,"").replaceAll("／","/").replace(/[!%_]/g, "!$&") + "%";
      conditions.push("(text LIKE ? ESCAPE '!' OR title LIKE ? ESCAPE '!' OR source LIKE ? ESCAPE '!' OR id IN (SELECT clipId FROM details WHERE tags LIKE ? ESCAPE '!' OR triggerKey LIKE ? ESCAPE '!'))");
      args.push(term, term, term, term, term);
      const match=conditions.pop();
      const extended=["id IN (SELECT id FROM extras WHERE note LIKE ? ESCAPE '!' OR ocr LIKE ? ESCAPE '!')","id IN (SELECT p.clipId FROM pins p JOIN boards b ON b.id=p.boardId WHERE b.name LIKE ? ESCAPE '!')"];
      args.push(term,term,term);
      if(/^[a-z]+$/i.test(q.search.trim())){
        extra.index(80);
        extended.push("id IN (SELECT id FROM spellings WHERE terms LIKE ?)","id IN (SELECT p.clipId FROM pins p JOIN boards b ON b.id=p.boardId WHERE spell(b.name) LIKE ?)");
        args.push(term,term);
      }
      const keyword="("+[match,...extended].join(" OR ")+")";
      if(q.semanticIds?.length && smart.scoped(q)){
        const ranked=smart.combine(keyword);
        const ids=JSON.stringify(q.semanticIds);
        rankArgs.push(...args.slice(start),ids);
        rankField=ranked.field;
        conditions.push(ranked.match);
        args.push(ids);
      }else conditions.push(keyword);
    }
    if (q.type) {
      conditions.push("type=?");
      args.push(q.type);
    }
    if (q.source) {
      conditions.push("source=?");
      args.push(q.source);
    }
    if (q.since) {
      conditions.push("copiedAt>=?");
      args.push(q.since);
    }
    if (q.boardId) {
      conditions.push("id IN (SELECT p.clipId FROM boards parent JOIN boards b ON b.scope=parent.scope AND (b.id=parent.id OR instr(b.name,parent.name||'/')=1) JOIN pins p ON p.boardId=b.id WHERE parent.id=?)");
      args.push(q.boardId);
    }
    smart.filter(q,conditions,args,mode==="counts"?null:mode);
    const where = conditions.length ? "WHERE " + conditions.join(" AND ") : "";
    if(mode==="counts"){
      const counts=new Map();
      for(const {tags} of db.prepare("SELECT tags FROM details WHERE tags!='[]' AND clipId IN (SELECT id FROM clips "+where+")").iterate(...args)){
        const seen=new Set();
        for(const name of JSON.parse(tags)){
          const parts=name.split("/");
          for(let i=1;i<=parts.length;i++)seen.add(parts.slice(0,i).join("/"));
        }
        for(const name of seen)counts.set(name,(counts.get(name)||0)+1);
      }
      return Object.fromEntries(counts);
    }
    if(mode)return smart.index(where,args,vector);
    const total = q.quick ? 0 : db.prepare(`SELECT COUNT(*) AS count FROM clips ${where}`).get(...args).count;
    const join = q.boardId ? "LEFT JOIN layout l ON l.clipId=clips.id AND l.boardId=?" : "";
    const frequent=q.frequent ? "coalesce((SELECT uses FROM extras WHERE extras.id=clips.id),0) DESC," : "";
    const order = q.library && ["recent","frequent"].includes(q.usage)?
      (q.usage==="recent"?"(SELECT lastUsed FROM extras WHERE id=clips.id) DESC,":"(SELECT uses FROM extras WHERE id=clips.id) DESC,"):q.boardId ? "coalesce(l.top,(SELECT star FROM extras WHERE extras.id=clips.id AND NOT EXISTS(SELECT 1 FROM pins WHERE clipId=clips.id AND boardId=?)),0) DESC,"+frequent+"l.rank IS NULL,l.rank," : (db.prepare("SELECT 1 FROM extras WHERE star=1 LIMIT 1").get()?"coalesce((SELECT star FROM extras WHERE extras.id=clips.id),0) DESC,":"")+frequent;
    const chronology=q.library && !q.boardId ? "coalesce((SELECT nullif(addedAt,0) FROM extras WHERE id=clips.id),copiedAt)" : "copiedAt";
    const fields = !q.summary&&!q.quick?"clips.*":q.quick ? "id,title,type,source" : "id,type,title,text,thumb,image,width,height,source,copiedAt,bytes,html!='' html,rtf!='' rtf";
    // Only the empty quick launcher gives the newest actual copy the first slot.
    const latest = q.quick && !where && !q.boardId && !q.library
      ? "clips.id=(SELECT c.id FROM clips c WHERE NOT EXISTS(SELECT 1 FROM details d WHERE d.clipId=c.id AND d.kind IN ('phrase','profile')) ORDER BY c.copiedAt DESC,c.id DESC LIMIT 1) DESC," : "";
    // Sort before pagination. Preserve pin priority and semantic results.
    const sort = q.sort==="name" ? "clips.title COLLATE NOCASE ASC," : "";
    const direction=q.sort==="old" ? " ASC,id ASC" : " DESC,id DESC";
    const items = db.prepare("SELECT "+fields+rankField+(q.boardId?",l.top fixed":"")+" FROM clips "+join+" "+where+" ORDER BY "+latest+(rankField?"semanticRank,":"")+order+sort+chronology+direction+" LIMIT ? OFFSET ?").all(...rankArgs,...(q.boardId?[q.boardId]:[]),...args,...(q.boardId?[q.boardId]:[]), Math.max(1, Math.min(q.limit || 60, 120)), Math.max(0, q.offset || 0));
    // Fetch a small window around a literal match only for the visible result page.
    // Profile field values stay out of quick-search previews.
    const needle=q.search?.trim().replaceAll("／","/");
    if((q.quick || q.summary) && needle && !/^[#＃]/.test(needle) && items.length){
      const preview=db.prepare(`
        WITH candidates AS (
          SELECT c.text AS body, e.note, e.ocr FROM clips c
          LEFT JOIN extras e ON e.id=c.id
          WHERE c.id=? AND NOT EXISTS(SELECT 1 FROM details d WHERE d.clipId=c.id AND d.kind='profile')
        ), hits AS (
          SELECT '正文' AS field,body AS value FROM candidates
          UNION ALL SELECT '备注',note FROM candidates
          UNION ALL SELECT '图片文字',ocr FROM candidates
        ), found AS (SELECT field,value,instr(lower(value),lower(?)) AS pos FROM hits)
        SELECT field,pos,substr(value,max(1,pos-12),112) AS excerpt FROM found WHERE pos>0 LIMIT 1`);
      for(const item of items){
        if(item.semanticRank)continue;
        const hit=preview.get(item.id,needle);
        if(hit && (hit.field!=="正文" || !item.title.toLowerCase().includes(needle.toLowerCase()))){
          item.matchText=(hit.field==="正文"?"":hit.field+" · ")+(hit.pos>13?"…":"")+hit.excerpt.replace(/\s+/g," ").trim();
        }
      }
    }
    if(q.quick) return {total:items.length,items};
    if (items.length) {
      const rowsById = new Map(items.map(row => {row.boardIds = [];return [row.id,row]}));
      const marks = items.map(() => "?").join(",");
      for (const pin of db.prepare("SELECT clipId,boardId FROM pins WHERE clipId IN (" + marks + ") ORDER BY clipId,boardId").all(...rowsById.keys())) {
        rowsById.get(pin.clipId).boardIds.push(pin.boardId);
      }
    }
    return { total, items:extra.enrich(library.decoratePage(items)) };
  },
  get(id) {
    const row=withPins(db.prepare("SELECT * FROM clips WHERE id=?").get(id));
    return row && extra.enrich([library.decorate(row)])[0];
  },
  touchDuplicate({hash,copiedAt,source,sourcePath}) {
    const existing=db.prepare("SELECT id FROM clips WHERE hash=?").get(hash);
    if(!existing)return null;
    db.prepare("UPDATE clips SET copiedAt=?,source=?,sourcePath=? WHERE id=?").run(copiedAt,source,sourcePath,existing.id);
    return {id:existing.id,duplicate:true};
  },
  add(clip) {
    const duplicate=methods.touchDuplicate(clip);
    if(duplicate)return duplicate;
    const s = settings();
    const pinned = db.prepare("SELECT COALESCE(SUM(bytes),0) AS bytes FROM clips WHERE EXISTS(SELECT 1 FROM pins WHERE clipId=clips.id) OR EXISTS(SELECT 1 FROM details WHERE clipId=clips.id AND kind!='clip')").get().bytes;
    if (clip.bytes > s.maxBytes || pinned + clip.bytes > s.maxBytes) throw new Error("常用内容已占满空间或内容过大，请提高空间上限或清理常用");
    db.transaction(()=>{insert.run(clip);cleanup(false)})();
    return { id: clip.id, duplicate: false };
  },
  update(id, patch) {
    const clip = methods.get(id);
    if (!clip) throw new Error("记录不存在");
    if (patch.title !== void 0) clip.title = patch.title.trim().slice(0, 160) || "未命名";
    if (patch.text !== void 0) {
      if (clip.kind==="phrase" && clip.image) throw Error("请在模板编辑器中修改图文");
      if (clip.type === "image") throw new Error("图片不支持文本编辑");
      clip.text = patch.text;
      clip.html = "";
      clip.rtf = "";
      clip.type = /^https?:\/\/\S+$/i.test(clip.text.trim()) ? "link" : "text";
      clip.hash = node_crypto.createHash("sha256").update(JSON.stringify([clip.type, clip.text, "", ""])).digest("hex");
      clip.bytes = Buffer.byteLength(clip.text);
      const collision = db.prepare("SELECT id FROM clips WHERE hash=? AND id!=?").get(clip.hash, id);
      if (collision) throw new Error("相同内容已存在，请使用已有记录");
    }
    db.transaction(() => {
      if (patch.tags !== undefined) library.set(id,{...clip,saved:clip.saved||patch.tags.length>0,tags:patch.tags});
      db.prepare("UPDATE clips SET title=@title,text=@text,html=@html,rtf=@rtf,type=@type,hash=@hash,bytes=@bytes WHERE id=@id").run(clip);
    })();
    if (patch.text !== void 0) cleanup(false);
  },
  remove:extra.remove,
  boards: groups.boards,
  boardSave: groups.save,
  boardMove: groups.move,
  boardDelete(id) {
    const b = db.prepare("SELECT * FROM boards WHERE id=?").get(id);
    if (b) groups.save({...b, deleting:true});
  },
  pin(ids, board, value) {
    if (db.prepare("SELECT scope FROM boards WHERE id=?").get(board)?.scope !== "favorite") throw Error("请选择收藏分组");
    db.transaction(() => {
      for (const id of ids) {
        if (value) db.prepare("INSERT OR IGNORE INTO pins VALUES(?,?)").run(id, board);
        else db.prepare("DELETE FROM pins WHERE clipId=? AND boardId=?").run(id, board);
      }
    })();
  },
  workspaceCounts(library) {
    const where=library?" WHERE id IN (SELECT clipId FROM details WHERE kind!='clip')":"";
    return db.prepare("SELECT source,type,count(*) AS count FROM clips"+where+" GROUP BY source,type ORDER BY count(*) DESC").all();
  },
  stats() {
    return { ...db.prepare("SELECT COUNT(*) AS count,COALESCE(SUM(bytes),0) AS bytes FROM clips").get(), sources: db.prepare("SELECT DISTINCT source FROM clips ORDER BY source").all().map((c) => c.source) };
  },
  clearHistory() {
    extra.discard();
    db.prepare("DELETE FROM clips WHERE NOT EXISTS(SELECT 1 FROM pins WHERE clipId=clips.id) AND NOT EXISTS(SELECT 1 FROM details WHERE clipId=clips.id AND kind!='clip')").run();
    imagesGC();
  },
  cleanup,
  // Tests use a separate disposable directory, never the user's history.
  seed(clips) {
    db.transaction(() => clips.forEach((c) => insert.run(c)))();
    return clips.length;
  },
  integrity() {
    return { result: db.pragma("integrity_check", { simple: true }), images: node_fs.readdirSync(node_path.join(root, "images")).length, databaseBytes: node_fs.statSync(node_path.join(root, "history.sqlite")).size };
  },
  close() {
    extra.discard();clearTimeout(indexTimer);
    db.close();
  }
};
if(db.prepare("SELECT 1 FROM boards WHERE scope IN ('library','favorite') LIMIT 1").get()){
  let file=node_path.join(root,"before-unified-library.pastebackup");
  if(node_fs.existsSync(file))file=node_path.join(root,"before-unified-library-"+Date.now()+".pastebackup");
  methods.exportData(file);
  groups.unify();
}
cleanup(false);
let indexTimer;
function warm(){if(db.open&&extra.index(60)===60)indexTimer=setTimeout(warm,30)}
indexTimer=setTimeout(warm,600);
node_worker_threads.parentPort.on("message", ({ id, method, args }) => {
  try {
    if (!Object.prototype.hasOwnProperty.call(methods, method)) throw new Error("未知数据操作");
    node_worker_threads.parentPort.postMessage({ id, ok: true, result: methods[method](...args) });
    if(["add","librarySave","importData","importLibrary","update","undo"].includes(method)){clearTimeout(indexTimer);indexTimer=setTimeout(warm,300)}
  } catch (e) {
    node_worker_threads.parentPort.postMessage({ id, ok: false, error: e instanceof Error ? e.message : "数据库操作失败" });
  }
});
node_worker_threads.parentPort.postMessage({ ready: true });

