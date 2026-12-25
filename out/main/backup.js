"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { randomUUID, createHash } = require("node:crypto");

const magic = Buffer.from("PasteLocal/1\n");
const limit = 256 * 1024 ** 2;
function check(ok) {
  if (!ok) throw new Error("备份损坏、版本不支持或单项超过 256 MB");
}

// Length-prefixed frames keep memory proportional to a single clip.
function stream(fd) {
  const digest = createHash("sha256");
  function read(n) {
    const b = Buffer.allocUnsafe(n);
    for (let at = 0; at < n;) {
      const size = fs.readSync(fd, b, at, n - at);
      check(size > 0);
      at += size;
    }
    return b;
  }
  function write(b) {
    for (let at = 0; at < b.length;) {
      const size = fs.writeSync(fd, b, at);
      check(size > 0);
      at += size;
    }
  }
  return {
    put(b) {
      check(b.length <= limit);
      const head = Buffer.alloc(4);
      head.writeUInt32LE(b.length);
      digest.update(head).update(b);
      write(head);
      write(b);
    },
    get(max = limit) {
      const head = read(4);
      const size = head.readUInt32LE();
      check(size <= max);
      const b = read(size);
      digest.update(head).update(b);
      return b;
    },
    finish() { write(digest.digest()); fs.fsyncSync(fd); },
    verify() {
      check(read(32).equals(digest.digest()) && fs.readSync(fd, Buffer.alloc(1)) === 0);
    }
  };
}

