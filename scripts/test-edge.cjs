// Exercise the real edge state machine with a fake desktop and monotonic clock.
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
let tick, now=1000, x=999, full=true, visible=false, busy=false, shows=0;
const mod={exports:{}};
vm.runInNewContext(fs.readFileSync(require.resolve("../out/main/desktop.js"),"utf8"),{
  module:mod,Date:{now:()=>now},clearTimeout,clearInterval,setInterval:fn=>{tick=fn},
  require:id=>id==="node:child_process"?{execFile:(_file,_args,_opts,done)=>done(null,full?"full":"ok")}:require(id)
});
const display={workArea:{x:0,y:0,width:1000,height:800}};
const settings={panelPosition:"edge",edgeDelay:300,autoOcr:false};
const service=mod.exports({
  electron:{screen:{getCursorScreenPoint:()=>({x,y:400}),getDisplayNearestPoint:()=>display}},
  window:{isDestroyed:()=>false,isVisible:()=>visible,getBounds:()=>({x:600,y:0,width:400,height:800}),hide:()=>visible=false},
  blocked:()=>busy,showEdge:()=>{shows++;visible=true},notify:()=>{},settings:()=>settings
});
const step=ms=>{now+=ms;tick()};
service.configure();
step(0);step(350);assert.equal(shows,0);
x=210;step(50);full=false;x=999;step(50);step(290);assert.equal(shows,0);
step(10);assert.equal(shows,1);
busy=true;x=0;step(50);step(400);assert(visible);
busy=false;step(50);step(330);assert(!visible);
settings.panelPosition="right";x=999;step(500);step(500);assert.equal(shows,1);
service.stop();
console.log("PASS edge dwell, full-screen suppression, modal interaction, hide and pin");
