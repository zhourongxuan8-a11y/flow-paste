"use strict";
const {randomUUID} = require("node:crypto");
const scopes = ["favorite", "library", "tag"];
const below = (path, parent) => path === parent || path.startsWith(parent + "/");
function paths(name) {
  const parts = name.split("/");
  // Legacy names with empty segments remain literal.
  if (parts.some(s => !s)) return [name];
  return parts.map((_, i) => parts.slice(0, i + 1).join("/"));
}
function clean(name, tag = false) {
  if (typeof name !== "string") throw Error("请输入名称");
  const parts = name.split(/[/／]/).map(s => s.trim());
  const value = parts.join("/");
  if (parts.some(s => !s) || /[\r\n\0]/.test(value) || (tag && /[,，]/.test(value)))
    throw Error("请填好每一级名称，用 / 分隔");
  if (value.length > 240 || parts.some(s => s.length > 40) || parts.length > 12)
    throw Error("最多 12 级，每级 40 字，完整路径最多 240 字");
  return value;
}
function validateTags(tags) {
  if (!Array.isArray(tags)) throw Error("标签格式无效");
  return [...new Set(tags.map(t => {
    if (typeof t !== "string" || /[,，\r\n\0]/.test(t)) throw Error("标签格式无效");
    // Keep old literal tags readable during imports and unrelated edits.
    if (t.length <= 24 && t.split(/[/／]/).some(s => !s.trim())) return t.trim();
    return clean(t, true);
  }).filter(Boolean))];
}

