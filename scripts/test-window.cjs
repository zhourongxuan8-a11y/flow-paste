const assert=require("node:assert/strict");
const {drag,fit,defaultBounds,reachable,edges}=require("../out/main/window-geometry");
const start={x:200,y:150,width:1000,height:700},limit={width:3000,height:1600};
const expected={
  n:{x:200,y:190,width:1000,height:660},ne:{x:200,y:190,width:1080,height:660},
  e:{x:200,y:150,width:1080,height:700},se:{x:200,y:150,width:1080,height:740},
  s:{x:200,y:150,width:1000,height:740},sw:{x:280,y:150,width:920,height:740},
  w:{x:280,y:150,width:920,height:700},nw:{x:280,y:190,width:920,height:660},
  move:{x:280,y:190,width:1000,height:700}
};
for(const edge of edges)assert.deepEqual(drag(start,edge,80,40,"workspace",limit),expected[edge],edge);
assert.deepEqual(drag(start,"nw",900,600,"workspace",limit),{x:560,y:410,width:640,height:440});
assert.deepEqual(drag(start,"se",-900,-600,"settings",limit),{x:200,y:150,width:520,height:420});
assert.deepEqual(drag(start,"se",9000,9000,"workspace",limit),{x:200,y:150,width:3000,height:1600});
const small={x:-1280,y:0,width:1280,height:720};
assert.deepEqual(defaultBounds(small,"workspace"),{x:-1268,y:12,width:1256,height:696});
assert.deepEqual(fit(start,small,"workspace"),{x:-1000,y:20,width:1000,height:700});
assert.deepEqual(reachable({...start,x:-5000,y:5000},small),{x:-2160,y:688,width:1000,height:700});
console.log("PASS window geometry: eight edges, move, minima, limits and negative monitor coordinates");

/* Exercise the real main-process mode handlers without launching Electron. */
const fs=require("node:fs"),vm=require("node:vm");
const source=fs.readFileSync(require.resolve("../out/main/index.js"),"utf8");
const extract=(a,b)=>{const left=source.indexOf(a),right=source.indexOf(b,left);assert(left>=0&&right>left);return source.slice(left,right)};
const monitor={id:1,workArea:{x:0,y:0,width:1600,height:900}};
let current={x:12,y:528,width:1576,height:360},visible=true;
const notifications=[];
const ctx=vm.createContext({
  geometry:require("../out/main/window-geometry"),
  electron:{screen:{getDisplayMatching:()=>monitor,getAllDisplays:()=>[monitor],getCursorScreenPoint:()=>({x:0,y:0}),getDisplayNearestPoint:()=>monitor}},
  window:{getBounds:()=>({...current}),setBounds:b=>{current={...b}},isVisible:()=>visible,isDestroyed:()=>false},
  settings:{panelPosition:"bottom",panelHeight:360,workspace:false},
  notify:(...args)=>notifications.push(args)
});
vm.runInContext(`
let workspace=false, settingsWindow=false, gesture, settingsReturnDisplay;
const testing=false;
let quick=false,hiding=false,transferring=false,pasting=false;
const floatingBounds={workspace:new Map(),settings:new Map()};
async function saveSettings(patch){Object.assign(settings,patch)}
`+extract("const floatingMode =", "let returnToDock")+`
const docked=()=>!floatingMode()&&!quick&&settings.panelPosition!=="bottom";
`+extract("function panelBounds(", "async function showPanel(")+extract("function showLayout(", "function restoreSidebar(")+
"async function ipc(method,...args){switch(method){"+extract('      case "windowGesture":','      case "quick":')+"}}",ctx);
const evaluate=code=>vm.runInContext(code,ctx);
async function checkModes(){
  const compact={...current};
  assert.equal(await evaluate('ipc("workspace",true)'),true);
  assert.equal(evaluate('floatingMode()'),'workspace');
  const first={...current};
  assert.equal(await evaluate('ipc("windowGesture","start",1,"se",{x:1000,y:700})'),true);
  assert.equal(await evaluate('ipc("windowGesture","end",1,"se",{x:800,y:550})'),true);
  assert.equal(current.width,first.width-200);
  assert.equal(current.height,first.height-150);
  await evaluate('ipc("windowGesture","start",2,"move",{x:300,y:100})');
  await evaluate('ipc("windowGesture","end",2,"move",{x:350,y:130})');
  const workspaceSize={...current};
  assert.equal(workspaceSize.x,first.x+50);
  assert.equal(workspaceSize.y,first.y+30);
  await evaluate('ipc("workspace",false)');
  assert.deepEqual(current,compact);
  await evaluate('ipc("workspace",true)');
  assert.deepEqual(current,workspaceSize);
  await evaluate('ipc("settingsWindow",true)');
  assert.equal(evaluate('floatingMode()'),'settings');
  assert.equal(current.width,900);
  assert.equal(current.height,700);
  await evaluate('ipc("windowGesture","start",3,"nw",{x:300,y:100})');
  await evaluate('ipc("windowGesture","end",3,"nw",{x:380,y:160})');
  const settingsSize={...current};
  await evaluate('ipc("settingsWindow",false)');
  assert.deepEqual(current,workspaceSize);
  await evaluate('ipc("settingsWindow",true)');
  assert.deepEqual(current,settingsSize);
  evaluate('finishFloating()');
  assert.equal(evaluate('floatingMode()'),"workspace");
  assert.deepEqual(notifications.at(-1),["settingsWindowClosed"]);
  assert.equal(ctx.settings.workspace,true);
  current=evaluate('panelBounds()');
  assert.deepEqual({...current},workspaceSize,"closing settings on hide must preserve workspace geometry");
  evaluate('quick=true');
  assert.equal(evaluate('floatingMode()'),null);
  current=evaluate('panelBounds()');
  assert.equal(current.width,560);
  evaluate('finishFloating();quick=false');
  current=evaluate('panelBounds()');
  assert.deepEqual({...current},workspaceSize,"quick search must not overwrite workspace bounds");
  await evaluate('ipc("settingsWindow",true)');
  evaluate('settings.panelPosition="right"');
  assert.deepEqual(current,settingsSize,"changing dock preference keeps settings floating");
  await evaluate('ipc("settingsWindow",false)');
  assert.equal(evaluate('floatingMode()'),"workspace");
  evaluate('showLayout(false)');
  assert.equal(ctx.settings.workspace,true,"edge reveal is temporary");
  evaluate('showLayout(settings.workspace)');
  await evaluate('ipc("workspace",false)');
  assert.equal(ctx.settings.workspace,false);
  assert.equal(evaluate('docked()'),true);
  assert.equal(current.x+current.width,1600);
  assert.equal(current.height,900);
  assert.equal(await evaluate('ipc("windowGesture","start",4,"move",{x:1,y:1})'),false);
  console.log("PASS main IPC: workspace and settings bounds, layout memory, quick search, hide, dock preference, stale gesture rejection");
}
checkModes().catch(error=>{console.error(error);process.exitCode=1});
