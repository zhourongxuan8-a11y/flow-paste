import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const js = readFileSync(new URL("../out/renderer/motion.js", import.meta.url));
const { tokens, trajectory, sample, shift, reset, usePresence } = await import(
  "data:text/javascript;base64," + js.toString("base64")
);
for (const x of [7, -7, 22, 56, -56]) {
  const points = trajectory(x);
  assert.equal(points.at(-1), 0);
  assert.ok(points.length <= 50);
  assert.ok(Math.max(...points.map(Math.abs)) <= Math.abs(x) + 0.01);
  for (const hz of [60, 120, 144, 165]) {
    const [pos, speed] = sample(x, 0, 3 / hz);
    const [reversed, v] = sample(pos - 15, speed, 0);
    assert.ok(Math.abs(reversed + 15 - pos) < 1e-6 && Math.abs(v - speed) < 1e-6);
  }
}
globalThis.document = { hidden: false };
const el = {
  animate(frames, opts) {
    return {
      frames,
      opts,
      currentTime: 42,
      cancel() {
        this.cancelled = true;
      },
    };
  },
};
const first = shift(el, 20, true),
  second = shift(el, -8, true);
assert.ok(first.cancelled);
const expected = sample(20, 0, 0.042)[0] - 8;
assert.ok(Math.abs(parseFloat(second.frames[0].translate.split(" ")[1]) - expected) < 0.01);
reset();
assert.ok(second.cancelled);
assert.ok(tokens.exit < tokens.enter);
console.log("PASS spring settling, interruption, velocity continuity and cancellation");
const {bookmark,readingPosition,layout}=await import("data:text/javascript;base64,"+js.toString("base64"));
const records=Array.from({length:420},(_,i)=>({id:"r"+i}));
const ids=(n)=>Array.from({length:n},(_,i)=>({id:"new"+i}));
let count=0;
for(const [step,rows] of [[288,1],[182,1],[80,1],[42,1],[275,3],[260,6]]){
  for(const column of [0,1,5,30,54]){
    const first=column*rows;
    const at=step*column+step*.375;
    const mark=bookmark(records,at,step,rows,first+1);
    const check=(items,index,reason)=>{
      assert(Math.abs(readingPosition(mark,items,step,rows)-(Math.floor(index/rows)+.375)*step)<.001,reason);
      count++;
    };
    check(records.map(r=>({...r,title:"changed"})),first,"editing");
    check([...ids(41),...records],first+41,"batch insert");
    check(records.filter((_,i)=>i!==first),first,"delete anchor");
    check(records.filter((_,i)=>i<first||i>=first+12),first,"delete several visible items");
    check([records[first],...records.filter((_,i)=>i!==first)],first,"pin first visible without moving its neighbors");
    if(first>=20)check(records.slice(20),first-20,"remove 20 earlier records");
    assert.equal(readingPosition(mark,[],step,rows),0);
    assert.equal(readingPosition(bookmark(records,0,step,rows,0),[...ids(5),...records],step,rows),0);
    assert.equal(mark.selected,records[first+1].id);
  }
}
const mark=bookmark(records,22.5*288,288,1,22);
assert.equal(readingPosition(mark,records,42,1),22.5*42);
assert.equal(readingPosition(mark,records,250,4),5.5*250);
const stable={dataset:{index:"21",clipId:"r20"},animate(){throw Error("stationary item moved")}};
layout({querySelectorAll:()=>[stable]},records,[...ids(1),...records],false,288,true,288);
console.log("PASS",count,"reading-position checks plus top, empty, view changes and animation compensation");

// A pending dismissal must never remove a reopened overlay. Drive transition
// completion explicitly so this test also covers long and cancelled exits.
let stored = "settings", cleanup;
const layer = { current: null };
const hooks = {
  useState: () => [stored, value => { stored = value }],
  useRef: () => layer,
  useLayoutEffect: effect => { cleanup?.(); cleanup = effect() },
};
const exit = () => {
  const transition = Promise.withResolvers();
  layer.current = { getAnimations: () => [{ transitionProperty:"opacity", finished:transition.promise }] };
  usePresence(hooks, null);
  return transition;
};
const closing = exit();
assert.equal(stored, "settings");
usePresence(hooks, "preview");
closing.resolve();
await new Promise(resolve => setImmediate(resolve));
assert.equal(stored, "preview");
exit().reject(new Error("cancelled"));
await new Promise(resolve => setImmediate(resolve));
assert.equal(stored, null);
usePresence(hooks, "settings");
layer.current = null;
usePresence(hooks, null);
assert.equal(stored, null);
console.log("PASS overlay interruption, cancelled transition and absent layer");
