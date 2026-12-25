"use strict";
const assert=require("node:assert/strict"), path=require("node:path");
const {performance}=require("node:perf_hooks");
const fs=require("node:fs");
async function run(){
  const runtime=path.resolve(process.argv[2]||"work/e5-runtime");
  const models=path.resolve(process.argv[3]||"work/e5");
  assert(fs.existsSync(path.join(runtime,"runtime.cjs")),"Missing CPU runtime");
  const {open}=require("../out/main/encoder.js");
  const start=performance.now();
  const encode=await open(runtime,models);
  const loaded=performance.now();
  const phrases=[
    "Could you share your rates for a collaboration?",
    "Poderia me informar seus valores para uma parceria?",
    "¿Podrías compartir tus tarifas de colaboración?",
    "请问合作报价是多少？",
    "Por favor, envie seu endereço de entrega e o código postal.",
    "Please send me your shipping address.",
    "¿Me puedes enviar tu dirección de envío?",
    "麻烦提供您的收货地址和邮编。"
  ];
  const price=await encode("询问合作报价");
  const first=performance.now();
  const docs=[];
  for(const s of phrases)docs.push(await encode(s));
  const queries=["询问合作报价","麻烦发一下收货地址","What is your shipping address?","¿Cuál es tu dirección de entrega?","Qual é o seu endereço de entrega?"];
  const times=[];
  for(const s of queries){
    const t=performance.now(), q=await encode(s);
    times.push(Math.round(performance.now()-t));
    const scores=docs.map(v=>v.reduce((sum,x,i)=>sum+x*q[i],0));
    console.log(s,scores.map(v=>v.toFixed(3)).join(" "));
    for(let i=0;i<4;i++){
      const positive=s===queries[0]?scores[i]:scores[i+4];
      const negative=s===queries[0]?scores[i+4]:scores[i];
      assert(positive>negative && positive>0.14,phrases[i]);
    }
  }
  // Same-language distractors must not crowd foreign translations out of the top five.
  const other=["请提供收款信息","会议室明天下午五点预订","饺子和包子怎么做？",
    "想确认一下视频什么时候会上线","When are you planning to publish the video?",
    "¿Cuándo piensas publicar el vídeo?","Quando você vai publicar o vídeo?"];
  for(const text of other)docs.push(await encode(text));
  const ranked=q=>docs.map((v,i)=>({i,score:v.reduce((sum,x,j)=>sum+x*q[j],0)}))
    .sort((a,b)=>b.score-a.score).slice(0,5).map(r=>r.i);
  const rates=ranked(price), videos=ranked(await encode("询问视频发布时间"));
  console.log({rates,videos});
  assert([0,2,3].every(i=>rates.includes(i)));
  assert([11,12,13,14].every(i=>videos.includes(i)));
  assert.equal(price.length,384);
  console.log("PASS E5 INT8", {loadMs:Math.round(loaded-start),firstMs:Math.round(first-loaded),warmMs:times,peakMiB:Math.round(process.resourceUsage().maxRSS/1024)});
}
run().catch(e=>{console.error(e);process.exitCode=1});
