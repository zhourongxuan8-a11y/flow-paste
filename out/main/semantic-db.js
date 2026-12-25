"use strict";
const {createHash} = require("node:crypto");
const eligible = "(clips.id IN (SELECT clipId FROM details WHERE kind IN ('phrase','saved')) OR clips.id IN (SELECT clipId FROM pins JOIN boards ON boards.id=pins.boardId WHERE scope='favorite'))";
const body = "coalesce(nullif(substr(clips.text,1,2048),''),(SELECT substr(ocr,1,2048) FROM extras WHERE id=clips.id),'')";
const scoped = q => q.quick || q.library || q.favorites || q.boardId;
exports.language=language;
const supported = new Set(["zh","en","pt","es"]);
let trigrams;
function language(value) {
  const s=value.replace(/\{\{.*?\}\}|https?:\/\/\S+/gu," ").toLowerCase();
  const words=s.match(/\p{Script=Latin}+/gu)||[];
  if((s.match(/\p{Script=Han}/gu)||[]).length > words.length/2) return "zh";
  if(!words.length) return "";
  if(/[ãõç]/.test(s)) return "pt";
  if(/[¿¡ñ]/.test(s)) return "es";
  const score={en:0,es:0,pt:0};
  for(const word of words){
    if(/^(the|and|an|you|your|we|hello|please|could|is|to|can|my|for|of|thanks|hi|our|this|what|how|do|with|are|send|thank|price)$/.test(word))score.en+=8;
    if(/^(el|los|las|la|por|una|un|del|su|tus?|sus|para|hola|gracias|con|en|es|puedes|precio|y|envío|compartir|cuándo|buenos|días|dirección)$/.test(word))score.es+=8;
    if(/^(o|os|as|uma|um|seus?|suas?|da|das|dos|do|você|com|em|para|olá|obrigad[oa]|preço|e|é|pode|por|enviar|compartilhar|quando|bom|dia|prazo|oi|entendi|tudo|bem|falar)$/.test(word))score.pt+=8;
  }
  trigrams ??= Object.fromEntries(Object.entries(require("./language-data.js")).map(([k,v])=>[k,new Set(v.split("|"))]));
  const text=" "+words.join(" ")+" ";
  for(let i=0;i<text.length-2;i++)for(const k in score)if(trigrams[k].has(text.slice(i,i+3)))score[k]++;
  return Object.keys(score).sort((a,b)=>score[b]-score[a])[0];
}
function document(row) {
  const text=row.body.trim();
  const content=text.startsWith(row.title)?text:row.title+"\n"+text;
  return {id:row.id,content,lang:language(text||row.title),key:createHash("sha256").update(content).digest("hex")};
}
exports.create = function semanticDb(db) {
  db.exec("CREATE TABLE IF NOT EXISTS e5(clipId TEXT PRIMARY KEY REFERENCES clips(id) ON DELETE CASCADE,vector BLOB NOT NULL);"+
    "CREATE TRIGGER IF NOT EXISTS e5_edit AFTER UPDATE OF title,text ON clips BEGIN DELETE FROM e5 WHERE clipId=new.id; END;"+
    "CREATE TRIGGER IF NOT EXISTS e5_ocr AFTER UPDATE OF ocr ON extras BEGIN DELETE FROM e5 WHERE clipId=new.id; END;"+
    "CREATE TRIGGER IF NOT EXISTS e5_ocr_new AFTER INSERT ON extras WHEN new.ocr IS NOT NULL BEGIN DELETE FROM e5 WHERE clipId=new.id; END;"+
    "CREATE TRIGGER IF NOT EXISTS e5_unpin AFTER DELETE ON pins BEGIN DELETE FROM e5 WHERE clipId=old.clipId; END;");
  db.function("text_language",{deterministic:true},language);
  const fields="clips.id,clips.title,"+body+" body";
  const current=db.prepare("SELECT "+fields+" FROM clips WHERE id=? AND "+eligible);
  const save=db.prepare("INSERT OR REPLACE INTO e5 VALUES(?,?)");
  const semanticSave=db.transaction(rows=>{
    for(const row of rows){
      const now=current.get(row.id);
      if(now && document(now).key===row.key && row.vector instanceof Float32Array && row.vector.length===384)
        save.run(row.id,Buffer.from(row.vector.buffer,row.vector.byteOffset,row.vector.byteLength));
    }
  });
  function filter(q,conditions,args,mode) {
    if(!scoped(q))return;
    if(mode || supported.has(q.language))conditions.push(eligible);
    if(supported.has(q.language)){
      conditions.push("text_language(coalesce(nullif(trim("+body+"),''),title))=?");
      args.push(q.language);
    }
  }
  // Recheck scope on every page, even if a favorite was removed while encoding.
  function combine(keyword){
    return {
      match:"("+keyword+" OR ("+eligible+" AND clips.id IN (SELECT value FROM json_each(?))))",
      field:",CASE WHEN "+keyword+" THEN 0 ELSE (SELECT key+1 FROM json_each(?) WHERE value=clips.id) END AS semanticRank"+
        ",CASE WHEN "+eligible+" THEN text_language(coalesce(nullif(trim("+body+"),''),title)) END AS language"
    };
  }
  function index(where,args,vector){
    if(!vector)return db.prepare("SELECT "+fields+" FROM clips "+where+" AND id NOT IN (SELECT clipId FROM e5) ORDER BY copiedAt DESC LIMIT 24").all(...args).map(document);
    const best=[];
    for(const row of db.prepare("SELECT clipId,vector FROM e5 WHERE clipId IN (SELECT id FROM clips "+where+")").iterate(...args)){
      if(row.vector.length!==1536)continue;
      let score=0;
      for(let i=0;i<384;i++)score+=vector[i]*row.vector.readFloatLE(i*4);
      if(!Number.isFinite(score) || score<0.14)continue;
      if(best.length===12 && score<=best[11].score)continue;
      best.push({id:row.clipId,score});
      best.sort((a,b)=>b.score-a.score);
      if(best.length>12)best.pop();
    }
    return best.map(r=>r.id);
  }
  return {filter,combine,index,semanticSave,scoped};
};
