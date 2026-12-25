"use strict";
let pinyin;
function spell(s) {
  if (!s || !/\p{Script=Han}/u.test(s)) return "";
  pinyin ??= require("./pinyin.js").pinyin;
  const words = pinyin(s, { type: "array", toneType: "none", nonZh: "removed" });
  return words.join("") + " " + words.map((w) => w[0]).join("");
}
module.exports = (db, settings, collect) => {
  db.exec(`
 CREATE TABLE IF NOT EXISTS extras(id TEXT PRIMARY KEY REFERENCES clips(id) ON DELETE CASCADE,note TEXT DEFAULT '',uses INTEGER DEFAULT 0,star INTEGER DEFAULT 0,ocr TEXT);
 CREATE TABLE IF NOT EXISTS spellings(id TEXT PRIMARY KEY REFERENCES clips(id) ON DELETE CASCADE,terms TEXT NOT NULL);
 CREATE TRIGGER IF NOT EXISTS changed_title AFTER UPDATE OF title,text ON clips BEGIN DELETE FROM spellings WHERE id=new.id; END;
 CREATE TRIGGER IF NOT EXISTS changed_detail AFTER INSERT ON details BEGIN DELETE FROM spellings WHERE id=new.clipId; END;
 CREATE INDEX IF NOT EXISTS title_lookup ON clips(title);
 CREATE INDEX IF NOT EXISTS pins_clip ON pins(clipId);
 `);
  db.function("spell", { deterministic: true }, spell);
  const byTitle = db.prepare(
    "SELECT c.id,c.text FROM clips c JOIN details d ON d.clipId=c.id WHERE d.kind='phrase' AND c.title=? LIMIT 2",
  );
  function resolve(text, stack = [], budget = { remaining: 128 }) {
    if (stack.length > 12 || --budget.remaining < 0) throw Error("引用过多，请简化模板");
    let len = 0;
    const result = text
      .replace(/\{\{\s*光标\s*\}\}/g, "{{光标}}")
      .replace(/\{\{\s*引用[：:]\s*([^{}\n]+?)\s*\}\}/g, (_, title) => {
        const matches = byTitle.all(title.trim());
        if (matches.length !== 1)
          throw Error(matches.length ? "模板重名：" + title : "引用不存在：" + title);
        const child = matches[0];
        if (stack.includes(child.id)) throw Error("检测到循环引用：" + title);
        const value = resolve(child.text, [...stack, child.id], budget);
        if ((len += value.length) > 1000000) throw Error("展开后的模板过长");
        return value;
      });
    if (result.length > 1000000) throw Error("展开后的模板过长");
    if (result.split("{{光标}}").length > 2) throw Error("一个模板只能有一个光标位置");
    return result;
  }
  if(!db.pragma("table_info(extras)").some(c=>c.name==="lastUsed"))db.exec("ALTER TABLE extras ADD COLUMN lastUsed INTEGER DEFAULT 0");
  if(!db.pragma("table_info(extras)").some(c=>c.name==="addedAt"))db.exec("ALTER TABLE extras ADD COLUMN addedAt INTEGER DEFAULT 0");
  const extra = db.prepare("SELECT note,uses,star,lastUsed,addedAt FROM extras WHERE id=?");
  const added = db.prepare("INSERT INTO extras(id,addedAt) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET addedAt=excluded.addedAt");
  const put = db.prepare(
    "INSERT INTO extras(id,note,uses,star) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET note=excluded.note,uses=excluded.uses,star=excluded.star",
  );
  function meta(id, m) {
    if (!m) return;
    const old = extra.get(id) || {};
    const note = m.note ?? old.note ?? "";
    if (typeof note !== "string" || note.length > 4000) throw Error("备注最多 4000 字");
    put.run(
      id,
      note,
      Number.isSafeInteger(m.uses) && m.uses >= 0 ? m.uses : old.uses || 0,
      m.star === undefined ? old.star || 0 : Number(!!m.star),
    );
    if(Number.isSafeInteger(m.addedAt) && m.addedAt>0 && m.addedAt<=8640000000000000)added.run(id,m.addedAt);
    if(Number.isSafeInteger(m.lastUsed) && m.lastUsed>0)db.prepare("UPDATE extras SET lastUsed=? WHERE id=?").run(m.lastUsed,id);
  }
  const index = db.transaction((limit) => {
    const rows = db
      .prepare(
        "SELECT c.id,c.title,d.tags,CASE WHEN d.kind='phrase' THEN substr(c.text,1,4096) ELSE '' END body FROM clips c LEFT JOIN details d ON d.clipId=c.id WHERE NOT EXISTS(SELECT 1 FROM spellings s WHERE s.id=c.id) ORDER BY c.copiedAt DESC,c.id DESC LIMIT ?",
      )
      .all(limit);
    const save = db.prepare("INSERT OR REPLACE INTO spellings VALUES(?,?)");
    for (const r of rows) save.run(r.id, [r.title, r.tags, r.body].map(spell).join(" "));
    return rows.length;
  });
  const tables = ["clips", "details", "pins", "layout", "extras"];
  let undoTimer;
  function discard() {
    clearTimeout(undoTimer);
    undoTimer = undefined;
    for (const t of tables) db.exec("DROP TABLE IF EXISTS temp.saved_" + t);
  }
  const remove = db.transaction((ids) => {
    db.exec("CREATE TEMP TABLE IF NOT EXISTS deleting(id TEXT PRIMARY KEY); DELETE FROM deleting");
    const mark = db.prepare("INSERT OR IGNORE INTO deleting VALUES(?)");
    ids.forEach((id) => mark.run(id));
    for (const t of tables) {
      const key = ["clips", "extras"].includes(t) ? "id" : "clipId";
      db.exec(
        "DROP TABLE IF EXISTS temp.saved_" +
          t +
          "; CREATE TEMP TABLE saved_" +
          t +
          " AS SELECT * FROM " +
          t +
          " WHERE " +
          key +
          " IN (SELECT id FROM deleting)",
      );
    }
    db.exec("DELETE FROM clips WHERE id IN (SELECT id FROM deleting);DELETE FROM deleting");
  });
  const restore = db.transaction(() => {
    if (!undoTimer) throw Error("没有可撤销的删除");
    if (db.prepare("SELECT 1 FROM saved_clips JOIN clips USING(hash)").get())
      throw Error("相同内容已重新复制，请先处理重复项");
    if (
      db
        .prepare(
          "SELECT coalesce(sum(bytes),0) n FROM (SELECT bytes FROM clips UNION ALL SELECT bytes FROM saved_clips)",
        )
        .get().n > settings().maxBytes
    )
      throw Error("空间不足，无法恢复");
    for (const t of tables)
      db.exec(
        "INSERT INTO " +
          t +
          " SELECT * FROM saved_" +
          t +
          (["pins", "layout"].includes(t) ? " WHERE boardId IN (SELECT id FROM boards)" : ""),
      );
    return db.prepare("SELECT count(*) n FROM saved_clips").get().n;
  });
  return {
    index,
    resolve,
    meta,
    extra,
    markAdded:id=>added.run(id,Date.now()),
    discard,
    remove(ids) {
      remove(ids);
      clearTimeout(undoTimer);
      undoTimer = setTimeout(() => {
        discard();
        collect();
      }, 60000);
      undoTimer.unref();
    },
    undo() {
      const n = restore();
      discard();
      return n;
    },
    protect(set) {
      if (undoTimer)
        for (const row of db.prepare("SELECT image,thumb FROM saved_clips WHERE image!=''").all()) {
          set.add(row.image);
          set.add(row.thumb);
        }
    },
    note(id, note) {
      if (!db.prepare("SELECT 1 FROM clips WHERE id=?").get(id)) throw Error("卡片不存在");
      meta(id, { note });
    },
    star(id) {
      const star = !extra.get(id)?.star;
      meta(id, { star });
      return star;
    },
    used(ids) {
      const inc = db.prepare(
        "INSERT INTO extras(id,uses,lastUsed) SELECT id,1,? FROM clips WHERE id=? ON CONFLICT(id) DO UPDATE SET uses=uses+1,lastUsed=excluded.lastUsed",
      );
      for (const id of new Set(ids)) inc.run(Date.now(),id);
    },
    ocrNext(skipped = []) {
      return db
        .prepare(
          "SELECT c.id,c.image FROM clips c LEFT JOIN extras e ON c.id=e.id WHERE c.type='image' AND e.ocr IS NULL AND c.id NOT IN (SELECT value FROM json_each(?)) ORDER BY c.copiedAt DESC LIMIT 1",
        )
        .get(JSON.stringify(skipped));
    },
    ocrText(id) {
      return db.prepare("SELECT ocr FROM extras WHERE id=?").get(id)?.ocr;
    },
    ocrSave(id, text) {
      db.prepare(
        "INSERT INTO extras(id,ocr) SELECT id,? FROM clips WHERE id=? ON CONFLICT(id) DO UPDATE SET ocr=excluded.ocr",
      ).run(text, id);
    },
    enrich(rows) {
      if (!rows.length) return rows;
      const marks = rows.map(() => "?").join(",");
      const data = new Map(
        db
          .prepare("SELECT id,note,uses,star FROM extras WHERE id IN (" + marks + ")")
          .all(...rows.map((c) => c.id))
          .map((c) => [c.id, c]),
      );
      for (const c of rows) {
        Object.assign(c, data.get(c.id));
        if (c.kind === "phrase" && c.text.includes("{{")) {
          try {
            c.expanded = resolve(c.text, [c.id]);
          } catch (e) {
            c.templateError = e.message;
          }
        }
      }
      return rows;
    },
  };
};