function groups(db) {
  if (!db.pragma("table_info(boards)").some(c => c.name === "scope"))
    db.exec("ALTER TABLE boards ADD COLUMN scope TEXT NOT NULL DEFAULT 'favorite'");
  const all = db.prepare("SELECT * FROM boards ORDER BY position,id");
  const find = db.prepare("SELECT * FROM boards WHERE scope=? AND name=? ORDER BY position,id LIMIT 1");
  const add = db.prepare("INSERT INTO boards(id,name,color,position,scope) VALUES(?,?,?,(SELECT coalesce(max(position),-1)+1 FROM boards),?)");
  const update = db.prepare("UPDATE boards SET name=?,color=? WHERE id=?");
  const remove = db.prepare("DELETE FROM boards WHERE id=?");
  function ensure(scope, name, color = "#cb936b") {
    let id;
    for (const part of paths(name)) {
      id = find.get(scope, part)?.id;
      if (!id) {
        id = randomUUID();
        add.run(id, part, color, scope);
      }
    }
    return id;
  }
  // Fill missing parents on upgrade and when importing flat backups.
  db.exec("CREATE INDEX IF NOT EXISTS board_path ON boards(scope,name)");
  const parents = db.transaction(() => {
    for (const b of all.all()) {
      const chain = paths(b.name);
      if (chain.length > 1) ensure(b.scope, chain.at(-2), b.color);
    }
  });
  parents();

  const tagged = () => db.prepare("SELECT clipId,tags FROM details WHERE tags!='[]'");
  function tagIndex() {
    const counts = new Map();
    for (const row of db.prepare("SELECT tags FROM details WHERE kind!='clip' AND tags!='[]'").iterate()) {
      const seen = new Set(JSON.parse(row.tags).flatMap(paths));
      for (const name of seen) counts.set(name,(counts.get(name) || 0) + 1);
    }
    return counts;
  }
  function rewriteTags(from, to) {
    const write = db.prepare("UPDATE details SET tags=? WHERE clipId=?");
    const invalidate = db.prepare("DELETE FROM spellings WHERE id=?");
    for (const row of tagged().all()) {
      const tags = JSON.parse(row.tags);
      if (!tags.some(t => below(t, from))) continue;
      const next = tags.flatMap(t => !below(t,from) ? [t] : to ? [clean(to+t.slice(from.length),true)] : []);
      write.run(JSON.stringify([...new Set(next)]), row.clipId);
      invalidate.run(row.clipId);
    }
  }
  const save = db.transaction(({scope="favorite", id, from, name, color, deleting}) => {
    const tag = scope === "tag";
    if (!scopes.includes(scope) || !/^#[a-f0-9]{6}$/i.test(color)) throw Error("分组无效");
    const rows = all.all().filter(b => b.scope === scope);
    const current = rows.find(b => b.id === id);
    if (id && !current) throw Error("分组已移除");
    const source = current?.name || (tag && from);
    const dest = deleting ? "" : clean(name,tag);
    if (deleting && !source) throw Error("请选择要移除的分类");
    if (source && dest.startsWith(source + "/")) throw Error("不能移入自己的下级");
    const names = new Set(rows.map(b => b.name));
    if (tag) for (const path of tagIndex().keys()) names.add(path);
    if (source && !names.has(source)) throw Error("该分类已改变，请重新选择");
    if (dest && dest !== source && names.has(dest)) throw Error("同名分类已存在");
    if (source) {
      if (tag && source !== dest) rewriteTags(source, dest);
      for (const b of rows) {
        if (!below(b.name, source) || (b.name === source && id && b.id !== id)) continue;
        if (!dest) remove.run(b.id);
        else update.run(clean(dest+b.name.slice(source.length),tag), b.name===source?color:b.color, b.id);
      }
    }
    if (dest && (!source || current)) return ensure(scope,dest,color);
    if (dest && tag) parents();
  });
  function boards() {
    const rows = all.all();
    const byName = new Map(rows.map(b => [b.scope+":"+b.name,b]));
    const chains = new Map(rows.map(b => {
      b.count = 0;
      return [b.id, paths(b.name).map(p => p===b.name ? b : byName.get(b.scope+":"+p)).filter(Boolean)];
    }));
    // Count once even if a card is saved to multiple siblings.
    let last, seen = new Set();
    for (const p of db.prepare("SELECT clipId,boardId FROM pins ORDER BY clipId").iterate()) {
      if (last !== p.clipId) seen.clear();
      last = p.clipId;
      for (const b of chains.get(p.boardId)) if (!seen.has(b)) { b.count++; seen.add(b); }
    }
    const tags = tagIndex();
    for (const b of rows) if (b.scope==="tag") b.count = tags.get(b.name) || 0;
    for (const [name,count] of tags) if (!byName.has("tag:"+name))
      rows.push({scope:"tag", name, count, color:"#cb936b"});
    return rows;
  }
  const assign = (id, path) => {
    db.prepare("DELETE FROM pins WHERE clipId=? AND boardId IN (SELECT id FROM boards WHERE scope='library')").run(id);
    if (path) db.prepare("INSERT INTO pins VALUES(?,?)").run(id,ensure("library",clean(path)));
  };
  const move = db.transaction((id, dir) => {
    const rows = all.all();
    const b = rows.find(r => r.id===id);
    if (!b) return;
    const parent = r => paths(r.name).at(-2);
    const siblings = rows.filter(r => r.scope===b.scope && parent(r)===parent(b));
    const other = siblings[siblings.indexOf(b)+dir];
    if (!other) return;
    const pos = db.prepare("UPDATE boards SET position=? WHERE id=?");
    pos.run(other.position,b.id);
    pos.run(b.position,other.id);
  });
  // Convert each legacy path once. Pins may refer to the same clip through many branches.
  function unify(){
    const legacy=all.all().filter(b=>b.scope!=="tag");
    if(!legacy.length)return;
    const names=new Map();
    for(const b of legacy){
      const tag=b.name.replace(/[,，\r\n]/g,"、").split(/[/／]/).map(s=>s.trim()).filter(Boolean).join("/") || "未命名";
      names.set(b.id,tag);
      ensure("tag",tag,b.color);
    }
    const additions=new Map();
    for(const {clipId,boardId} of db.prepare("SELECT clipId,boardId FROM pins").iterate()){
      if(!names.has(boardId))continue;
      if(!additions.has(clipId))additions.set(clipId,new Set());
      additions.get(clipId).add(names.get(boardId));
    }
    const read=db.prepare("SELECT tags FROM details WHERE clipId=?");
    const store=db.prepare("INSERT INTO details(clipId,kind,tags,triggerKey,fields) VALUES(?,'saved',?,'','[]') "+
      "ON CONFLICT(clipId) DO UPDATE SET tags=excluded.tags,kind=CASE WHEN kind='clip' THEN 'saved' ELSE kind END");
    const stale=db.prepare("DELETE FROM spellings WHERE id=?");
    for(const [id,tags] of additions){
      store.run(id,JSON.stringify([...new Set([...JSON.parse(read.get(id)?.tags || "[]"),...tags])]));
      stale.run(id);
    }
    db.exec("INSERT INTO extras(id,star) SELECT DISTINCT clipId,1 FROM layout WHERE top=1 ON CONFLICT(id) DO UPDATE SET star=1;"+
      "DELETE FROM boards WHERE scope IN ('favorite','library')");
  }
  return {parents,boards,assign,save,move,unify:db.transaction(unify)};

}
module.exports = {groups,validateTags};
