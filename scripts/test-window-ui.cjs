const fs=require('fs'),path=require('path');const assert=require('node:assert/strict');const http=require('node:http');
const {defaults}=require('../out/main/chunks/types-BLuK7iaR.js');
const base=path.resolve('out/renderer');
const stub=`
let listeners=new Set(),events=[];
const emit=(kind,message)=>listeners.forEach(fn=>fn({kind,message}));
const settings={...${JSON.stringify(defaults)},theme:"stone",panelPosition:"bottom"};
const rows=Array.from({length:36},(_,i)=>({id:"clip-"+i,title:"Example "+i,text:"Clipboard example "+i,type:i%4===0?"link":"text",source:"Chrome",copiedAt:Date.now()-i*1000,bytes:48,boardIds:[],tags:[],saved:false}));
window.qa={events,emit};
window.paste={
  state:async()=>({settings,stats:{bytes:8000,count:rows.length,sources:["Chrome"],tags:[]},tagGroups:[],shortcut:{registered:true},quickRegistered:true,bridgeReady:true}),
  query:async q=>({items:rows.slice(q.offset||0,(q.offset||0)+q.limit),total:rows.length}),
  workspace:async expanded=>{emit("workspace",expanded);return expanded},
  workspaceCounts:async()=>[{source:"Chrome",type:"text",count:36}],
  settingsWindow:async open=>{events.push(["settings",open]);return open},
  windowGesture:async(...args)=>{events.push(args);return true},
  onChange:fn=>{listeners.add(fn);return ()=>listeners.delete(fn)},
  get:async id=>rows.find(c=>c.id===id),settings:async patch=>Object.assign(settings,patch),
  desktop:async()=>{},panelReady:async()=>{},imageUrl:p=>p,resize:async()=>{},hide:async()=>{},semantic:async()=>({ready:false,busy:false}),shortcutRecord:async()=>{},checkUpdates:async()=>{}
};
`;
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 if(url.pathname==='/mock.js'){res.setHeader('Content-Type','text/javascript');return res.end(stub)}
 const rel=url.pathname==='/'?'index.html':url.pathname.slice(1);
 if(!/^(assets\/)?[\w.-]+\.(js|css|html|png)$/.test(rel)){res.writeHead(404);return res.end()}
 const filename=path.join(base,rel);
 if(!fs.existsSync(filename)){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type',({js:'text/javascript',css:'text/css',html:'text/html',png:'image/png'})[rel.split('.').pop()]);
 if(rel==='index.html')return res.end(fs.readFileSync(filename,'utf8').replace('<script type="module"','<script src="./mock.js"></script><script type="module"'));
 res.end(fs.readFileSync(filename));
});
const delay=ms=>new Promise(r=>setTimeout(r,ms));
// A dedicated synthetic browser profile; no access to the user's browser data.
const profile=fs.mkdtempSync(path.resolve("work/window-ui-"));
const chrome=process.env.FLOW_TEST_CHROME||path.join(process.env.ProgramFiles||"C:/Program Files","Google/Chrome/Application/chrome.exe");
const child=require("node:child_process").spawn(chrome,["--headless","--disable-gpu","--remote-debugging-port=0","--user-data-dir="+profile,...(process.env.FLOW_TEST_NO_SANDBOX==="1"?["--no-sandbox"]:[]),"about:blank"],{windowsHide:true,stdio:"ignore"});
child.on("error",e=>console.error("Chrome startup:",e.message));
async function main(){
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 let page;for(let i=0;i<100;i++){try{const port=fs.readFileSync(path.join(profile,'DevToolsActivePort'),'utf8').split('\n')[0];page=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();break}catch{await delay(100)}}assert.ok(page,'Chrome debugging endpoint unavailable');
 const ws=new WebSocket(page.find(x=>x.type==='page').webSocketDebuggerUrl);
 await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});
 let id=0;const pending=new Map(),errors=[];
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(Error(JSON.stringify(m.error))):p.resolve(m.result)}else if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text+" "+m.params.exceptionDetails.exception?.description)};
 function call(method,params={}){return new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params}))})}
 async function run(expression){const r=await call('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value}
 async function until(expression){for(let i=0;i<80;i++){if(await run(expression))return;await delay(50)}throw Error('Timed out: '+expression)}
 async function viewport(width,height){await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});await delay(180)}
 async function click(selector){await run('document.querySelector('+JSON.stringify(selector)+').click()');await delay(300)}
 async function drag(selector,dx,dy){
   const pos=await run('(()=>{const r=document.querySelector('+JSON.stringify(selector)+').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()');
   await run('qa.events.length=0');
   await call('Input.dispatchMouseEvent',{type:'mousePressed',...pos,button:'left',buttons:1,clickCount:1});
   await call('Input.dispatchMouseEvent',{type:'mouseMoved',x:pos.x+dx,y:pos.y+dy,button:'left',buttons:1});
   await delay(70);
   await call('Input.dispatchMouseEvent',{type:'mouseReleased',x:pos.x+dx,y:pos.y+dy,button:'left',buttons:0,clickCount:1});
   await delay(70);
   const events=await run('qa.events.filter(e=>["start","move","end"].includes(e[0]))');
   assert.equal(events[0]?.[0],'start',selector);assert.equal(events.at(-1)?.[0],'end',selector);
   assert.equal(events[0][1],events.at(-1)[1]);assert.equal(events.at(-1)[3].x-events[0][3].x,dx);assert.equal(events.at(-1)[3].y-events[0][3].y,dy);
   assert.equal(await run('document.documentElement.classList.contains("window-gesturing")'),false);
   return events[0][2];
 }
 try{
  await call('Runtime.enable');await call('Page.enable');
  await viewport(1000,720);
  await call('Page.navigate',{url:'http://127.0.0.1:'+server.address().port});
  await until('!!document.querySelector("article")');
  await click('.studio-layout button:last-child');
  await until('!!document.querySelector(".workspace")');
  assert.equal(await drag('.window-move-strip',70,35),'move');
  for(const edge of ['n','ne','e','se','s','sw','w','nw']){
   const dx=edge.includes('w')?20:edge.includes('e')?-20:0,dy=edge.includes('n')?20:edge.includes('s')?-20:0;
   assert.equal(await drag('[data-window-edge="'+edge+'"]',dx,dy),edge);
  }
  for(const [w,h] of [[1440,900],[950,690],[720,500],[640,440]]){
   await viewport(w,h);
   const overflow=await run('[".toolbar",".collection-head",".history-body",".cards-scroll"].map(s=>{let e=document.querySelector(s);return [s,e.scrollWidth-e.clientWidth]}).filter(e=>e[1]>3)');
   assert.deepEqual(overflow,[],'workspace '+w);
  }
  await viewport(950,690);await click('.palette-control');await until('!!document.querySelector(".settings-window-title")');
  assert.equal(await drag('.settings-window-title',60,30),'move');
  for(const edge of ['n','ne','e','se','s','sw','w','nw']){
   const dx=edge.includes('w')?20:edge.includes('e')?-20:0,dy=edge.includes('n')?20:edge.includes('s')?-20:0;
   assert.equal(await drag('.settings-modal [data-window-edge="'+edge+'"]',dx,dy),edge);
  }
  for(const [w,h] of [[900,700],[680,500],[520,420]]){
   await viewport(w,h);
   for(let tab=0;tab<4;tab++){
    await click('.settings-layout aside>button:nth-of-type('+(tab+1)+')');
    const size=await run('(()=>{const e=document.querySelector(".settings-content");return [e.scrollWidth,e.clientWidth,e.clientHeight]})()');
    assert.ok(size[0]<=size[1]+3 && size[2]>=200,JSON.stringify({w,tab,size}));
   }
  }
  await click('.settings-modal .modal-close');await until('!document.querySelector(".settings-window")');
  assert.equal(await run('qa.events.filter(e=>e[0]==="settings").at(-1)?.[1]'),false);
  await viewport(1000,720);await click('.studio-layout button:first-child');
  assert.equal(await run('document.querySelectorAll(".window-edge").length'),0);
  await click(".palette-control");await until('!!document.querySelector(".settings-window-title")');
  assert.equal(await run('document.querySelectorAll(".window-edge").length'),8);
  await click(".settings-modal .modal-close");await until('!document.querySelector(".settings-window")');
  assert.equal(await run('document.querySelectorAll(".window-edge").length'),0);
  assert.deepEqual(errors,[]);
  console.log('PASS Chromium UI: drag strip and 8 edge pointer grips in both floating views, responsive workspace at 640–1440px, all 4 settings pages at 520–900px, closing and layout switch');
 }finally{ws.close();server.close();child.kill()}
}
main().catch(e=>{console.error(e);server.close();child.kill();process.exitCode=1});
