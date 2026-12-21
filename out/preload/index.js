"use strict";
const electron = require("electron");
const call = (method, ...args) => electron.ipcRenderer.invoke("paste:call", method, ...args);
const api = {
  desktop:(op,...args)=>call("desktop",op,...args),
  checkUpdates:()=>call("checkUpdates"),
  quick:()=>call("quick"),
  choosePicture:()=>call("choosePicture"),
  librarySave:data=>call("librarySave",data),
  arrange:(board,id,before)=>call("arrange",board,id,before),
  output:(text,copy=false,used=[],caret=0,picture=false)=>call("output",text,copy,used,caret,picture),
  dragImage:id=>call("dragImage",id),
  backup: (action) => call("backup", action),
  state: () => call("state"),
  query: (q) => call("query", q),
  get: (id) => call("get", id),
  update: (id, patch) => call("update", id, patch),
  remove: (ids) => call("remove", ids),
  boardSave: (board) => call("boardSave", board),
  boardDelete: (id) => call("boardDelete", id),
  boardMove: (id, direction) => call("boardMove", id, direction),
  pin: (ids, boardId, value) => call("pin", ids, boardId, value),
  paste: (id, plain, copyOnly) => call("paste", id, plain, copyOnly),
  settings: (patch) => call("settings", patch),
  shortcutRecord: (active) => call("shortcutRecord", active),
  pause: (value) => call("pause", value),
  panelReady: (id, phase) => call("panelReady", id, phase),
  clearHistory: () => call("clearHistory"),
  hide: () => call("hide"),
  resize: (height) => call("resize", height),
  openLink: (url) => call("openLink", url),
  onChange: (fn) => {
    const listener = (_, event) => fn(event);
    electron.ipcRenderer.on("paste:change", listener);
    return () => electron.ipcRenderer.removeListener("paste:change", listener);
  },
  imageUrl: (file) => `paste-asset://local/${encodeURIComponent(file)}`
};
electron.contextBridge.exposeInMainWorld("paste", api);

window.addEventListener("DOMContentLoaded", () => {
  document.documentElement.addEventListener("mouseenter", () => {
    if (!document.hasFocus()) call("prepareTarget").catch(() => {});
  });
});