module.exports = ({ db, root, insert, settings, library, groups }) => {
  const imagePath = name => {
    check(/^[a-f0-9-]+(?:-thumb)?\.png$/.test(name));
    return path.join(root, "images", name);
  };
  function exportData(file) {
    const tmp = file + "." + randomUUID() + ".tmp";
    const fd = fs.openSync(tmp, "wx");
    let count = 0, boardCount = 0;
    try {
      try {
        const out = stream(fd);
        out.put(magic);
        const boards = db.prepare("SELECT * FROM boards ORDER BY position,id").all();
        boardCount = boards.length;
        const meta = Buffer.from(JSON.stringify(boards));
        check(meta.length <= 16 * 1024 ** 2);
        out.put(meta);
        const pins = db.prepare("SELECT boardId FROM pins WHERE clipId=?");
        for (const row of db.prepare("SELECT * FROM clips ORDER BY copiedAt,id").iterate()) {
          const { sourcePath, image, thumb, bytes, ...clip } = row;
          if(image && clip.type==="text")clip.picture=true;
          if(library)clip.meta = library.exportMeta(row);
          clip.boards = pins.all(row.id).map(p => p.boardId);
          out.put(Buffer.from(JSON.stringify(clip)));
          if (clip.type === "image" || clip.picture) {
            for (const name of [image, thumb]) out.put(fs.readFileSync(imagePath(name)));
          }
          count++;
        }
        out.put(Buffer.alloc(0));
        out.finish();
      } finally { fs.closeSync(fd); }
      fs.renameSync(tmp, file);
      return { count, boards: boardCount };
    } catch (error) {
      fs.rmSync(tmp, { force: true });
      throw error;
    }
  }
  function importData(file,unified=false) {
    const fd = fs.openSync(file, "r");
    const written = [];
    try {
      return db.transaction(() => {
        const input = stream(fd);
        check(input.get(magic.length).equals(magic));
        const boards = JSON.parse(input.get(16 * 1024 ** 2));
        check(Array.isArray(boards));
        const map = new Map(), used = new Set();
        const findBoard = db.prepare("SELECT id FROM boards WHERE scope=? AND (id=? OR name=?) ORDER BY id=? DESC,position,id");
        const addBoard = db.prepare("INSERT INTO boards VALUES(?,?,?,(SELECT COALESCE(MAX(position),-1)+1 FROM boards),?)");
        let addedBoards = 0;
        const scopes = new Map();
        for (const b of boards) {
          const scope = b.scope ?? "favorite";
          check(["favorite","library","tag"].includes(scope));
          scopes.set(b.id,scope);
          check(typeof b.id === "string" && /^[a-f0-9-]{36}$/.test(b.id) && !map.has(b.id)
            && typeof b.name === "string" && b.name.trim() && b.name.length <= 240 && !b.name.includes("\0")
            && typeof b.color === "string" && /^#[a-f0-9]{6}$/i.test(b.color));
          let id = findBoard.all(scope,b.id, b.name, b.id).find(row => !used.has(row.id))?.id;
          if (!id) {
            id = randomUUID();
            addBoard.run(id, b.name, b.color, scope);
            addedBoards++;
          }
          map.set(b.id, id);
          used.add(id);
        }
        groups.parents();
        const find = db.prepare("SELECT id FROM clips WHERE hash=?");
        const pin = db.prepare("INSERT OR IGNORE INTO pins VALUES(?,?)");
        const { maxBytes, retentionDays } = settings();
        let remaining = maxBytes - db.prepare("SELECT COALESCE(SUM(bytes),0) n FROM clips").get().n;
        let count = 0, duplicates = 0, expired = 0, pins = 0;
        const cutoff = Date.now() - retentionDays * 86400000;
        while (true) {
          const data = input.get();
          if (!data.length) break;
          const c = JSON.parse(data);
          check(["image","text","link"].includes(c.type)
            && ["source","title","text","html","rtf","hash"].every(k => typeof c[k] === "string")
            && c.title.length <= 160 && c.source.length <= 4096 && /^[a-f0-9]{64}$/.test(c.hash)
            && ["width","height","createdAt","copiedAt"].every(k => Number.isSafeInteger(c[k]) && c[k] >= 0 && c[k] <= 8640000000000000)
            && Array.isArray(c.boards) && c.boards.every(id => map.has(id)));
          if(c.picture) check(c.picture===true && c.type==="text" && c.meta?.kind==="phrase" && !c.meta.trigger && !c.html && !c.rtf);
          const images = c.type === "image" || c.picture ? [input.get(), input.get()] : [];
          for (const b of images) check(b.length >= 24 && b.subarray(0,8).toString("hex") === "89504e470d0a1a0a");
          if(c.picture) check(c.hash===createHash("sha256").update(JSON.stringify(["phrase",c.text])).update(images[0]).digest("hex"));
          if (!images.length) check(c.hash === createHash("sha256").update(JSON.stringify([c.type,c.text,c.html,c.rtf])).digest("hex"));
          const match = find.get(c.hash);
          const id = match?.id || randomUUID();
          if (match) duplicates++;
          else {
            if (retentionDays && c.copiedAt < cutoff && !c.boards.length && (!c.meta || c.meta.kind==='clip')) { expired++; continue; }
            const bytes = images.length ? images[0].length + images[1].length + (c.picture ? Buffer.byteLength(c.text) : 0) :
              Buffer.byteLength(c.text) + Buffer.byteLength(c.html) + Buffer.byteLength(c.rtf, "base64");
            if ((remaining -= bytes) < 0) throw new Error("空间不足，请先提高存储上限。此次导入已取消");
            const names = images.map((b, i) => {
              const name = id + (i ? "-thumb.png" : ".png");
              const dest = imagePath(name);
              const handle = fs.openSync(dest, "wx");
              written.push(dest);
              try { fs.writeFileSync(handle, b); } finally { fs.closeSync(handle); }
              return name;
            });
            insert.run({ ...c, id, sourcePath:"", bytes, image:names[0] || "", thumb:names[1] || "" });
            count++;
          }
          for (const board of c.boards) {
            check(scopes.get(board)!=="tag");
            if (scopes.get(board)==="library") {
              check(["phrase","profile"].includes(c.meta?.kind));
              if (db.prepare("SELECT 1 FROM pins JOIN boards ON boardId=boards.id WHERE clipId=? AND scope='library'").get(id)) continue;
            }
            pins += pin.run(id, map.get(board)).changes;
          }
          library.restore(c,id,map,!!match);
        }
        input.verify();
        if(unified)groups.unify();
        return { count, duplicates, expired, pins, boards:addedBoards };
      })();
    } catch (error) {
      for (const name of written) { try { fs.unlinkSync(name); } catch {} }
      if (error instanceof SyntaxError) throw new Error("备份格式错误，导入已取消");
      throw error;
    } finally { fs.closeSync(fd); }
  }
  return { exportData, importData, importLibrary:file=>importData(file,true) };
};
