"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const electron = require("electron");
const node_fs = require("node:fs");
const node_path = require("node:path");
const node_crypto = require("node:crypto");
const assert = require("node:assert/strict");
const index = require("../index.js");
require("node:url");
require("node:worker_threads");
require("node:child_process");
require("node:readline");
require("node:events");
require("./types-BLuK7iaR.js");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
class UnavailableDesktop extends Error {
}
async function until(check, timeout = 5e3) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    if (await check()) return;
    await wait(40);
  }
  throw new Error("等待状态超时");
}
function makeClip(text, source = "Notion", age = 0) {
  const type = /^https?:\/\/\S+$/.test(text) ? "link" : "text";
  return { id: node_crypto.randomUUID(), type, title: text.split("\n")[0].slice(0, 100), text, html: "", rtf: "", image: "", thumb: "", width: 0, height: 0, source, sourcePath: "", copiedAt: Date.now() - age, createdAt: Date.now() - age, hash: node_crypto.createHash("sha256").update(JSON.stringify([type, text, "", ""])).digest("hex"), bytes: Buffer.byteLength(text), boardIds: [] };
}
function landscape() {
  const w = 960, h = 640, pixels = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4, t = y / h, ridge = 340 + Math.sin(x / 170) * 85 + Math.cos(x / 90) * 25, front = 455 + Math.sin(x / 260 + 2) * 65;
    let rgb = t < 0.68 ? [218 - 28 * t, 223 - 25 * t, 202 - 30 * t] : [153, 169, 126];
    if (y > ridge) rgb = [131, 157, 114];
    if (y > front) rgb = [78, 110, 84];
    if ((x - 690) ** 2 + (y - 155) ** 2 < 53 ** 2) rgb = [244, 219, 155];
    pixels[i] = rgb[2];
    pixels[i + 1] = rgb[1];
    pixels[i + 2] = rgb[0];
    pixels[i + 3] = 255;
  }
  return electron.nativeImage.createFromBitmap(pixels, { width: w, height: h });
}
async function selfTest(c) {
  // Run twice on the same isolated profile to exercise real process restarts.
  if(process.argv.includes("--layout-only")){
    const expected=process.argv.includes("--expect-workspace");
    const run=js=>c.window.webContents.executeJavaScript(js);
    assert.equal((await c.store.call("settings")).workspace,expected);
    await c.showPanel();
    await until(()=>run("!!document.querySelector('.app .studio-layout')"));
    await until(()=>run("document.documentElement.dataset.theme==='stone'"));
    await until(()=>run("document.querySelector('.app').classList.contains('workspace')==="+expected));
    const mode=expected?"first":"last";
    await run("document.querySelector('.studio-layout button:"+mode+"-child').click()");
    await until(async()=>(await c.store.call("settings")).workspace===!expected);
    await run("window.paste.hide()");
    await c.showPanel();
    await until(()=>run("document.querySelector('.app').classList.contains('workspace')==="+!expected));
    await until(()=>c.testMetrics.panelSettledId===c.testMetrics.panelShowId);
    node_fs.writeFileSync(node_path.join(process.env.PASTE_TEST_OUTPUT,"passed.txt"),"PASS restored "+(expected?"workspace":"quick panel")+" and saved the other layout");
    return;
  }
  if(process.argv.includes("--workspace-only")){
    const run=s=>c.window.webContents.executeJavaScript(s);
    const click=selector=>run("document.querySelector("+JSON.stringify(selector)+").click()");
    const ready=selector=>until(()=>run("!!document.querySelector("+JSON.stringify(selector)+")"));
    const shot=async name=>{
      await wait(390);
      const img=await c.window.webContents.capturePage();
      node_fs.writeFileSync(node_path.join(process.env.PASTE_TEST_OUTPUT,name+".png"),img.resize({width:c.window.getSize()[0]}).toPNG());
    };
    const samples=["设计周海报修改意见\n主视觉保留山和湖面的倒影，标题向左移一点。横版和竖版各出一张，周五下午一起看。","https://dribbble.com","本周工作安排\n周三确认版式，周四完成印刷打样。\n周五 15:00，二楼会议室评审。","const accent = '#171715';\nconst surface = '#faf9f7';","寄样信息\n明天下午两点后可以收件。","https://figma.com/community","卡片入场曲线\ntransition: transform 180ms ease-out;"];
    const data=Array.from({length:137},(_,i)=>makeClip(samples[i]||"项目记录 "+i,["微信","Chrome","备忘录","VS Code"][i%4],(i+1)*60000));
    await c.store.call("seed",data);
    const png=landscape().toPNG();
    await c.store.call("librarySave",{kind:"phrase",title:"山湖日落 · 横版插画",text:"设计预览",tags:["设计/插画/海报","灵感"],picture:{png,thumb:png,width:960,height:640}});
    for(const name of ["设计/插画/封面","设计/排版","工作/翻译","工作/达人沟通话术","工作/海报","旅行","其他","资料","素材/照片"])
      await c.store.call("boardSave",{scope:"tag",name,color:"#cb936b"});
    c.notify("data");
    await c.showPanel();
    await ready("article");
    const bounds=c.window.getBounds();
    assert.equal(await run("document.documentElement.dataset.theme"),"stone");
    assert.equal(await run("!!document.querySelector('.workspace')"),false);
    await shot("quick");
    await click("article[data-index='1']");
    const selected=()=>run("document.querySelector('article[aria-selected=true]')?.dataset.clipId");
    const selectedId=await selected();
    assert.equal(selectedId,data[0].id);
    await click(".studio-layout button:last-child");
    await ready(".workspace .studio-detail");
    assert.ok(c.window.getBounds().height>bounds.height);
    assert.equal(await selected(),selectedId);
    await until(()=>run("document.querySelector('.studio-sources')?.children.length>=4"));
    // Exercise the actual renderer pointer handlers and main-process IPC.
    assert.equal(c.window.isResizable(),false);
    async function dragWindow(selector,dx,dy,expected){
      await wait(150);
      const before=c.window.getBounds();
      const pos=await run("(()=>{let r=document.querySelector("+JSON.stringify(selector)+").getBoundingClientRect();return {x:Math.round(r.x+r.width/2),y:Math.round(r.y+r.height/2)}})()");
      const wc=c.window.webContents,debuggerAPI=wc.debugger;
      debuggerAPI.attach("1.3");
      const dispatch=(type,x,y,buttons)=>debuggerAPI.sendCommand("Input.dispatchMouseEvent",{type,x,y,button:"left",buttons,clickCount:1});
      await run("window.dragTrace=[]; for(const name of ['pointerdown','pointermove','pointerup','gotpointercapture','lostpointercapture'])document.addEventListener(name,e=>{window.dragTrace.push([name,e.clientX,e.clientY,e.screenX,e.screenY,e.target?.className?.toString(),e.isPrimary])},{capture:true,once:true})");
      try{
        await dispatch("mousePressed",pos.x,pos.y,1);
        await wait(100);
        await dispatch("mouseMoved",pos.x+dx,pos.y+dy,1);
        try {await until(()=>Object.entries(expected).every(([key,value])=>c.window.getBounds()[key]===value),2500)}
        catch(e){throw Error("Desktop drag "+selector+" failed: "+JSON.stringify({before,expected,actual:c.window.getBounds(),trace:await run("window.dragTrace"),gesture:c.testMetrics.windowGesture}))}
        const after=c.window.getBounds();
        await dispatch("mouseReleased",pos.x+dx+before.x-after.x,pos.y+dy+before.y-after.y,0);
        await wait(100);
        assert.deepEqual(c.window.getBounds(),after);
      }finally{debuggerAPI.detach()}

    }
    const area=electron.screen.getDisplayMatching(c.window.getBounds()).workArea;
    const initial={x:area.x+30,y:area.y+30,width:Math.min(1000,area.width-100),height:Math.min(700,area.height-100)};
    c.window.setBounds(initial);
    await dragWindow(".window-move-strip",35,25,{x:initial.x+35,y:initial.y+25});
    const moved=c.window.getBounds();
    await dragWindow("[data-window-edge=se]",-80,-60,{width:moved.width-80,height:moved.height-60});
    const resized=c.window.getBounds();
    await dragWindow("[data-window-edge=nw]",25,30,{x:resized.x+25,y:resized.y+30,width:resized.width-25,height:resized.height-30});
    const remembered=c.window.getBounds();
    await click(".studio-layout button:first-child");
    await until(()=>run("!document.querySelector('.workspace')"));
    assert.deepEqual(c.window.getBounds(),bounds);
    await click(".studio-layout button:last-child");
    await ready(".workspace");
    assert.deepEqual(c.window.getBounds(),remembered);
    assert.equal(await selected(),selectedId);
    await click(".palette-control");
    await ready(".settings-window-title");
    const expectedSettings=require("../window-geometry.js").defaultBounds(area,"settings");
    await until(()=>Object.entries(expectedSettings).every(([key,value])=>c.window.getBounds()[key]===value));
    const settingsStart=c.window.getBounds();
    await dragWindow(".settings-window-title",20,15,{x:settingsStart.x+20,y:settingsStart.y+15});
    const settingsMoved=c.window.getBounds();
    await dragWindow("[data-window-edge=se]",-100,-80,{width:settingsMoved.width-100,height:settingsMoved.height-80});
    const settingsSize=c.window.getBounds();
    assert.ok(await run("document.querySelector('.settings-content').scrollWidth<=document.querySelector('.settings-content').clientWidth+2"));
    await click(".settings-modal .modal-close");
    await until(()=>run("!document.querySelector('.settings-window')"));
    assert.deepEqual(c.window.getBounds(),remembered);
    await click(".palette-control");
    await ready(".settings-window-title");
    assert.deepEqual(c.window.getBounds(),settingsSize);
    await click(".settings-modal .modal-close");
    await until(()=>run("!document.querySelector('.settings-window')"));
    for(const [width,height] of [[1440,900],[1280,800],[1024,720],[950,690]]){
      c.window.setBounds({x:10,y:15,width,height});
      await shot("workspace-"+width);
      assert.ok(await run("document.querySelector('.studio-detail').innerText.includes('主视觉')"));
      assert.ok(await run("['.toolbar','.collection-head','.history-body','.cards-scroll'].every(s=>{let b=document.querySelector(s);return b.scrollWidth<=b.clientWidth+2})"),"工作区溢出 "+width);
    }
    await c.setSettings({theme:"light"});
    await until(()=>run("document.documentElement.dataset.theme==='light'"));
    c.window.setBounds({x:10,y:15,width:1292,height:644});
    await wait(350);
    const metrics=await run(`(()=>{
      const rect=s=>document.querySelector(s).getBoundingClientRect();
      const a=rect("article"),b=rect("article[data-index='1']"),d=rect("article[data-index='2']");
      return [a.left-rect(".studio-filters").right,b.left-a.right,d.top-a.bottom,rect(".studio-preview").left-b.right]
    })()`);
    assert.ok(metrics[0]>=19&&metrics[1]>=15&&Math.abs(metrics[1]-metrics[2])<1&&metrics[3]>=19,JSON.stringify(metrics));
    const leaf=".studio-tag-name[title='设计/插画/海报']";
    await ready(leaf);
    assert.equal(await run(`document.querySelector("${leaf}").innerText`),"海报");
    assert.equal(await run(`document.querySelector("${leaf}").parentElement.dataset.depth`),"2");
    await run("document.querySelector('.studio-tag-tree').scrollIntoView({block:'start'})");
    await shot("tag-tree");
    await click(".studio-branch[aria-label='收起设计/插画']");
    await until(()=>run(`!document.querySelector("${leaf}")`));
    await ready(".studio-tag-name[title='设计/排版']");
    await click(".studio-fold");
    await until(()=>run("!document.querySelector('.studio-tag-row[data-depth=\"1\"]')"));
    await click(".studio-tag-search");
    await until(()=>run("document.activeElement.matches('.studio-tag-bar input')"));
    const searchPos=()=>run("document.querySelector('.studio-tag-bar').getBoundingClientRect().top");
    const y=await searchPos();
    const searchTag=text=>run(`((el,v)=>{Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}))})(document.activeElement,${JSON.stringify(text)})`);
    await searchTag("没有这个标签");
    await ready(".studio-tag-tree .tree-empty");
    assert.ok(Math.abs(await searchPos()-y)<2,"empty results moved tag search");
    await searchTag("海报");
    await ready(leaf);
    await ready(".studio-tag-name[title='工作/海报']");
    await ready(".studio-tag-name[title='设计/插画']");
    await shot("tag-search");
    await searchTag("＃设计／插画／海报");
    await until(()=>run("document.querySelectorAll('.studio-tag-row').length===3"));
    await run("document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))");
    await until(()=>run("!document.querySelector('.studio-tag-bar input')"));
    assert.equal(await run(`!!document.querySelector("${leaf}")`),false);
    assert.equal(await run("document.querySelector('.search-box input').value"),"");
    await click(".studio-fold");
    await ready(leaf);
    await click(".studio-tag-search");
    await until(()=>run("document.activeElement.matches('.studio-tag-bar input')"));
    await searchTag("插画/海报");
    await ready(leaf);
    await run("document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))");
    await ready(".selected-tags button[title='移除筛选 #设计/插画/海报']");
    await until(()=>run("document.querySelectorAll('article').length===1"));
    await click(".studio-tag-name[title='设计']");
    await ready(".selected-tags button[title='移除筛选 #设计']");
    await click(".studio-filters header button");
    await click(".nav-item:first-child .board-tab");
    await ready("article[data-index='1']");
    await click("article[data-index='1']");
    await until(async()=>await selected()===selectedId);
    await c.setSettings({theme:"stone"});
    c.window.setBounds({x:10,y:15,width:950,height:690});
    await wait(300);
    const sink=c.testMetrics.fixture={writes:[],items:[]};
    await click(".studio-preview footer button:first-child");
    await until(()=>sink.writes.length===1);
    assert.equal(await sink.writes[0]["text/plain"].text(),data[0].text);
    await click(".studio-preview footer button:last-child");
    await until(()=>sink.writes.length===2);
    assert.equal(await sink.writes[1]["text/plain"].text(),data[0].text);
    await run("document.querySelector('article[data-index=\"2\"]').dispatchEvent(new MouseEvent('click',{bubbles:true,ctrlKey:true}))");
    await until(()=>run("document.querySelectorAll('article[aria-selected=true]').length===2"));
    await click(".studio-layout button:first-child");
    await until(()=>run("!document.querySelector('.workspace')"));
    assert.equal(await run("document.querySelectorAll('article[aria-selected=true]').length"),2);
    await click(".studio-layout button:last-child");
    await ready(".workspace");
    assert.equal(await run("document.querySelectorAll('article[aria-selected=true]').length"),2);
    assert.ok(await run("document.querySelector('.studio-preview footer button').disabled"));
    await click("article[data-index='1']");
    const fill=value=>run("((el,v)=>{Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}))})(document.querySelector('.search-box input'),"+JSON.stringify(value)+")");
    await fill("海报修改意见");
    await until(()=>run("document.querySelector('.result-count').innerText.includes('1 项')"));
    await click(".studio-layout button:first-child");
    await until(()=>run("!document.querySelector('.workspace')"));
    assert.equal(await run("document.querySelector('.search-box input').value"),"海报修改意见");
    await click(".studio-layout button:last-child");
    await ready(".workspace");
    assert.equal(await selected(),selectedId);
    await fill("");
    await ready(".cards-track[data-loaded='60']");
    await click(".studio-filters [title='链接']");
    await until(()=>run("document.querySelectorAll('article').length===2"));
    await click(".studio-filters header button");
    await ready("article[data-index='5']");
    await click(".studio-sources [title='微信']");
    await until(()=>run("document.querySelector('.result-count').innerText.includes('35 项')"));
    await click(".studio-layout button:first-child");
    await until(()=>run("!document.querySelector('.workspace')"));
    assert.deepEqual(c.window.getBounds(),bounds);
    assert.ok(await run("document.querySelector('.result-count').innerText.includes('35 项')"));
    await click(".studio-layout button:last-child");
    await ready(".workspace");
    await click(".studio-filters header button");
    await until(()=>run("document.querySelector('.result-count').innerText.includes('138 项')"));
    await run("const order=document.querySelector('.studio-order select');order.value='old';order.dispatchEvent(new Event('change',{bubbles:true}))");
    await until(async()=>await selected()===data[136].id);
    await run("document.querySelector('article').focus();document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true}))");
    await until(async()=>await selected()!==data[136].id);
    // Check the beginning and end of each page after the native resize has painted.
    await run("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true))))");
    for(const [loaded,last] of [[60,59],[120,119],[138,137]]){
      await ready(".cards-track[data-loaded='"+loaded+"']");
      const pos=await run("(()=>{const list=document.querySelector('.cards-scroll');list.scrollTop=list.scrollHeight;for(let i=0;i<4;i++)list.dispatchEvent(new Event('scroll'));return [list.scrollTop,list.scrollHeight,list.clientHeight]})()");
      try{
        await ready("article[data-index='"+last+"']");
      }catch{
        const after=await run("(()=>{const list=document.querySelector('.cards-scroll');return [list.scrollTop,list.scrollHeight,list.clientHeight,list.firstElementChild.dataset.loaded,[...list.querySelectorAll('article')].map(el=>el.dataset.index)]})()");
        throw Error("分页定位失败 "+JSON.stringify({loaded,last,pos,after}));
      }
    }
    await click("article[data-index='137']");
    const tail=await selected();
    assert.equal(await run("document.querySelector('.studio-detail h3')?.innerText"),"山湖日落 · 横版插画");
    await click(".studio-layout button:first-child");
    await until(()=>run("!document.querySelector('.workspace')"));
    await until(async()=>await selected()===tail);
    await click(".studio-layout button:last-child");
    await ready(".workspace");
    await until(async()=>await selected()===tail);
    await click(".studio-switch button:last-child");
    await ready(".workspace.view-list");
    await shot("list");
    await click(".palette-control");
    await ready(".theme-choice");
    await click(".theme-choice:has(.dark)");
    await until(()=>run("document.documentElement.dataset.theme==='dark'"));
    await click(".theme-choice:has(.stone)");
    await until(()=>run("document.documentElement.dataset.theme==='stone'"));
    await shot("settings");
    await click("[aria-label=关闭对话框]");
    await until(()=>run("!document.querySelector('.settings-window')"));
    const savedSize=c.window.getBounds();
    await run("window.paste.hide()");
    await c.showPanel();
    await ready(".workspace");
    assert.deepEqual(c.window.getBounds(),savedSize);
    await c.showPanel(true);
    await ready(".quick-shell");
    await run("window.paste.hide()");
    await c.showPanel();
    await ready(".workspace");
    assert.deepEqual(c.window.getBounds(),savedSize);
    assert.equal((await c.store.call("settings")).workspace,true);
    await click(".studio-layout button:first-child");
    await until(()=>run("!!document.querySelector('.app:not(.workspace)')"));
    assert.deepEqual(c.window.getBounds(),bounds);
    await c.setSettings({panelPosition:"edge"});
    await ready(".docked");
    const dock=c.window.getBounds();
    await shot("docked");
    await click(".studio-layout button:last-child");
    await ready(".workspace");
    await click(".studio-layout button:first-child");
    await ready(".docked");
    await until(async()=>(await c.store.call("settings")).workspace===false);
    assert.deepEqual(c.window.getBounds(),dock);
    await wait(250);
    node_fs.writeFileSync(node_path.join(process.env.PASTE_TEST_OUTPUT,"passed.txt"),"PASS workspace layout memory, nested tags, search, collapse, spacing, move and resize, settings geometry, filters, paging, sorting, themes and dock restore");
    return;
  }
  if(process.argv.includes("--journey-only")){
    // On a fresh Windows machine the native helper may start after the renderer.
    // The fixture uses readCapture's real sequence checks, so wait before copying.
    try {
      await until(() => c.bridge.ready, 15000);
      await c.bridge.call("ping");
    } catch (cause) {
      throw new Error("桌面自测启动失败，Windows 剪贴板辅助进程未就绪", { cause });
    }
    // Private in-memory clipboard. Exercise the real renderer, IPC and format conversion.
    const out=process.env.PASTE_TEST_OUTPUT, wc=c.window.webContents;
    const run=s=>wc.executeJavaScript(s);
    const snap=async name=>{
      await wait(230);
      node_fs.writeFileSync(node_path.join(out,name+".png"),(await wc.capturePage()).resize({width:c.window.getSize()[0]}).toPNG());
    };
    const click=async selector=>{
      const point=await run("(()=>{const b=document.querySelector("+JSON.stringify(selector)+");b.scrollIntoView({block:'nearest'});const r=b.getBoundingClientRect();return {x:Math.round(r.x+r.width/2),y:Math.round(r.y+r.height/2)}})()");
      wc.sendInputEvent({type:"mouseMove",...point});
      for(const type of ["mouseDown","mouseUp"])wc.sendInputEvent({type,button:"left",clickCount:1,...point});
      await wait(100);
    };
    const ready=selector=>until(()=>run("!!document.querySelector("+JSON.stringify(selector)+")"));
    const fill=(s,value,enter=false)=>run("((el,v)=>{el.focus();Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));"+(enter?"el.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));":"")+"})(document.querySelector("+JSON.stringify(s)+"),"+JSON.stringify(value)+")");
    const sink=c.testMetrics.fixture={writes:[],items:[]};
    async function copy(text,html=""){
      const data={"text/plain":new Blob([text],{type:"text/plain"})};
      if(html)data["text/html"]=new Blob([html],{type:"text/html"});
      sink.items=[new electron.ClipboardItem(data)];
      await c.readCapture({source:"Example",path:"example.exe"},true);
    }
    const check=(label,actual,expected)=>{
      node_fs.appendFileSync(node_path.join(out,"journey.txt"),JSON.stringify({label,actual,expected})+"\n");
      if(actual!==expected)failures.push(label);
    };
    const failures=[];
    await c.setSettings({theme:"light",hoverPreview:false,autoOcr:false});
    const reply="Olá! Quando você vai publicar o vídeo?";
    await copy(reply,"<strong>"+reply+"</strong>");
    await wait(30);
    await copy("这是上一条结果");
    await c.showPanel();
    await ready(".clip-card");
    c.window.setSize(780,320);
    await wait(300);
    await snap("history");
    await click("[aria-label=设置]");
    await ready(".settings-layout");
    check("打开设置时背景不可操作",await run("document.querySelector('.toolbar').inert"),true);
    await run("document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))");
    await until(()=>run("!document.querySelector('.modal-backdrop')"));
    check("关闭设置归还焦点",await run("document.activeElement.matches('[aria-label=设置]')"),true);
    const search=".search-box input";
    await fill(search,"不存在的目标",true);
    await wait(180);
    check("空结果不能粘贴旧记录",sink.writes.length,0);
    sink.writes=[];
    await fill(search,"vídeo",true);
    await wait(250);
    check("快速回车只粘贴当前命中",await sink.writes[0]?.["text/plain"]?.text(),reply);
    await ready(".keep-button");
    await click(".keep-button");
    await ready(".keep-button[aria-pressed=true]");
    await snap("saved");
    check("正文只展示一次",await run("document.querySelector('.card-content').innerText.split('Olá!').length-1"),1);
    const tagNow=await run("!!document.querySelector('.status-message .tag-now')");
    check("保存后直接添加标签",tagNow,true);
    if(tagNow){
      await click(".status-message .tag-now");
      await ready(".tag-box input");
      await fill(".tag-box input","#工作/催稿 #市场/巴西");
      await snap("tag-editor");
      await click(".tool-actions .primary-button");
      await until(()=>run("document.querySelectorAll('.tag-summary button').length===2"));
    }
    await fill(search,"");
    await ready(".cards-scroll[aria-busy=false]");
    await click(".nav-item:nth-child(2) .board-tab");
    await until(()=>run("document.querySelectorAll('.clip-card').length===1"));
    await snap("library");
    if(tagNow){
      await click(".tag-filter");
      await ready(".tree-name[title='工作']");
      await click(".tree-name[title='工作']");
      await click(".tree-name[title='市场']");
      await snap("filters");
      check("宽屏筛选时可见结果",await run("document.querySelector('.clip-card').getBoundingClientRect().left>document.querySelector('.group-panel').getBoundingClientRect().right"),true);
      await click(".group-done");
      await ready(".clear-tags");
      await click(".clear-tags");
      await fill(search,"葡语＋催稿");
      await wait(230);
      check("按语言加用途查找",await run("document.querySelectorAll('.clip-card').length"),1);
      await fill(search,"#工作 #市场/巴西");
      await wait(230);
      check("输入多个标签交叉查找",await run("document.querySelectorAll('.clip-card').length"),1);
      await fill(search,"");
      await ready(".cards-scroll[aria-busy=false] .keep-button[aria-pressed=true]");
      await click(".keep-button");
      await ready(".status-message .restore-common");
      await click(".restore-common");
      await ready(".keep-button[aria-pressed=true]");
      check("撤销移出保留标签",await run("document.querySelectorAll('.tag-summary button').length"),2);
    }
    await fill(search,"vídeo");
    await wait(220);
    sink.writes=[];
    await run("document.querySelector('.search-box input').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))");
    await until(()=>sink.writes.length>0);
    check("富文本原样保留",await sink.writes[0]["text/html"]?.text(),"<strong>"+reply+"</strong>");
    await c.showPanel(true);
    await ready(".quick-list button");
    await fill(".quick-view input","这是上一条");
    await wait(180);
    await c.showPanel(true);
    await copy("刚复制的链接 https://example.org");
    await c.showPanel(true);
    await wait(300);
    await snap("reopen");
    check("快捷搜索重开回到新内容",await run("document.querySelector('.quick-list button')?.innerText.includes('刚复制')"),true);
    await fill(".quick-view input","");
    await wait(120);
    await copy("刚刚复制的第二条");
    await wait(250);
    check("打开期间同步复制",await run("document.querySelector('.quick-list button')?.innerText.includes('第二条')"),true);
    await fill(".quick-view input","vídeo");
    await wait(150);
    sink.writes=[];
    await run("document.querySelector('.quick-list button').focus();document.activeElement.click()");
    await until(()=>sink.writes.length===1);
    check("快捷粘贴保留原文",await sink.writes[0]["text/plain"].text(),reply);
    await fill(".quick-view input","葡语+催稿",true);
    await wait(200);
    check("快捷搜索语言前缀与快速回车",sink.writes.length,2);
    await c.store.call("librarySave",{kind:"profile",title:"联络资料卡",fields:[{name:"姓名",value:"例子"},{name:"地址",value:"示例路"}],tags:[]});
    c.notify("data");
    await fill(".quick-view input","联络资料卡");
    await until(()=>run("document.querySelector('.quick-list button')?.innerText.includes('联络资料卡')"));
    await click(".quick-list button");
    await ready(".profile-row");
    await click(".tool-dialog .modal-close");
    await until(()=>run("!document.querySelector('.tool-dialog')"));
    check("关闭资料卡后可继续快捷搜索",await run("document.activeElement.matches('.quick-view input')"),true);
    await c.showPanel(false);
    await ready(".search-box input");
    await fill(search,"联络资料卡");
    await until(()=>run("document.querySelector('.clip-card')?.innerText.includes('联络资料卡')"));
    sink.writes=[];
    await run("document.querySelector('.search-box input').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))");
    await wait(230);
    check("资料卡回车先选择字段",await run("!!document.querySelector('.profile-row')"),true);
    check("资料卡不直接贴出全部字段",sink.writes.length,0);
    const png=landscape().toPNG();
    sink.items=[new electron.ClipboardItem({"image/png":new Blob([png],{type:"image/png"})})];
    for(let i=0;i<3;i++)await c.readCapture({source:"Example",path:"example.exe"},true);
    check("重复截图只有一对文件",(await c.store.call("integrity")).images,2);
    const pic=(await c.store.call("query",{type:"image"})).items[0];
    await c.store.call("keep",[pic.id],true);
    sink.writes=[];
    await c.pasteClip(pic.id,false,true);
    check("图片复制可解码",electron.nativeImage.createFromBuffer(Buffer.from(await sink.writes[0]["image/png"].arrayBuffer())).getSize().width,960);
    check("复制动作更新最近使用",(await c.store.call("query",{library:true,usage:"recent"})).items[0]?.id,pic.id);
    assert.deepEqual(failures,[]);
    return;
  }
  if(process.argv.includes("--semantic-only")){
    const run=s=>c.window.webContents.executeJavaScript(s);
    const click=s=>run("document.querySelector("+JSON.stringify(s)+").click()");
    const fill=(selector,text)=>run("((el,value)=>{el.focus();Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el),'value').set.call(el,value);el.dispatchEvent(new Event('input',{bubbles:true}))})(document.querySelector("+JSON.stringify(selector)+"),"+JSON.stringify(text)+")");
    const output=process.env.PASTE_TEST_OUTPUT;
    const snap=async name=>{await wait(250);node_fs.writeFileSync(node_path.join(output,name+".png"),(await c.window.webContents.capturePage()).toPNG())};
    const metrics=()=>electron.app.getAppMetrics().filter(m=>m.name==="Flow Paste E5");
    const start=Date.now();
    await c.store.call("librarySave",{kind:"phrase",tags:[],title:"Orçamento",text:"Poderia me informar seus valores para uma parceria?"});
    await c.store.call("librarySave",{kind:"phrase",tags:[],title:"Precios",text:"¿Podrías compartir tus tarifas de colaboración?"});
    const en=makeClip("Could you share your rates for a collaboration?");
    await c.store.call("seed",[en,makeClip("How much is your collaboration fee?")]);
    await c.store.call("keep",[en.id],true);
    c.notify("data");
    await c.showPanel();
    assert.equal(metrics().length,0);
    if(process.argv.includes("--download-e5")){
      await click("[aria-label=设置]");
      await until(()=>run("!!document.querySelector('.semantic-settings')"));
      assert.equal((await c.state()).settings.semantic,false);
      assert(await run("!!document.querySelector('.semantic-settings button[aria-expanded=false]')"),"需要可展开的跨语言语义搜索入口");
      assert(!await run("!!document.querySelector('.semantic-actions button')"));
      await click(".semantic-settings button[aria-expanded]");
      await until(()=>run("!!document.querySelector('.semantic-actions button[data-action=download]')"));
      assert.equal((await c.state()).settings.semantic,false);
      await run("document.querySelector('.semantic-actions').scrollIntoView({block:'center'})");
      await snap("choose");
      await click(".semantic-actions button[data-action=download]");
      await until(()=>run("document.querySelector('.semantic-settings strong').textContent.includes('已开启') || !!document.querySelector('.semantic-settings [role=alert]')"),180000);
      await run("document.querySelector('.semantic-settings').scrollIntoView({block:'center'})");
      await snap("download");
      assert(await run("document.querySelector('.semantic-settings strong').textContent.includes('已开启')"));
      assert.equal((await c.state()).settings.semantic,true);
      assert.equal(metrics().length,0);
      await click(".semantic-actions button[data-action=disable]");
      await until(()=>run("!!document.querySelector('.semantic-actions button[data-action=enable]')"));
      assert.equal((await c.state()).settings.semantic,false);
      await click(".semantic-actions button[data-action=enable]");
      await until(()=>run("!!document.querySelector('.semantic-actions button[data-action=disable]')"));
      assert.equal((await c.state()).settings.semantic,true);
      return;
    }
    await c.installModel(process.env.PASTE_TEST_E5);
    await click("[aria-label=设置]");
    await until(()=>run("!!document.querySelector('.semantic-settings')"));
    await run("document.querySelector('.semantic-settings').scrollIntoView({block:'center'})");
    await snap("settings");
    await run("document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))");
    await until(()=>run("!document.querySelector('.semantic-settings')"));
    assert.equal(metrics().length,0);
    await click(".nav-item:nth-child(2) .board-tab");
    const input=".search-box input";
    await until(()=>run("!!document.querySelector('.semantic-language')"));
    const cold=Date.now();
    await fill(input,"葡语 询问合作报价");
    await until(()=>run("document.querySelectorAll('.clip-card').length===1 && !!document.querySelector('.clip-card[data-semantic]')"),20000);
    assert(await run("document.querySelector('.clip-card').innerText.includes('Orçamento')"));
    const coldMs=Date.now()-cold;
    const memory=metrics();
    assert.equal(memory.length,1);
    await snap("library");
    await fill(input,"");
    await click(".history-tab");
    await wait(150);
    await c.showPanel(true);
    await until(()=>run("!!document.querySelector('.quick-view input')"));
    await fill(".quick-view input","How much is");
    await until(()=>run("document.querySelector('.quick-list button')?.innerText.includes('How much')"));
    await fill(".quick-view input","询问合作报价");
    await until(()=>run("document.querySelectorAll('.quick-list button').length===3"));
    await snap("quick");
    const warm=Date.now();
    await run("let el=document.querySelector('.quick-view select');el.value='es';el.dispatchEvent(new Event('change',{bubbles:true}))");
    await until(()=>run("document.querySelectorAll('.quick-list button').length===1 && document.querySelector('.quick-list').innerText.includes('Precios')"));
    const warmMs=Date.now()-warm;
    await snap("filtered");
    c.window.hide();
    const idle=Date.now();
    // Opening and hiding plain history must not extend the model's lifetime.
    await wait(3500);
    await c.showPanel(false);
    await until(()=>run("!!document.querySelector('.history-tab')"));
    await fill(".search-box input","ordinary");
    await wait(250);
    c.window.hide();
    await until(()=>!metrics().length,28000);
    await c.store.call("add",makeClip("ordinary copy"));
    c.notify("data");
    await wait(500);
    assert.equal(metrics().length,0);
    node_fs.writeFileSync(node_path.join(output,"semantic.json"),JSON.stringify({coldMs,warmMs,memory:memory[0].memory,idleMs:Date.now()-idle,totalMs:Date.now()-start}));
    return;
  }
  if(process.argv.includes("--groups-only")){
    const run=s=>c.window.webContents.executeJavaScript(s);
    const click=s=>run("document.querySelector("+JSON.stringify(s)+").click()");
    const ready=s=>until(()=>run("!!document.querySelector("+JSON.stringify(s)+")"));
    const snap=async name=>{await wait(300);node_fs.writeFileSync(node_path.join(process.env.PASTE_TEST_OUTPUT,name+".png"),(await c.window.webContents.capturePage()).resize({width:c.window.getSize()[0]}).toPNG())};
    const a=makeClip("Olá! Quando você vai publicar o vídeo?");
    const b=makeClip("Can you send me your address?");
    await c.store.call("seed",[a,b]);
    c.notify("data");await c.showPanel();await ready(".clip-card");
    assert.equal(await run("Array.from(document.querySelectorAll('.board-tab'),b=>b.innerText.trim()).join('/')"),"历史/常用");
    await click("[data-clip-id='"+a.id+"'] .keep-button");
    await until(async()=>(await c.store.call("get",a.id)).saved);
    await click("[data-clip-id='"+b.id+"']");
    await wait(100);
    await run("window.dispatchEvent(new KeyboardEvent('keydown',{key:'d',ctrlKey:true,bubbles:true}))");
    await until(async()=>(await c.store.call("get",b.id)).saved);
    await run("document.querySelector('[data-clip-id=\\\""+a.id+"\\\"]').dispatchEvent(new MouseEvent('contextmenu',{bubbles:true}))");
    await ready(".context-menu");
    await run("[...document.querySelectorAll('.context-menu button')].find(b=>b.textContent==='管理标签').click()");
    await ready(".tag-box input");
    const fill=(selector,text)=>run("((el,value)=>{el.focus();Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el),'value').set.call(el,value);el.dispatchEvent(new Event('input',{bubbles:true}))})(document.querySelector("+JSON.stringify(selector)+"),"+JSON.stringify(text)+")");
    await fill(".tag-box input","#工作/催稿 #市场/巴西");
    await click(".tool-actions .primary-button");
    await until(async()=>(await c.store.call("get",a.id)).tags.length===2);
    await c.store.call("update",b.id,{tags:["工作/地址"]});
    await c.store.call("librarySave",{title:"委婉提醒",kind:"phrase",tags:["工作/催稿"],text:"请问本周视频什么时候可以发布？"});
    c.notify("data");await click(".nav-item:nth-child(2) .board-tab");
    await ready(".tag-filter");
    await click(".tag-filter");
    await ready(".tree-name[title='工作']");
    await click(".tree-name[title='工作']");
    await ready(".tree-name[title='工作/催稿']");
    await click(".tree-name[title='工作/催稿']");
    await until(()=>run("document.querySelectorAll('.clip-card').length===2"));
    await click(".tree-name[title='市场']");
    await until(()=>run("document.querySelectorAll('.clip-card').length===1"));
    await until(()=>run("document.querySelector('.tree-name[title=工作] small').textContent==='1'"));
    await snap("tags");
    await click(".tag-filter");
    await ready(".selected-tags button");
    await snap("result");
    await click(".selected-tags .clear-tags");
    await until(()=>run("document.querySelectorAll('.clip-card').length===3"));
    await c.setSettings({panelPosition:"right",theme:"dark"});
    c.window.setSize(400,780);
    await wait(500);
    await click(".tag-filter");
    await snap("side");
    assert(await run("document.querySelector('.tag-filter').getBoundingClientRect().right<innerWidth"));
    await click(".tag-filter");
    await click(".history-tab");
    await ready("[data-clip-id='"+a.id+"'] .keep-button");
    await click("[data-clip-id='"+a.id+"'] .keep-button");
    await until(async()=>!(await c.store.call("get",a.id)).saved);
    await snap("history");
    await click(".nav-item:nth-child(2) .board-tab");
    await ready(".usage-filter");
    await run("(()=>{const el=document.querySelector('.usage-filter');el.value='untagged';el.dispatchEvent(new Event('change',{bubbles:true}))})()");
    await ready(".empty-state");
    await click(".empty-state button");
    await until(()=>run("document.querySelectorAll('.clip-card').length===2"));
    return;
  }
  if(process.argv.includes("--views-only")){
    const out=process.env.PASTE_TEST_OUTPUT;
    const run=s=>c.window.webContents.executeJavaScript(s);
    const log=x=>node_fs.appendFileSync(node_path.join(out,"results.txt"),JSON.stringify(x)+"\n");
    const shot=async name=>{
      const image=await c.window.webContents.capturePage();
      node_fs.writeFileSync(node_path.join(out,name+".png"),image.resize({width:Math.round(c.window.getSize()[0])}).toPNG());
    };
    const choose=async mode=>{
      await run("document.querySelector('[aria-label=设置]').click()");
      await wait(240);
      await run("[...document.querySelectorAll('.settings-layout aside button')].find(b=>b.textContent.includes('外观')).click()");
      await until(()=>run("!!document.querySelector('.browse-options')"));
      await run("document.querySelectorAll('.browse-options button')["+["cards","compact","list"].indexOf(mode)+"].click()");
      await until(async()=> (await c.state()).settings.browseMode===mode);
      await wait(1100);
      if(mode==="compact")await shot("settings");
      await run("document.querySelector('[aria-label=关闭对话框]').click()");
      await wait(300);
    };
    await c.setSettings({panelPosition:"right",theme:"dark",hoverPreview:false});
    c.window.setResizable(true);
    const samples=["春季发布会日程\n上午十点签到，十一点开始演示。","https://example.org/design","设计评审记录\n调整封面留白，保留主标题。","试用反馈\n快捷搜索和常用回复","项目资料 / 营销 / 图片","会议邀请\n周五 15:00","超长标题".repeat(120)];
    await c.store.call("seed",Array.from({length:154},(_,i)=>makeClip(samples[i] || "示例记录 "+i,["Notion","Edge","超长来源名称".repeat(5),"Word"][i%4],(i+1)*60000)));
    const png=landscape().toPNG();
    await c.store.call("librarySave",{kind:"phrase",title:"活动邀请",text:"欢迎参加本周的线下活动。",tags:["回复"],picture:{png,thumb:png,width:960,height:640}});
    c.notify("data");
    await c.showPanel();
    await until(()=>run("!!document.querySelector('.view-cards .clip-card')"));
    for(const mode of ["compact","list","cards"]){
      await choose(mode);
      for(const [position,width,height,theme] of [
        ["right",400,900,"dark"],["edge",480,768,"light"],["right",420,720,"orbit"],
        ["bottom",950,360,"system"],["bottom",660,260,"courier"],["bottom",1240,480,"orbit"]]){
        await c.setSettings({panelPosition:position,theme});
        c.window.setBounds({x:15,y:15,width,height});
        await wait(width===400?900:540);
        const result=await run(`(()=>{
          const host=document.querySelector('.cards-scroll'), bounds=host.getBoundingClientRect();
          const rects=Array.from(host.querySelectorAll('article'),e=>e.getBoundingClientRect());
          return {actual:[innerWidth,innerHeight],visible:rects.filter(r=>r.top>=bounds.top-1 && r.bottom<=bounds.bottom+1 && r.left>=bounds.left-1 && r.right<=bounds.right+1).length,
          overlap:rects.some((r,i)=>rects.slice(i+1).some(b=>b.left<r.right && b.top<r.bottom && b.bottom>r.top && b.right>r.left)),
          cross:document.querySelector('.docked')?host.scrollWidth-host.clientWidth:host.scrollHeight-host.clientHeight,
          mode:document.querySelector('main').className}
        })()`);
        log({expected:mode,position,width,height,theme,...result});
        assert(Math.abs(result.actual[0]-width)<3 && Math.abs(result.actual[1]-height)<3,JSON.stringify(result));
        if(width===400 || width===950 || width===660)await shot(mode+width);
        if(width===400)assert(result.visible>=({cards:3,compact:8,list:15})[mode]);
        if(width===950){
          await run("document.querySelector('article').focus();document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}))");
          await until(()=>run("document.querySelector('article[aria-selected=true]')?.getBoundingClientRect().left>100"));
          await run("document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Home',bubbles:true}))");
          await until(()=>run("document.querySelector('article[aria-selected=true]')?.dataset.index==='0'"));
        }
        assert(result.mode.includes("view-"+mode) && result.visible>0 && !result.overlap && result.cross<=2,JSON.stringify(result));
      }
      await c.setSettings({panelPosition:"right",theme:"dark"});
      c.window.setSize(400,900);
      await wait(300);
      await run("document.querySelector('article').focus();document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'End',bubbles:true}))");
      await until(()=>run("Number(document.querySelector('article[aria-selected=true]')?.dataset.index)>=59"));
      await until(()=>run("Number(document.querySelector('article:last-child')?.dataset.index)>=60"));
      await run("document.querySelector('article').focus();document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Home',bubbles:true}))");
      await until(()=>run("document.querySelector('article[aria-selected=true]')?.dataset.index==='0'"));
    }
    return;
  }

  if(process.argv.includes("--sidebar-only")){
    const run=script=>c.window.webContents.executeJavaScript(script);
    if(process.argv.includes("--check-release")){
      const updates=require("../updates.js");
      const latest=await updates.latest((url,init)=>electron.net.fetch(url,init),"0.0.0");
      assert.ok(latest?.version);
      node_fs.writeFileSync(node_path.join(process.env.PASTE_TEST_OUTPUT,"release.txt"),latest.version);
    }
    await c.setSettings({panelPosition:"right",theme:"dark"});
    await c.store.call("add",makeClip("会议安排\n周五下午三点，会议室见。"));
    c.notify("data");
    await c.showPanel();
    await until(()=>run("document.querySelectorAll('.board-tab').length===2"));
    await wait(800);
    await run("document.querySelector('.nav-item:nth-child(2) .board-tab').click()");
    await until(()=>run("!!document.querySelector('.tag-filter')"));
    await run("document.querySelector('.tag-filter').click()");
    await until(()=>run("!!document.querySelector('.group-new')"));
    assert(!await run("!!document.querySelector('.tree-header,.tree-empty')"));
    await wait(450);
    node_fs.writeFileSync(node_path.join(process.env.PASTE_TEST_OUTPUT,"empty.png"),(await c.window.webContents.capturePage()).resize({width:c.window.getSize()[0]}).toPNG());
    await run("document.querySelector('.history-tab').click()");
    for(const width of [400,480]){
      c.window.setSize(width,760);
      await wait(500);
      const result=await run("(()=>{const rect=s=>document.querySelector(s).getBoundingClientRect();return {gap:rect('.boards').top-rect('.search-box').bottom,top:rect('.search-box').top,right:rect('.toolbar button:last-child').right,width:innerWidth}})()");
      node_fs.writeFileSync(node_path.join(process.env.PASTE_TEST_OUTPUT,width+".png"),(await c.window.webContents.capturePage()).toPNG());
      assert.ok(result.gap>=13 && result.top>=12 && result.right<=result.width,JSON.stringify(result));
    }
    await run("document.querySelector('[aria-label=设置]').click()");
    await until(()=>run("document.body.innerText.includes('自动检查更新')"));
    return;
  }
  if (process.argv.includes("--themes-only")) {
    const out = process.env.PASTE_TEST_OUTPUT || node_path.join(process.cwd(), "outputs");
    const run = script => c.window.webContents.executeJavaScript(script);
    const click = selector => run("document.querySelector(" + JSON.stringify(selector) + ").click()");
    const shot = async name => {
      await wait(450);
      node_fs.writeFileSync(node_path.join(out, name + ".png"), (await c.window.webContents.capturePage()).toPNG());
    };
    await c.showPanel();
    if (process.argv.includes("--verify-theme")) {
      assert.equal((await c.state()).settings.theme, "orbit");
      await until(() => run("document.documentElement.dataset.theme === 'orbit' && !!document.querySelector('.orbit-node')"));
      await c.setSettings({ theme: "system" });
      await until(() => run("!document.querySelector('.art-stage')"));
      return;
    }
    assert.equal((await c.state()).settings.theme, "stone");
    for (const [i, text] of ["周五下午三点，老地方见。","https://type.today","品牌手册","发布会流程","https://figma.com","给设计组的留言","回访清单"].entries())
      await c.store.call("add", makeClip(text, i % 2 ? "Edge" : "Notion", i * 60000));
    c.notify("data");
    await until(() => run("!!document.querySelector('.clip-card')"));
    for (const theme of ["courier", "orbit"]) {
      await c.setSettings({panelPosition:"bottom"});
      c.window.setSize(1240, 360);
      await wait(300);
      await click('[aria-label="设置"]');
      await wait(300);
      await run("[...document.querySelectorAll('.settings-layout aside button')].find(b=>b.textContent.includes('外观')).click()");
      await wait(150);
      assert.equal(await run("document.querySelectorAll('.clean-options').length"), 1);
      assert.equal(await run("document.querySelectorAll('.theme-choice').length"), 6);
      await click('.theme-choice:has(.' + theme + ')');
      await until(async () => (await c.state()).settings.theme === theme);
      await run("document.querySelector('.theme-choice.chosen').scrollIntoView({block:'center'})");
      await shot(theme + "-settings");
      await click('[aria-label="关闭对话框"]');
      await until(() => run("!!document.querySelector('.art-stage')"));
      await wait(2900);
      await shot(theme);
      if (theme === "orbit") {
        await click(".orbit-node:nth-child(2)");
        await until(() => run("document.querySelector('.art-message').textContent.includes('type.today')"));
        await run("document.querySelector('.art-stage').dispatchEvent(new WheelEvent('wheel',{bubbles:true,deltaY:120}))");
        await until(() => run("document.querySelector('.art-message').textContent.includes('品牌手册')"));
      }
      await c.setSettings({panelPosition:"right"});
      c.window.setSize(420, 810);
      await shot(theme + "-side");
      await c.setSettings({panelPosition:"bottom"});
    }
    return;
  }

  const output = process.env.PASTE_TEST_OUTPUT || node_path.join(process.cwd(), "outputs");
  node_fs.mkdirSync(output, { recursive: true });
  const diagnostics = node_path.join(output, "../work");
  node_fs.mkdirSync(diagnostics, { recursive: true });
  const results = [], metrics = c.testMetrics;
  const original = await electron.clipboard.read();
  const test = async (name, fn) => {
    const start = performance.now();
    let status = "PASS";
    try {
      await fn();
    } catch (e) {
      if (e instanceof UnavailableDesktop) status = "SKIP: " + e.message;
      else {
        node_fs.writeFileSync(node_path.join(diagnostics, "test-progress.json"), JSON.stringify({ failed: name, results, metrics }, null, 2));
        throw e;
      }
    }
    results.push({ name, ms: Math.round((performance.now() - start) * 100) / 100, status });
    node_fs.writeFileSync(node_path.join(diagnostics, "test-progress.json"), JSON.stringify({ results, metrics }, null, 2));
  };
  const capture = async () => {
    const ping = await c.bridge.call("ping");
    await c.readCapture({ sequence: ping.sequence, source: "测试应用", path: "C:\\Test\\fixture.exe", excluded: false }, true);
  };
  try {
    await test("SQLite、迁移与辅助进程启动", async () => {
      await until(async () => c.bridge.ready);
      assert.equal((await c.store.call("integrity")).result, "ok");
      assert.equal((await c.state()).stats.count, 0);
    });
    await test("中文与多格式采集、内容去重", async () => {
      await electron.clipboard.write([new electron.ClipboardItem({ "text/plain": new Blob(["设计的意义\n让每一次复制，都成为下一次创作的起点。"]), "text/html": new Blob(["<p><strong>设计的意义</strong></p>"]), "text/rtf": new Blob(["{\\rtf1\\ansi Hello}"]) })]);
      await capture();
      let list = await c.store.call("query", {});
      assert.equal(list.total, 1);
      assert.ok(list.items[0].html.includes("strong"));
      assert.ok(Buffer.from(list.items[0].rtf, "base64").toString().includes("rtf1"));
      await capture();
      list = await c.store.call("query", {});
      assert.equal(list.total, 1);
    });
    const first = (await c.store.call("query", {})).items[0];
    await test("保存与恢复富文本、纯文本与自身写入抑制", async () => {
      assert.ok((await c.pasteClip(first.id, false, true)).ok);
      const rich = await electron.clipboard.read();
      assert.ok(rich.some((i) => i.types.includes("text/html")));
      await capture();
      assert.equal((await c.store.call("query", {})).total, 1);
      await c.pasteClip(first.id, true, true);
      const plain = await electron.clipboard.read();
      assert.ok(plain.some((i) => i.types.includes("text/plain")));
      assert.ok(!plain.some((i) => i.types.includes("text/html")));
      assert.equal(await electron.clipboard.readText(), first.text);
    });
    await test("真实 Win32 通知采集与暂停", async () => {
      c.setPaused(false);
      await electron.clipboard.writeText("剪贴板通知 · 自动记录");
      await until(async () => (await c.store.call("query", { search: "剪贴板通知" })).total === 1);
      c.setPaused(true);
      await electron.clipboard.writeText("暂停期间不应进入历史");
      await wait(180);
      assert.equal((await c.store.call("query", { search: "暂停期间" })).total, 0);
    });
    await test("图片原图、缩略图、尺寸与剪贴板往返", async () => {
      const png = landscape().toPNG();
      await electron.clipboard.write([new electron.ClipboardItem({ "image/png": new Blob([new Uint8Array(png)], { type: "image/png" }) })]);
      await capture();
      const image2 = (await c.store.call("query", { type: "image" })).items[0];
      assert.equal(image2.width, 960);
      assert.equal(image2.height, 640);
      assert.ok(node_fs.readFileSync(node_path.join(c.root, "images", image2.thumb)).length > 0);
      await c.pasteClip(image2.id, false, true);
      const copied = await electron.clipboard.read();
      const val = await copied[0].getType("image/png");
      assert.ok(val instanceof Blob);
      assert.ok(val.size > 0);
    });
    await test("排除应用与明确禁止历史的内容", async () => {
      await c.setSettings({ excludedApps: ["fixture.exe"] });
      await electron.clipboard.writeText("应排除的文本");
      await capture();
      assert.equal((await c.store.call("query", { search: "应排除" })).total, 0);
      await c.setSettings({ excludedApps: [] });
      await c.readCapture({ sequence: 0, source: "测试应用", path: "", excluded: true }, true);
      assert.equal((await c.store.call("query", { search: "应排除" })).total, 0);
    });
    await test("焦点恢复与 SendInput 实际粘贴到原生文本框", async () => {
      const desktop = await c.bridge.call("desktop");
      await c.bridge.call("fixture");
      await wait(150);
      await c.showPanel();
      await wait(150);
      if (desktop.foreground === 0) {
        metrics.nativePaste = "SKIP: 当前 Windows 交互桌面没有前台窗口";
        throw new UnavailableDesktop("当前 Windows 交互桌面不可用");
      }
      const result = await c.pasteClip(first.id, true);
      assert.ok(result.ok, result.message);
      await until(async () => (await c.bridge.call("fixtureText")).replace(/\r/g, "") === first.text);
      metrics.nativePaste = "PASS: Win32 TextBox received exact Unicode content";
    });
    await test("目标窗口关闭时安全降级", async () => {
      await c.bridge.call("fixtureClose");
      const result = await c.pasteClip(first.id, true);
      assert.equal(result.ok, false);
      assert.ok(result.message.includes("关闭"));
      assert.equal(await electron.clipboard.readText(), first.text);
    });
    await test("分组多重收藏、排序与删除保留记录", async () => {
      await c.store.call("boardSave", { name: "工作", color: "#69ad8d" });
      await c.store.call("boardSave", { name: "灵感", color: "#daaa52" });
      await c.store.call("boardSave", { name: "常用片段", color: "#a58ac9" });
      const boards2 = await c.store.call("boards");
      await c.store.call("pin", [first.id], boards2[0].id, true);
      await c.store.call("pin", [first.id], boards2[1].id, true);
      assert.equal((await c.store.call("get", first.id)).boardIds.length, 2);
      await c.store.call("boardMove", boards2[1].id, -1);
      assert.equal((await c.store.call("boards"))[0].name, "灵感");
      await c.store.call("boardDelete", boards2[1].id);
      assert.ok(await c.store.call("get", first.id));
      assert.equal((await c.store.call("get", first.id)).boardIds.length, 1);
      await c.store.call("boardSave", { name: "灵感", color: "#daaa52" });
    });
    await test("编辑、改名、中文搜索与字面通配符", async () => {
      await c.store.call("update", first.id, { title: "设计笔记", text: "为日常留一点空间。\n100% 的专注，留给真正重要的事情。" });
      assert.equal((await c.store.call("query", { search: "100%" })).total, 1);
      const edited = await c.store.call("get", first.id);
      assert.equal(edited.html, "");
      assert.equal(edited.title, "设计笔记");
    });
    await test("保留期限、收藏保护与清理普通历史", async () => {
      const old = makeClip("过期普通记录", "Notion", 40 * 864e5), pin = makeClip("过期收藏记录", "Notion", 40 * 864e5);
      await c.store.call("seed", [old, pin]);
      await c.store.call("pin", [pin.id], (await c.store.call("boards"))[0].id, true);
      await c.store.call("cleanup");
      assert.equal(await c.store.call("get", old.id), null);
      assert.ok(await c.store.call("get", pin.id));
      await c.store.call("clearHistory");
      assert.ok(await c.store.call("get", first.id));
      assert.ok(await c.store.call("get", pin.id));
      await c.store.call("remove", [pin.id]);
    });
    await test("空间上限优先清理非收藏、收藏占满拒绝新增", async () => {
      const limit = 64 * 1024 * 1024;
      await c.store.call("saveSettings", { maxBytes: limit });
      const a = makeClip("大记录 A"), b = makeClip("大记录 B");
      a.bytes = 40 * 1024 * 1024;
      b.bytes = 40 * 1024 * 1024;
      a.copiedAt -= 1e3;
      await c.store.call("add", a);
      await c.store.call("add", b);
      assert.equal(await c.store.call("get", a.id), null);
      await c.store.call("pin", [b.id], (await c.store.call("boards"))[0].id, true);
      const big = makeClip("空间不足记录");
      big.bytes = 40 * 1024 * 1024;
      await assert.rejects(c.store.call("add", big), /空间|占满/);
      await c.store.call("remove", [b.id]);
      await c.store.call("saveSettings", { maxBytes: 1024 ** 3 });
    });
    await test("快捷键冲突有明确错误且保留原设置", async () => {
      assert.ok(electron.globalShortcut.register("Control+Alt+F11", () => {
      }));
      await assert.rejects(c.setSettings({ shortcut: "Control+Alt+F11" }), /快捷键/);
      electron.globalShortcut.unregister("Control+Alt+F11");
      assert.equal((await c.state()).settings.shortcut, "Control+Alt+V");
    });
    await test("快捷键规范化与中文输入法物理按键", async () => {
      assert.equal(index.normalizeShortcut("ctrl + alt + v"), "Control+Alt+V");
      assert.equal(index.shortcutFromCode({ code: "KeyV", ctrlKey: true, altKey: true, shiftKey: false, metaKey: false }), "Control+Alt+V");
      assert.equal(index.shortcutFromCode({ code: "ControlLeft", ctrlKey: true, altKey: false, shiftKey: false, metaKey: false }), null);
      assert.throws(() => index.normalizeShortcut("Shift+V"));
      assert.throws(() => index.normalizeShortcut("Control+Alt+Process"));
    });
    await test("全局快捷键冲突可见、自动恢复与保存回滚", async () => {
      const a = "Control+Alt+Shift+F20", b = "Control+Alt+Shift+F21";
      assert.ok(electron.globalShortcut.register(a, () => {
      }));
      const manager = new index.ShortcutManager(a, () => {
      }, () => {
      });
      try {
        manager.start();
        assert.equal(manager.status().registered, false);
        assert.match(manager.status().error, /占用/);
        electron.globalShortcut.unregister(a);
        await until(async () => manager.status().registered, 6500);
        assert.equal(manager.status().error, "");
        await assert.rejects(manager.save(b, async () => {
          throw new Error("模拟保存失败");
        }), /保存失败/);
        assert.equal(manager.status().registered, true);
        assert.ok(!electron.globalShortcut.isRegistered(b));
        manager.beginRecording();
        assert.equal(manager.status().registered, false);
        assert.equal(manager.status().recording, true);
        await manager.save(a, async () => {
        });
        assert.equal(manager.status().registered, true);
        manager.beginRecording();
        manager.cancelRecording();
        assert.equal(manager.status().registered, true);
        manager.beginRecording();
        let commit;
        const pending = manager.save(b, () => new Promise((resolve) => {
          commit = resolve;
        }));
        manager.cancelRecording();
        assert.ok(!electron.globalShortcut.isRegistered(a));
        commit();
        await pending;
        assert.ok(electron.globalShortcut.isRegistered(b));
        assert.ok(!electron.globalShortcut.isRegistered(a));
      } finally {
        manager.dispose();
        electron.globalShortcut.unregister(a);
        electron.globalShortcut.unregister(b);
      }
    });
    await test("辅助进程退出自动恢复", async () => {
      c.bridge.process.kill();
      await wait(150);
      await until(async () => c.bridge.ready, 8e3);
      assert.ok(await c.bridge.call("ping"));
    });
    await test("一万条数据分页、筛选与搜索基准", async () => {
      const clips = Array.from({ length: 1e4 }, (_, i) => makeClip(`性能记录 ${i} · 项目设计与剪贴板搜索 ${i % 97 === 0 ? "唯一关键词" : ""}`, "Code", i * 1e3));
      const begin = performance.now();
      await c.store.call("seed", clips);
      metrics.seed10000Ms = +(performance.now() - begin).toFixed(2);
      const samples = [];
      for (let i = 0; i < 15; i++) {
        const s = performance.now();
        const found = await c.store.call("query", { search: "唯一关键词", limit: 60, offset: i % 2 * 10 });
        assert.equal(found.total, 104);
        samples.push(performance.now() - s);
      }
      samples.sort((a, b) => a - b);
      metrics.searchP50Ms = +samples[7].toFixed(2);
      metrics.searchP95Ms = +samples[14].toFixed(2);
      const one = await c.store.call("query", { limit: 60 }), two = await c.store.call("query", { limit: 60, offset: 60 });
      assert.equal(one.items.length, 60);
      assert.equal(two.items.length, 60);
      assert.ok(!one.items.some((a) => two.items.some((b) => a.id === b.id)));
      assert.equal((await c.store.call("query", { source: "Code" })).total, 1e4);
      await c.store.call("remove", clips.map((item) => item.id));
    });
    await test("关闭重开数据库后保留内容与分组", async () => {
      const other = new index.Store(c.root);
      await other.ready;
      assert.ok(await other.call("get", first.id));
      assert.equal((await other.call("boards")).length, 3);
      await other.close();
    });
    await c.store.call("clearHistory");
    const demos = [
      makeClip("每个好想法，都值得被记住。\n\n从一段文字、一张图片开始，\n把灵感变成下一次创作。", "Notion", 24e4),
      makeClip("https://www.figma.com/design", "Figma", 48e4),
      makeClip("const ideas = clipboard.history\n  .filter(item => item.inspiring)\n  .map(item => create(item))\n\n// Copy. Keep. Create.", "Code", 72e4),
      makeClip("周五的小计划\n\n✓ 整理本周的设计灵感\n✓ 把好用的片段加入常用\n○ 给下一周留一点空白", "WeChat", 12e5),
      makeClip("https://developer.mozilla.org/zh-CN/", "Chrome", 18e5)
    ];
    for (const demo of demos) await c.store.call("add", demo);
    await electron.clipboard.write([new electron.ClipboardItem({ "image/png": new Blob([new Uint8Array(landscape().toPNG())], { type: "image/png" }) })]);
    await capture();
    const image = (await c.store.call("query", { type: "image" })).items[0];
    await c.store.call("update", image.id, { title: "山间的片刻宁静" });
    await c.store.call("keep", [image.id, demos[0].id], true);
    c.notify("data");
    c.window.setBounds({ x: 15, y: 200, width: 1250, height: 420 });
    c.window.show();
    await wait(250);
    const js = async (source) => {
      try {
        return await c.window.webContents.executeJavaScript(source);
      } catch (e) {
        throw new Error(`Renderer check failed: ${source}
${String(e)}`);
      }
    };
    await until(async () => await js("document.querySelectorAll('.clip-card').length >= 6"));
    await test("界面安全、虚拟卡片、输入法 Enter 与截图", async () => {
      assert.equal(await js("typeof require"), "undefined");
      const imageResponse = await c.window.webContents.session.fetch(`paste-asset://local/${image.thumb}`);
      assert.equal(imageResponse.status, 200);
      const no = await c.window.webContents.session.fetch("paste-asset://local/not-a-managed-file.png");
      assert.equal(no.status, 404);
      const beforeIME = await electron.clipboard.readText();
      await js("window.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',isComposing:true,bubbles:true}))");
      assert.equal(await electron.clipboard.readText(), beforeIME);
      await js("document.documentElement.dataset.theme='light'");
      await wait(550);
      node_fs.writeFileSync(node_path.join(output, "界面预览-浅色.png"), (await c.window.webContents.capturePage()).toPNG());
      await js("document.documentElement.dataset.theme='dark'");
      await wait(350);
      node_fs.writeFileSync(node_path.join(output, "界面预览-深色.png"), (await c.window.webContents.capturePage()).toPNG());
      await js("document.documentElement.dataset.theme='light';document.querySelector('[aria-label=设置]').click()");
      await wait(400);
      node_fs.writeFileSync(node_path.join(output, "界面预览-设置.png"), (await c.window.webContents.capturePage()).toPNG());
      await js("document.querySelector('[aria-label=关闭对话框]').click()");
      c.window.setBounds({ ...c.window.getBounds(), height: 290 });
      await until(async () => await js("document.querySelector('.app').classList.contains('compact')"));
      await wait(220);
      node_fs.writeFileSync(node_path.join(output, "界面预览-紧凑.png"), (await c.window.webContents.capturePage()).toPNG());
    });
    await test("纸张主题、弹窗退场与快速重新打开", async () => {
      c.window.setBounds({ ...c.window.getBounds(), height: 420 });
      await wait(80);
      assert.equal(await js("getComputedStyle(document.documentElement).getPropertyValue('--panel').trim()"), "#f3f0e8");
      await js("document.querySelector('[aria-label=设置]').click()");
      await wait(60);
      assert.ok(await js("document.querySelector('.modal') !== null"));
      await js("document.querySelector('[aria-label=关闭对话框]').click()");
      await wait(35);
      assert.ok(await js("document.querySelector('.modal-backdrop.exiting')?.inert === true"));
      await js("document.querySelector('[aria-label=设置]').click()");
      await wait(250);
      assert.ok(await js("document.querySelector('.modal-backdrop')?.inert === false"));
      await js("document.querySelector('[aria-label=关闭对话框]').click()");
      await wait(220);
      assert.equal(await js("document.querySelector('.modal')"), null);
    });
    await test("重复唤起动效、筛选与卡片键盘选择", async () => {
      c.notify("hide");
      await wait(160);
      assert.equal(await js("document.querySelector('.app').getAnimations().length"), 0);
      c.notify("show","0");
      await wait(380);
      assert.equal(await js("getComputedStyle(document.querySelector('.app')).opacity"), "1");
      await js("document.querySelector('[aria-label=筛选]').click()");
      await wait(70);
      assert.ok(await js("document.querySelector('.filter-popover') !== null"));
      await js("window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))");
      await wait(220);
      assert.equal(await js("document.querySelector('.filter-popover')"), null);
      await js("document.querySelector('.clip-card').focus();window.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}))");
      await wait(60);
      assert.ok(await js("document.querySelectorAll('.clip-card')[1].getAttribute('aria-selected') === 'true'"));
    });
    await test("减少动画偏好与紧凑、窄屏布局", async () => {
      c.window.webContents.debugger.attach("1.3");
      try {
        await c.window.webContents.debugger.sendCommand("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
        c.notify("show");
        await wait(50);
        assert.equal(await js("document.querySelector('.app').getAnimations().filter(a=>a.playState==='running').length"), 0);
        assert.equal(await js("getComputedStyle(document.querySelector('.clip-card')).animationName"), "none");
        for (const width of [650, 900, 1250]) {
          c.window.setBounds({ ...c.window.getBounds(), width, height: 290 });
          await wait(80);
          assert.ok(await js("document.querySelector('.toolbar').scrollWidth <= document.querySelector('.toolbar').clientWidth"));
          assert.ok(await js("document.querySelector('.card-content').clientHeight > 55"));
        }
      } finally {
        await c.window.webContents.debugger.sendCommand("Emulation.setEmulatedMedia", { features: [] });
        c.window.webContents.debugger.detach();
      }
    });
    await test("设置页实际录入、冲突反馈、取消恢复与成功保存", async () => {
      c.window.setBounds({ ...c.window.getBounds(), width: 1250, height: 420 });
      c.window.show();
      c.notify("show");
      await wait(380);
      await js("document.querySelector('[aria-label=设置]').click()");
      await wait(350);
      await js("document.querySelector('[aria-label=设置唤起快捷键]').focus()");
      await until(async () => (await c.state()).shortcut.recording);
      await until(async () => await js("document.querySelector('.shortcut-recorder')?.classList.contains('recording')"));
      assert.ok(!await js("document.querySelector('.shortcut-recorder').value.includes('Ctrl')"));
      const busy = "Control+Alt+Shift+F19";
      assert.ok(electron.globalShortcut.register(busy, () => {
      }));
      try {
        await js("document.querySelector('.shortcut-recorder').dispatchEvent(new KeyboardEvent('keydown',{key:'Process',code:'F19',ctrlKey:true,altKey:true,shiftKey:true,isComposing:true,bubbles:true}))");
        await wait(40);
        await js("Array.from(document.querySelectorAll('.shortcut-controls button')).find(b=>b.textContent==='保存快捷键').click()");
        await until(async () => await js("document.querySelector('.shortcut-save-error')?.textContent.includes('占用')"));
        assert.equal((await c.state()).settings.shortcut, "Control+Alt+V");
      } finally {
        electron.globalShortcut.unregister(busy);
      }
      await js("document.querySelector('.shortcut-recorder').dispatchEvent(new KeyboardEvent('keydown',{key:'Process',code:'KeyJ',ctrlKey:true,altKey:true,shiftKey:false,isComposing:true,bubbles:true}))");
      await wait(40);
      await js("Array.from(document.querySelectorAll('.shortcut-controls button')).find(b=>b.textContent==='保存快捷键').click()");
      await until(async () => (await c.state()).settings.shortcut === "Control+Alt+J" && (await c.state()).shortcut.registered);
      assert.equal((await c.store.call("settings")).shortcut, "Control+Alt+J");
      await until(async () => await js("!document.querySelector('.shortcut-recorder').classList.contains('recording') && Array.from(document.querySelectorAll('.shortcut-controls button')).some(b=>b.textContent==='更改')"));
      await js("document.querySelector('.shortcut-recorder').click()");
      await until(async () => (await c.state()).shortcut.recording);
      await until(async () => await js("document.querySelector('.shortcut-recorder')?.classList.contains('recording')"));
      await js("document.querySelector('.shortcut-recorder').dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',bubbles:true}))");
      await until(async () => (await c.state()).shortcut.registered);
      await until(async () => await js("!document.querySelector('.shortcut-recorder').classList.contains('recording')"));
      assert.equal((await c.state()).settings.shortcut, "Control+Alt+J");
      await wait(100);
      node_fs.writeFileSync(node_path.join(output, "快捷键设置-修复版.png"), (await c.window.webContents.capturePage()).toPNG());
      await js("document.querySelector('[aria-label=关闭对话框]').click()");
      await wait(210);
    });
    await test("真实系统按键从后台唤起与再次收起", async () => {
      metrics.beforeNativeShortcut = (await c.state()).shortcut;
      const desktop = await c.bridge.call("desktop");
      if (!desktop.foreground) throw new UnavailableDesktop("当前 Windows 交互桌面不可用，注册与录入检查已单独完成");
      c.window.hide();
      await wait(100);
      const sent = await c.bridge.call("pressShortcut", { accelerator: "Control+Alt+J" });
      assert.equal(sent.accepted, sent.expected);
      await until(async () => c.window.isVisible());
      await wait(450);
      await c.bridge.call("pressShortcut", { accelerator: "Control+Alt+J" });
      await until(async () => !c.window.isVisible());
      metrics.globalShortcut = "PASS: actual SendInput hotkey opened and closed the panel";
      c.window.show();
      c.notify("show");
      await wait(350);
    });
    await test("保持修饰键连续开关、快速再次按键与长按去重", async () => {
      const searchBefore = await js("document.querySelector('[aria-label=搜索剪贴板]').value");
      if (!(await c.bridge.call("desktop")).foreground) throw new UnavailableDesktop("当前 Windows 交互桌面不可用");
      const accelerator = "Control+Alt+J";
      const key = async (action) => {
        const sent = await c.bridge.call("shortcutKeys", { accelerator, action });
        assert.equal(sent.accepted, sent.expected);
      };
      c.window.hide();
      await wait(40);
      try {
        await key("modifiersDown");
        await key("keyDown");
        await until(async () => c.window.isVisible(), 1e3);
        for (let i = 0; i < 3; i++) {
          await key("keyDown");
          await wait(35);
        }
        assert.ok(c.window.isVisible(), "按住普通键产生重复消息时不能反复开关");
        await key("keyUp");
        await wait(25);
        await key("keyDown");
        await key("keyUp");
        await until(async () => !c.window.isVisible(), 650);
        await wait(25);
        const begin = performance.now(), prior = c.testMetrics.panelShowId;
        await key("keyDown");
        await until(async () => c.window.isVisible() && c.testMetrics.panelShowId !== prior, 1e3);
        await until(async () => c.testMetrics.panelSettledId === c.testMetrics.panelShowId, 1e3);
        metrics.heldModifierReopenMs = +(performance.now() - begin).toFixed(2);
        assert.ok(Number(metrics.heldModifierReopenMs) < 1e3);
        assert.equal(await js("document.querySelector('[aria-label=搜索剪贴板]').value"), searchBefore, "连续快捷键不能向搜索框输入字符");
      } finally {
        await key("keyUp");
        await key("modifiersUp");
      }
    });
    await test("后台常驻唤起至动画完成小于一秒", async () => {
      if (!(await c.bridge.call("desktop")).foreground) throw new UnavailableDesktop("当前 Windows 交互桌面不可用");
      const samples = [], frames = [];
      for (let i = 0; i < 5; i++) {
        c.window.hide();
        await wait(i === 0 ? 1200 : 100);
        const prior = metrics.panelShowId, begin = performance.now();
        await c.bridge.call("pressShortcut", { accelerator: "Control+Alt+J" });
        await until(async () => c.window.isVisible() && metrics.panelShowId !== prior && metrics.panelSettledId === metrics.panelShowId, 1e3);
        samples.push(+(performance.now() - begin).toFixed(2));
        frames.push(Number(metrics.panelFirstFrameMs));
        assert.equal(await js("getComputedStyle(document.querySelector('.app')).transform"), "none");
      }
      samples.sort((a, b) => a - b);
      metrics.hotkeySettledSamplesMs = samples;
      metrics.hotkeySettledMedianMs = samples[2];
      metrics.hotkeySettledMaxMs = samples[4];
      metrics.hotkeyFirstFrameSamplesMs = frames;
      assert.ok(samples[4] < 1e3, `动画完成最大耗时 ${samples[4]} ms`);
    });
    await test("辅助进程响应慢时限时唤起且不误投粘贴", async () => {
      c.window.hide();
      const delayed = c.bridge.call("testDelay", { ms: 1e3 });
      await wait(20);
      const begin = performance.now(), prior = metrics.panelShowId;
      await c.showPanel();
      await until(async () => metrics.panelShowId !== prior && metrics.panelSettledId === metrics.panelShowId, 1e3);
      metrics.slowBridgePanelSettledMs = +(performance.now() - begin).toFixed(2);
      assert.ok(Number(metrics.slowBridgePanelSettledMs) < 1e3);
      const safe = await c.pasteClip(first.id);
      assert.equal(safe.ok, false);
      assert.match(safe.message, /Ctrl\+V/);
      await delayed;
      await c.bridge.call("ping");
      await electron.clipboard.writeText("文字清晰度检查 · 本地渲染");
      await capture();
      c.notify("data");
      c.notify("status");
      c.window.show();
      c.notify("show");
      await wait(350);
    });
    await test("矢量中文字体、无残留缩放与 100%–200% 渲染", async () => {
      await js("document.querySelector('[aria-label=清空搜索]')?.click()");
      c.window.setBounds({ ...c.window.getBounds(), width: 1250, height: 420 });
      await wait(250);
      c.window.webContents.debugger.attach("1.3");
      try {
        const cdp = (method, params) => c.window.webContents.debugger.sendCommand(method, params);
        await cdp("DOM.enable");
        await cdp("CSS.enable");
        const doc = await cdp("DOM.getDocument"), node = await cdp("DOM.querySelector", { nodeId: doc.root.nodeId, selector: ".section-label" });
        const fonts = await cdp("CSS.getPlatformFontsForNode", { nodeId: node.nodeId });
        metrics.headingFonts = fonts.fonts;
        assert.ok(fonts.fonts.length > 0);
        assert.ok(!fonts.fonts.some((f) => /SimSun|宋体/i.test(f.familyName)));
        assert.ok(Number(await js("parseFloat(getComputedStyle(document.querySelector('.brand-caption')).fontSize)")) >= 11);
        for (const scale of [1, 1.25, 1.5, 2]) {
          await cdp("Emulation.setDeviceMetricsOverride", { width: 1250, height: 420, deviceScaleFactor: scale, mobile: false });
          await wait(80);
          assert.equal(await js("window.devicePixelRatio"), scale);
          assert.equal(await js("getComputedStyle(document.querySelector('.app')).transform"), "none");
          const png = await cdp("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
          node_fs.writeFileSync(node_path.join(output, `字体检查-${scale * 100}%.png`), Buffer.from(png.data, "base64"));
        }
      } finally {
        await c.window.webContents.debugger.sendCommand("Emulation.clearDeviceMetricsOverride");
        c.window.webContents.debugger.detach();
      }
    });
    if (process.env.PASTE_CAPTURE_MOTION === "1") {
      c.window.setBounds({ ...c.window.getBounds(), width: 1250, height: 420 });
      await wait(100);
      const frames = node_path.join(diagnostics, "motion-frames");
      node_fs.mkdirSync(frames, { recursive: true });
      let frame = 0;
      const timing = [];
      const record = async (count) => {
        for (let i = 0; i < count; i++) {
          const t = performance.now();
          node_fs.writeFileSync(node_path.join(frames, `${String(frame++).padStart(3, "0")}.png`), (await c.window.webContents.capturePage()).toPNG());
          await wait(35);
          timing.push(Math.round(performance.now() - t));
        }
      };
      c.notify("hide");
      await wait(170);
      c.notify("show");
      await record(9);
      await js("document.querySelectorAll('.clip-card')[2].click()");
      await record(8);
      await js("document.querySelectorAll('.clip-card')[2].dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,clientX:660,clientY:210}))");
      await record(7);
      await js("document.querySelector('.app').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));document.querySelector('[aria-label=设置]').click()");
      await record(10);
      await js("Array.from(document.querySelectorAll('.settings-layout aside>button')).find(b=>b.textContent==='外观').click()");
      await record(10);
      await js("document.querySelector('[aria-label=关闭对话框]').click()");
      await record(8);
      await js("document.querySelectorAll('.board-tab')[1].click()");
      await record(8);
      await js("document.querySelector('.history-tab').click()");
      await record(10);
      timing[timing.length - 1] = 800;
      node_fs.writeFileSync(node_path.join(frames, "timing.json"), JSON.stringify(timing));
    }
    const dbInfo = await c.store.call("integrity");
    assert.equal(dbInfo.result, "ok");
    const report = { date: (/* @__PURE__ */ new Date()).toISOString(), appVersion: electron.app.getVersion(), packaged: electron.app.isPackaged, versions: process.versions, results, metrics, database: dbInfo, testData: c.root, manualPending: ["记事本、浏览器和代码编辑器的跨应用组合验收", "管理员权限目标、剪贴板长时间占用", "多物理显示器切换、真实 Windows DPI 设置与真实中文输入法矩阵", "无开发环境干净 Windows 机器的安装与登录启动验收"] };
    node_fs.writeFileSync(node_path.join(output, "测试结果.json"), JSON.stringify(report, null, 2));
    node_fs.writeFileSync(node_path.join(output, "验证报告.md"), `# 验证报告

执行时间：${(/* @__PURE__ */ new Date()).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" })}（北京时间）

${results.filter((r) => r.status === "PASS").length} 项自动集成检查通过，${results.filter((r) => r.status !== "PASS").length} 项因环境限制跳过，测试使用独立临时数据库，不写入正式历史。

| 检查 | 结果 | 耗时 ms |
|---|---|---:|
${results.map((r) => `| ${r.name} | ${r.status} | ${r.ms} |`).join("\n")}

## 性能

- 1 万条记录写入：${metrics.seed10000Ms} ms
- 中文包含搜索 P50：${metrics.searchP50Ms} ms；本轮最慢值/P95：${metrics.searchP95Ms} ms（15 次查询）
- 原生系统接口：${metrics.nativePaste}
- 数据库完整性：${dbInfo.result}

## 尚待真机验收

${report.manualPending.map((s) => "- " + s).join("\n")}

截图来自隔离的演示数据，正式应用初次启动为空。安装/便携构建状态见交付说明；本报告不将未进行的手工验收标为通过。
`);
  } finally {
    c.setPaused(true);
    await electron.clipboard.write(original).catch(() => {
    });
    c.bridge.stop();
  }
}
exports.selfTest = selfTest;
