"use strict";
const path=require("node:path");
const {language}=require("./semantic-db.js");
// Subtract the average of the same neutral prompts in each language.
// This reduces the model's tendency to rank unrelated same-language text first.
const references={
  zh:["您好，请问有什么可以帮到您？","我想确认一下具体的情况。","我们已经收到您的消息了。","今天有什么新消息吗？","请告诉我更多有关这件事的信息。"],
  en:["Hi, how can I help you?","I would like to check the details.","We have received your message.","What is new today?","Please tell me more about this."],
  pt:["Olá, como posso ajudar?","Gostaria de confirmar os detalhes.","Recebemos sua mensagem.","Quais são as novidades de hoje?","Por favor, me diga mais sobre isso."],
  es:["Hola, ¿en qué puedo ayudarte?","Me gustaría confirmar los detalles.","Hemos recibido su mensaje.","¿Qué novedades hay hoy?","Por favor, cuéntame más sobre esto."]
};
exports.open=async (runtime,dir)=>{
  const {ort,sp}=require(path.join(runtime,"runtime.cjs"));
  const tokenizer=new sp.SentencePieceProcessor();
  const session=await ort.InferenceSession.create(path.join(dir,"model_int8.onnx"),{
    executionProviders:["cpu"],intraOpNumThreads:2,interOpNumThreads:1,
    enableCpuMemArena:false,extra:{session:{"intra_op.allow_spinning":"0","inter_op.allow_spinning":"0"}}
  });
  await tokenizer.load(path.join(dir,"sentencepiece.bpe.model"));
  // Short phrases and search prompts use the same E5 similarity prefix.
  const raw=async text=>{
    // XLM-R reserves 0,1,2,3 for BOS, padding, EOS and unknown.
    const tokens=tokenizer.encodeIds("query: "+text.replace(/\s+/gu," ")).slice(0,510);
    const ids=[0,...tokens.map(id=>id===0?3:id+1),2];
    const feeds={};
    for(const name of session.inputNames){
      const values=name==="input_ids"?BigInt64Array.from(ids,BigInt):new BigInt64Array(ids.length).fill(name==="attention_mask"?1n:0n);
      feeds[name]=new ort.Tensor("int64",values,[1,ids.length]);
    }
    const result=await session.run(feeds);
    const hidden=result.last_hidden_state.data;
    const vector=new Float32Array(384);
    // Single, unpadded input. Mean pooling followed by L2 normalization.
    for(let j=0;j<hidden.length;j++)vector[j%384]+=hidden[j];
    const norm=Math.hypot(...vector);
    if(!norm || !Number.isFinite(norm))throw Error("模型输出异常");
    for(let j=0;j<vector.length;j++)vector[j]/=norm;
    return vector;
  };
  const centers=new Map();
  return async(text,lang=language(text))=>{
    const vector=await raw(text);
    if(!references[lang])return vector;
    if(!centers.has(lang)){
      const center=new Float32Array(384);
      for(const sample of references[lang]){
        const v=await raw(sample);
        for(let i=0;i<v.length;i++)center[i]+=v[i]/references[lang].length;
      }
      centers.set(lang,center);
    }
    const centered=vector.map((v,i)=>v-centers.get(lang)[i]);
    const norm=Math.hypot(...centered);
    return norm?centered.map(v=>v/norm):vector;
  };
};
