"use strict";
// Geometry in Electron device-independent screen coordinates. Transparent
// frameless panels use their own hit targets instead of native resize borders.
const edges = new Set(["move", "n", "ne", "e", "se", "s", "sw", "w", "nw"]);
const minimum = mode => mode === "settings" ? {width:520,height:420} : {width:640,height:440};
const clamp = (value,low,high) => Math.max(low,Math.min(high,value));
function fit(bounds, area, mode) {
  const min = minimum(mode);
  const width = clamp(bounds.width,Math.min(min.width,area.width),area.width);
  const height = clamp(bounds.height,Math.min(min.height,area.height),area.height);
  return {width,height,x:clamp(bounds.x,area.x,area.x+area.width-width),y:clamp(bounds.y,area.y,area.y+area.height-height)};
}
function defaultBounds(area, mode) {
  const width = Math.min(mode === "settings" ? 900 : 1500,area.width-24);
  const height = Math.min(mode === "settings" ? 700 : 966,area.height-24);
  return fit({width,height,x:area.x+Math.round((area.width-width)/2),y:area.y+Math.round((area.height-height)/2)},area,mode);
}
function drag(bounds, edge, dx, dy, mode, limit) {
  const {x,y,width,height} = bounds;
  dx=Math.round(dx);dy=Math.round(dy);
  if (edge === "move") return {x:x+dx,y:y+dy,width,height};
  const min=minimum(mode);
  const w = clamp(width+(edge.includes("e")?dx:edge.includes("w")?-dx:0),Math.min(min.width,limit.width),limit.width);
  const h = clamp(height+(edge.includes("s")?dy:edge.includes("n")?-dy:0),Math.min(min.height,limit.height),limit.height);
  return {x:edge.includes("w")?x+width-w:x,y:edge.includes("n")?y+height-h:y,width:w,height:h};
}
// Keep an accessible portion of the title strip on the matched monitor.
function reachable(bounds, area) {
  const width=Math.min(120,bounds.width,area.width);
  return {...bounds,x:clamp(bounds.x,area.x-bounds.width+width,area.x+area.width-width),
    y:clamp(bounds.y,area.y,area.y+area.height-Math.min(32,bounds.height,area.height))};
}
module.exports={edges,minimum,fit,defaultBounds,drag,reachable};
