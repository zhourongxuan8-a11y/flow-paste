"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const electron = require("electron");
const node_path = require("node:path");
const node_url = require("node:url");
const node_fs = require("node:fs");
const node_crypto = require("node:crypto");
const node_worker_threads = require("node:worker_threads");
const node_child_process = require("node:child_process");
const node_readline = require("node:readline");
const node_events = require("node:events");
const types = require("./chunks/types-BLuK7iaR.js");
const geometry = require("./window-geometry.js");
class Store {
  worker;
  failure;
  pending = /* @__PURE__ */ new Map();
  counter = 0;
  ready;
  constructor(root2) {
    this.worker = new node_worker_threads.Worker(node_path.join(__dirname, "database.js"), { workerData: { root: root2 } });
    this.ready = new Promise((resolve, reject) => {
      this.worker.on("message", (m) => {
        if (m.ready) {
          resolve();
          return;
        }
        const p = this.pending.get(m.id);
        if (!p) return;
        clearTimeout(p.timer);
        this.pending.delete(m.id);
        if (m.ok) p.resolve(m.result);
        else p.reject(new Error(m.error));
      });
      this.worker.on("error", (e) => {
        reject(e);
        this.fail(e);
      });
      this.worker.on("exit", (code) => {
        {
          const e = new Error("数据库工作线程退出");
          reject(e);
          this.fail(e);
        }
      });
    });
  }
  fail(e) {
    this.failure=e;
    for (const p of this.pending.values()) {
      clearTimeout(p.timer);
      p.reject(e);
    }
    this.pending.clear();
  }
  async call(method, ...args) {
    await this.ready;
    if(this.failure) throw this.failure;
    return new Promise((resolve, reject) => {
      const id = ++this.counter;
      const timer = transferring ? undefined : setTimeout(() => {
        this.pending.delete(id);
        reject(new Error("数据操作超时"));
      }, 2e4);
      this.pending.set(id, { resolve, reject, timer });
      this.worker.postMessage({ id, method, args });
    });
  }
  async close() {
    await this.call("close");
    await this.worker.terminate();
  }
}
class NativeBridge extends node_events.EventEmitter {
  constructor(executable, testMode = false) {
    super();
    this.executable = executable;
    this.testMode = testMode;
  }
  executable;
  testMode;
  process = null;
  ready = false;
  counter = 0;
  stopped = false;
  retries = 0;
  pending = /* @__PURE__ */ new Map();
  start() {
    if (this.stopped) return;
    const child = node_child_process.spawn(this.executable, [String(process.pid), ...this.testMode ? ["--test"] : []], { windowsHide: true, stdio: "pipe" });
    this.process = child;
    node_readline.createInterface({ input: child.stdout }).on("line", (line) => {
      try {
        const m = JSON.parse(line.replace(/^\uFEFF/, ""));
        if (m.kind === "ready") {
          this.ready = true;
          this.retries = 0;
          this.emit("ready");
        } else if (m.kind) this.emit(m.kind, m);
        else {
          const p = this.pending.get(m.id);
          if (!p) return;
          clearTimeout(p.timer);
          this.pending.delete(m.id);
          if (m.ok) p.resolve(m.result);
          else p.reject(new Error(m.error || "系统操作失败"));
        }
      } catch {
      }
    });
    child.stderr.resume();
    child.on("error", () => this.emit("unavailable", "Windows 辅助进程无法启动"));
    child.on("close", () => {
      this.ready = false;
      this.process = null;
      for (const p of this.pending.values()) {
        clearTimeout(p.timer);
        p.reject(new Error("辅助进程已退出"));
      }
      this.pending.clear();
      if(this.stopped) return;
      this.emit("unavailable", "Windows 辅助进程已退出，正在恢复");
      if (!this.stopped && this.retries++ < 5) setTimeout(() => this.start(), Math.min(1e3 * this.retries, 5e3));
    });
  }
  call(command, fields) {
    if (!this.ready || !this.process) return Promise.reject(new Error("系统服务尚未就绪，内容可复制后手动粘贴"));
    return new Promise((resolve, reject) => {
      const id = ++this.counter;
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error("系统操作超时，请手动 Ctrl+V"));
      }, 5e3);
      this.pending.set(id, { resolve, reject, timer });
      this.process.stdin.write(JSON.stringify({ ...fields, id, command }) + "\n");
    });
  }
  stop() {
    this.stopped = true;
    this.process?.stdin.end();
  }
}
const keyAliases = { enter: "Enter", return: "Enter", space: "Space", tab: "Tab", escape: "Escape", esc: "Escape", up: "Up", down: "Down", left: "Left", right: "Right", home: "Home", end: "End", pageup: "PageUp", pagedown: "PageDown", insert: "Insert", delete: "Delete", backspace: "Backspace", minus: "-", "-": "-", plus: "Plus" };
function normalizeShortcut(value) {
  const parts = value.split("+").map((s) => s.trim()).filter(Boolean), modifiers = /* @__PURE__ */ new Set();
  let key = "";
  for (const part of parts) {
    const p = part.toLowerCase(), modifier = { ctrl: "Control", control: "Control", alt: "Alt", shift: "Shift", win: "Super", super: "Super", meta: "Super" }[p];
    if (modifier) {
      modifiers.add(modifier);
      continue;
    }
    if (key) throw new Error("快捷键只能包含一个普通按键");
    key = /^[a-z0-9]$/i.test(part) || /^f([1-9]|1\d|2[0-4])$/i.test(part) ? part.toUpperCase() : keyAliases[p] || "";
    if (!key) throw new Error("不支持这个按键，请使用字母、数字、功能键或方向键");
  }
  if (!key || !["Control", "Alt", "Super"].some((m) => modifiers.has(m))) throw new Error("请同时按下 Ctrl、Alt 或 Win 与一个普通按键");
  return [...["Control", "Alt", "Shift", "Super"].filter((m) => modifiers.has(m)), key].join("+");
}
function shortcutFromCode(e) {
  const code = e.code;
  if (/^(Control|Alt|Shift|Meta)(Left|Right)$/.test(code)) return null;
  const key = /^Key[A-Z]$/.test(code) ? code.slice(3) : /^Digit\d$/.test(code) ? code.slice(5) : /^F\d{1,2}$/.test(code) ? code : { Space: "Space", Tab: "Tab", Enter: "Enter", NumpadEnter: "Enter", ArrowUp: "Up", ArrowDown: "Down", ArrowLeft: "Left", ArrowRight: "Right", Home: "Home", End: "End", PageUp: "PageUp", PageDown: "PageDown", Insert: "Insert", Delete: "Delete", Backspace: "Backspace", Minus: "Minus", Equal: "Plus" }[code];
  if (!key) throw new Error("没有识别到有效按键，请使用字母、数字或功能键");
  return normalizeShortcut([e.ctrlKey ? "Control" : "", e.altKey ? "Alt" : "", e.shiftKey ? "Shift" : "", e.metaKey ? "Super" : "", key].filter(Boolean).join("+"));
}
class ShortcutManager {
  constructor(initial, trigger, changed, accept, observed) {
    this.trigger = trigger;
    this.changed = changed;
    this.accept = accept;
    this.observed = observed;
    this.desired = initial;
  }
  trigger;
  changed;
  accept;
  observed;
  desired;
  active = "";
  recording = false;
  saving = false;
  error = "";
  recordingTimer;
  retryTimer;
  status() {
    return { registered: !!this.active && electron.globalShortcut.isRegistered(this.active), recording: this.recording, error: this.error };
  }
  bind(value) {
    if (this.active === value && electron.globalShortcut.isRegistered(value)) return true;
    return electron.globalShortcut.register(value, async () => {
      this.observed?.({ recording: this.recording, saving: this.saving, active: this.active, binding: value });
      if (this.recording || this.saving) return;
      if (this.accept && !await this.accept(value).catch(() => true)) return;
      if (this.recording || this.saving || this.active !== value) return;
      this.trigger();
    });
  }
  retry() {
    if (this.recording || this.saving) return;
    const before = JSON.stringify(this.status());
    try {
      const key = normalizeShortcut(this.desired);
      if (!this.bind(key)) throw new Error(`${key.replace("Control", "Ctrl")} 被其他程序占用，请更换组合键或关闭占用程序`);
      this.active = key;
      this.error = "";
    } catch (e) {
      this.error = e instanceof Error ? e.message : "快捷键注册失败";
    }
    if (before !== JSON.stringify(this.status())) this.changed();
  }
  start() {
    this.retry();
    this.retryTimer = setInterval(() => this.retry(), 5e3);
    this.retryTimer.unref();
  }
  beginRecording() {
    if (this.saving) throw new Error("快捷键正在保存，请稍候再修改");
    if (this.active) electron.globalShortcut.unregister(this.active);
    this.active = "";
    this.recording = true;
    this.error = "";
    clearTimeout(this.recordingTimer);
    this.recordingTimer = setTimeout(() => this.cancelRecording(), 3e4);
    this.recordingTimer.unref();
    this.changed();
  }
  cancelRecording() {
    if (!this.recording) return;
    clearTimeout(this.recordingTimer);
    this.recording = false;
    this.retry();
    this.changed();
  }
  async save(value, persist) {
    const key = normalizeShortcut(value), previous = this.active;
    if (this.saving) throw new Error("快捷键正在保存，请稍候");
    this.saving = true;
    try {
      if (!this.bind(key)) throw new Error("快捷键已被其他程序占用，请换一个组合键；原设置未更改");
      try {
        await persist();
      } catch (e) {
        if (key !== previous) electron.globalShortcut.unregister(key);
        throw e;
      }
      if (previous && previous !== key) electron.globalShortcut.unregister(previous);
      this.active = key;
      this.desired = key;
      this.recording = false;
      this.error = "";
      clearTimeout(this.recordingTimer);
      this.changed();
    } finally {
      this.saving = false;
      if (!this.recording && !this.active) this.retry();
    }
  }
  dispose() {
    clearInterval(this.retryTimer);
    clearTimeout(this.recordingTimer);
    if (this.active) electron.globalShortcut.unregister(this.active);
    this.active = "";
    this.recording = false;
  }
}
electron.protocol.registerSchemesAsPrivileged([{ scheme: "paste-asset", privileges: { secure: true, standard: true, supportFetchAPI: true } }]);
function nativeAppearance(theme) {
  return theme === "orbit" ? "dark" : (theme === "courier" || theme === "stone") ? "light" : theme;
}
const testing = process.argv.includes("--self-test");
const testOutput = process.env.PASTE_TEST_OUTPUT || node_path.join(process.cwd(), "outputs");
const testDiagnostics = node_path.join(testOutput, "../work");
if (testing) {
  node_fs.mkdirSync(testOutput, { recursive: true });
  node_fs.mkdirSync(testDiagnostics, { recursive: true });
}
const demo = process.argv.includes("--demo");
const explicitRoot = process.argv.find((a) => a.startsWith("--data-dir="))?.slice(11);
if (testing || demo || explicitRoot) electron.app.setPath("userData", explicitRoot || node_path.join(electron.app.getPath("temp"), `paste-local-${testing ? "test-" + Date.now() : "demo"}`));
let manualLaunchPending = false, panelReady = false;
let window, tray, store, bridge, settings = { ...types.defaults };
let paused = testing || demo, warning = "", quitting = false, capturing = Promise.resolve(), resizeTimer;
let transferring = false, pendingTarget, captureEpoch = 0;
let workspace = false, settingsWindow = false, gesture, settingsReturnDisplay;
const floatingBounds = {workspace:new Map(),settings:new Map()};
const floatingMode = () => quick ? null : settingsWindow ? "settings" : workspace ? "workspace" : null;
let returnToDock = false, quick = false, quickRegistered = false, expander, generation = 0;
let desktop, interacting=false;
const docked = () => !floatingMode() && !quick && settings.panelPosition !== "bottom";
function stopExpansion() {
  generation++;
  const child = expander;
  expander = undefined;
  if (child) child.stdin.end();
}
async function refreshExpansion() {
  stopExpansion();
  if (testing || demo || paused || !settings.expand || quitting) return;
  const token = generation;
  const entries = await store.call("triggers");
  if (!entries.length || token!==generation) return;
  const child = expander = node_child_process.spawn(node_path.join(node_path.dirname(bridgePath),"Expand.exe"),[String(process.pid)],{windowsHide:true,stdio:["pipe","pipe","ignore"]});
  const fail = () => { if (child===expander) { expander=undefined; report("缩写服务启动失败，请在设置中重新开启"); } };
  child.on("error",fail);
  child.on("exit",fail);
  child.stdin.on("error",fail);
  child.stdout.resume();
  const encode=s=>Buffer.from(s).toString("base64");
  for(const name of settings.excludedApps) child.stdin.write("!"+encode(node_path.basename(name))+"\n");
  for(const {key,text} of entries) child.stdin.write(key+":"+encode(text)+"\n");
  child.stdin.write(".\n");
}
function updateExpansion(){ void refreshExpansion().catch(()=>report("无法更新缩写")); }
let targetHandle = 0;
let targetValid = false, pasting = false, hiding = false;
let shortcuts, showing = false;
let queuedMode=false, queuedToggle = false, panelRequest = 0, panelStarted = 0;
const root = electron.app.getPath("userData");
const assetRoot = node_path.join(root, "images");
const bridgePath = electron.app.isPackaged ? node_path.join(process.resourcesPath, "PasteBridge.exe") : node_path.join(__dirname, "../../resources/PasteBridge.exe");
const iconPath = electron.app.isPackaged ? node_path.join(process.resourcesPath, "icon.png") : node_path.join(__dirname, "../../resources/icon.png");
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const notify = (kind, message) => {
  if (window && !window.isDestroyed()) window.webContents.send("paste:change", { kind, message });
};
// Keep rapid toggles warm. Once hidden, stop painting the panel while the
// clipboard and keyboard handlers continue to update the live document.
let idleTimer, panelIdle = false;
function schedulePanelIdle() {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    if (window.isDestroyed() || window.isVisible() || panelIdle) return;
    panelIdle = true;
    notify("panelIdle", true);
  }, 1500).unref();
}
function wakePanel() {
  clearTimeout(idleTimer);
  if (!panelIdle) return;
  panelIdle = false;
  notify("panelIdle", false);
}
function report(message) {
  warning = message;
  notify("status", message);
}
async function fastBridge(command, fields, budget = 80) {
  let timer;
  try {
    return await Promise.race([bridge.call(command, { ...fields, deadline: Date.now() + budget }).catch(() => void 0), new Promise((resolve) => {
      timer = setTimeout(() => resolve(void 0), budget);
    })]);
  } finally {
    clearTimeout(timer);
  }
}
function flushToggle() {
  if (queuedToggle && !hiding && !showing) {
    queuedToggle = false;
    void showPanel(queuedMode);
  }
}
const updates=require("./updates.js");
const currentVersion=electron.app.getVersion();
const updateRoot=node_path.join(root,"updates");
const rollback=node_path.join(updateRoot,"before-update.pastebackup");
const pendingVersion=node_path.join(updateRoot,"pending-version");
let checking=false,installing=false;
async function finishUpdate(){
  try{
    const {target,count}=JSON.parse(await node_fs.promises.readFile(pendingVersion,"utf8"));
    if(!target || (await store.call("stats")).count<count)return;
    if(target!==currentVersion && !updates.newer(currentVersion,target))return;
    if((await store.call("integrity")).result!=="ok")return;
    await node_fs.promises.rm(rollback,{force:true});
    await node_fs.promises.rm(pendingVersion,{force:true});
    for(const name of await node_fs.promises.readdir(updateRoot)){
      if(!/^flow-update-[a-zA-Z0-9]{6}$/.test(name))continue;
      const dir=node_path.join(updateRoot,name);
      if(!(await node_fs.promises.lstat(dir)).isDirectory())continue;
      await node_fs.promises.rm(node_path.join(dir,"Flow-Paste-Setup.exe"),{force:true});
      await node_fs.promises.rmdir(dir);
    }
  }catch{/* No pending update, or the installer is still closing. */}
}
async function updatePrompt(message,detail,action){
  const options={type:"info",title:"Flow Paste",message,detail,
    buttons:action?[action,"稍后"]:["知道了"],defaultId:0,cancelId:action?1:0};
  const parent=window.isVisible();
  transferring=true;
  try{
    const result=await (parent?electron.dialog.showMessageBox(window,options):electron.dialog.showMessageBox(options));
    return result.response===0;
  }finally{transferring=false}
}
async function checkUpdates(manual=false){
  if(testing || demo || explicitRoot || !electron.app.isPackaged || quitting)return;
  if(checking || transferring || pasting){
    if(manual)notify("status","正在处理其他操作，请稍后再试");
    return;
  }
  if(!manual && (!settings.autoUpdate || (window.isVisible() && interacting)))return;
  checking=true;
  let file,started=false,stage="检查更新失败，请检查网络或稍后重试。";
  try{
    const fetcher=(url,init)=>electron.net.fetch(url,init);
    const asset=await updates.latest(fetcher,currentVersion);
    if(quitting || transferring || pasting || (!manual && (!settings.autoUpdate || (window.isVisible() && interacting))))return;
    if(!asset){
      if(manual)await updatePrompt("已是最新版本","Flow Paste "+currentVersion);
      return;
    }
    const detail="当前版本 "+currentVersion+"  ·  下载约 "+Math.ceil(asset.size/1048576)+" MB\n更新保留本机历史、常用内容、图片和设置。下载完成后可选择重启时间。";
    if(!await updatePrompt("发现新版本 "+asset.version,detail,"下载更新"))return;
    started=true;
    stage="下载或校验未通过，已取消更新。请稍后重试。";
    await node_fs.promises.mkdir(updateRoot,{recursive:true});
    file=await updates.download(fetcher,asset,updateRoot);
    if(quitting || transferring || pasting)return;
    if(!await updatePrompt("已校验 Flow Paste "+asset.version,
      "请先保存正在编辑的内容。安装前会在本机临时备份，成功升级并检查数据后自动清理。","安装并重启"))return;
    transferring=true;
    installing=true;
    try{
      stage="无法生成本机备份，已停止安装。请检查磁盘空间。";
      await settingsWrites;
      await capturing;
      if((await store.call("integrity")).result!=="ok")throw Error("database");
      const {count}=await store.call("exportData",rollback);
      await node_fs.promises.writeFile(pendingVersion,JSON.stringify({target:asset.version,count}));
      stage="无法启动安装程序，请稍后重试。";
      // Recheck after the user prompt and backup, immediately before launch.
      const hash=node_crypto.createHash("sha256");
      for await(const chunk of node_fs.createReadStream(file))hash.update(chunk);
      if("sha256:"+hash.digest("hex")!==asset.digest)throw Error("installer changed");
      const child=node_child_process.spawn(file,[],{detached:true,stdio:"ignore",windowsHide:true});
      await node_events.once(child,"spawn");
      child.unref();
      file=null;
      quitting=true;
      electron.app.quit();
    }finally{transferring=false;installing=false}
  }catch{
    if(!quitting && !transferring && (manual || started))await updatePrompt("更新未完成",stage);
  }finally{
    if(file){
      await node_fs.promises.rm(file,{force:true}).catch(()=>{});
      await node_fs.promises.rmdir(node_path.dirname(file)).catch(()=>{});
    }
    checking=false;
  }
}
function trayMenu() {
  tray.setContextMenu(electron.Menu.buildFromTemplate([
    { label: "打开 Flow Paste", click: () => void showPanel() },
    { label: paused ? "继续记录" : "暂停记录", click: () => {
      paused = !paused; updateExpansion();
      notify("status");
      trayMenu();
    } },
    { type: "separator" },
    { label: "设置…", click: async () => {
      if (window.isVisible() && !quick) window.focus();
      else await showPanel();
      notify("settings");
    } },
    { label: "检查更新…", click: () => void checkUpdates(true) },
    { label: "退出 Flow Paste", click: () => {
      quitting = true;
      electron.app.quit();
    } }
  ]));
  tray.setToolTip(paused ? "Flow Paste · 已暂停记录" : "Flow Paste · 随时找回复制的内容");
}
async function state() {
  const shortcut = shortcuts.status();
  const [stats,boards] = await Promise.all([store.call("stats"),store.call("boards")]);
  const tagGroups = boards.filter(b=>b.scope==="tag");
  const compare = new Intl.Collator("zh-CN",{numeric:true}).compare;
  tagGroups.sort((a,b)=>compare(a.name,b.name));
  stats.tags = tagGroups.map(b=>b.name);
  return { tagGroups, workspace,
    quickRegistered, paused, bridgeReady: bridge.ready, warning: warning || shortcut.error,
    shortcut, settings, stats };
}
function panelBounds(target, current = false) {
  const display = target?.workArea ? target : current ? electron.screen.getDisplayMatching(window.getBounds()) : target?.width ? electron.screen.getDisplayMatching(electron.screen.screenToDipRect(null, target)) : electron.screen.getDisplayNearestPoint(electron.screen.getCursorScreenPoint());
  const area = display.workArea;
  if(quick){
    const width=Math.min(560,area.width),height=Math.min(386,area.height);
    return {width,height,x:area.x+Math.round((area.width-width)/2),y:area.y+Math.round((area.height-height)*0.33)};
  }
  const mode=floatingMode();
  if (mode) {
    const remembered=floatingBounds[mode].get(display.id);
    return remembered ? geometry.fit(remembered,area,mode) : geometry.defaultBounds(area,mode);
  }
  if (docked()) {
    const width = Math.min(area.width, Math.max(400, Math.min(480, Math.round(area.width * 0.28))));
    return { x: area.x + area.width - width, y: area.y, width, height: area.height };
  }
  const height = Math.max(260, Math.min(settings.panelHeight, area.height - 40));
  return { x: area.x + 12, y: area.y + area.height - height - 12, width: Math.max(600, area.width - 24), height };
}
function rememberFloating() {
  const mode=floatingMode();
  if(!mode || !window || window.isDestroyed())return;
  const bounds=window.getBounds();
  const display=electron.screen.getDisplayMatching(bounds);
  floatingBounds[mode].set(display.id,bounds);
}
function closeSettingsWindow(restore=true) {
  if(!settingsWindow)return;
  rememberFloating();
  gesture=undefined;
  settingsWindow=false;
  if(restore && window.isVisible()){
    const display=electron.screen.getAllDisplays().find(d=>d.id===settingsReturnDisplay);
    window.setBounds(panelBounds(display,true));
  }
  settingsReturnDisplay=undefined;
}
function finishFloating() {
  if(settingsWindow){
    closeSettingsWindow(false);
    notify("settingsWindowClosed");
  } else rememberFloating();
  gesture=undefined;
}
function windowGesture(op,id,edge,point) {
  const mode=floatingMode();
  if(testing)testMetrics.windowGesture={op,id,edge,point,mode};
  if(!mode || quick || !window.isVisible() || hiding || transferring || pasting)return false;
  if(!Number.isSafeInteger(id))return false;
  const validPoint=point && Number.isFinite(point.x) && Number.isFinite(point.y)
    && Math.abs(point.x)<1e6 && Math.abs(point.y)<1e6;
  if(op==="start"){
    if(!geometry.edges.has(edge)||!validPoint)return false;
    const bounds=window.getBounds();
    const displays=electron.screen.getAllDisplays().map(d=>d.workArea);
    const limit={width:Math.max(...displays.map(a=>a.x+a.width))-Math.min(...displays.map(a=>a.x)),
      height:Math.max(...displays.map(a=>a.y+a.height))-Math.min(...displays.map(a=>a.y))};
    gesture={id,mode,edge,point,bounds,limit};
    return true;
  }
  if(!gesture || gesture.id!==id || gesture.mode!==mode)return false;
  if(op==="move"||op==="end"){
    if(validPoint){
      let next=geometry.drag(gesture.bounds,gesture.edge,point.x-gesture.point.x,point.y-gesture.point.y,mode,gesture.limit);
      if(gesture.edge==="move")next=geometry.reachable(next,electron.screen.getDisplayMatching(next).workArea);
      const old=window.getBounds();
      if(Object.keys(next).some(k=>old[k]!==next[k]))window.setBounds(next);
    }
    if(op==="end"){rememberFloating();gesture=undefined}
    return true;
  }
  return false;
}
async function showPanel(search = false) {
  if (transferring) return;
  if (testing) testMetrics.lastShowAttempt = { visible: window?.isVisible(), pasting, hiding, showing, recording: shortcuts?.status().recording };
  if (!window || window.isDestroyed() || pasting || shortcuts.status().recording) return;
  if (hiding || showing) {
    queuedToggle = !queuedToggle || queuedMode!==search; queuedMode=search;
    return;
  }
  if (window.isVisible() && search===quick) {
    await hidePanel();
    return;
  }
  const start = performance.now();
  panelStarted = start;
  const id = ++panelRequest;
  showing = true;
  try {
    captureEpoch++;
    const focused = window.isVisible() && window.isFocused();
    const target = focused ? null : await captureDestination();
    if (!focused) targetValid = !!target?.valid;
    if(window.isVisible())finishFloating();
    returnToDock = search && docked() && window.isVisible();
    const modeChanged = quick !== search;
    quick = search;
    if(!quick && workspace!==settings.workspace){
      await settingsWrites;
      showLayout(settings.workspace===true);
    }
    const bounds=panelBounds(target,focused);
    const prev=window.getBounds?.();
    if(!prev || Object.keys(bounds).some(k=>bounds[k]!==prev[k])) window.setBounds(bounds);
    wakePanel();
    if (modeChanged || quick) notify("mode",quick?"quick":"full");
    notify("focus");
    if (window.isVisible()) window.focus();
    else window.show();
    notify("show", String(id));
    window.webContents.invalidate?.();
    if (testing) {
      testMetrics.panelShowId = id;
      testMetrics.panelShowMs = performance.now() - start;
    }
  } finally {
    showing = false;
    flushToggle();
  }
}
// Edge reveal can temporarily show the sidebar without changing the saved layout.
function showLayout(expanded){
  if(workspace===expanded)return;
  gesture=undefined;
  workspace=expanded;
  notify("workspace",workspace);
}
function restoreSidebar(){
  if (!returnToDock || !quick || quitting || window.isDestroyed()) return;
  quick=false;
  returnToDock=false;
  targetValid=false;
  wakePanel();
  window.setBounds(panelBounds(null,true));
  notify("mode","full");
  window.showInactive();
}
async function hidePanel(restore = true) {
  shortcuts.cancelRecording();
  if (hiding || transferring || pasting) return;
  hiding = true;
  try {
    if (window.isVisible()) notify("hide");
    if (!window.isDestroyed()) window.hide();
    if (restore && targetValid) await fastBridge("restore");
  } finally {
    hiding = false;
    restoreSidebar();
    flushToggle();
  }
}
async function readCapture(meta, force = false) {
  if (!force && paused || meta.excluded) return;
  if (settings.excludedApps.some((value) => value.toLowerCase() === meta.source.toLowerCase() || value.toLowerCase() === node_path.basename(meta.path).toLowerCase() || value.toLowerCase() === meta.path.toLowerCase())) return;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const before = await bridge.call("ping");
      if (!force && before.sequence !== meta.sequence) return;
      const items = testing && testMetrics.fixture ? testMetrics.fixture.items : await electron.clipboard.read();
      if (items.some((item) => item.types.some((t) => t.includes("application/x.paste-local")))) return;
      const payload = {};
      for (const item of items) for (const type2 of item.types) {
        if (["text/plain", "text/html", "text/rtf", "image/png", "image/jpeg"].includes(type2)) {
          const value = await item.getType(type2);
          if (value instanceof Blob) payload[type2] = Buffer.from(await value.arrayBuffer());
        }
      }
      const after = await bridge.call("ping");
      if (after.sequence !== before.sequence) return;
      const html = payload["text/html"]?.toString("utf8") || "";
      const text = payload["text/plain"]?.toString("utf8") || html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, "").replace(/<br\s*\/?>|<\/p>|<\/div>/gi, "\n").replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&").trim();
      const rtf = payload["text/rtf"]?.toString("base64") || "";
      const pixels = payload["image/png"] || payload["image/jpeg"];
      if (!pixels && !text.trim() && !html.trim()) return;
      const id = node_crypto.randomUUID(), now = Date.now();
      const type = pixels ? "image" : /^https?:\/\/\S+$/i.test(text.trim()) ? "link" : "text";
      const hash = node_crypto.createHash("sha256").update(pixels || JSON.stringify([type, text, html, rtf])).digest("hex");
      const clip = {
        id,
        type,
        title: type === "image" ? "图片" : text.trim().slice(0, 101).split(/\r?\n/, 1)[0].slice(0, 100) || "富文本",
        text,
        html,
        rtf,
        image: "",
        thumb: "",
        width: 0,
        height: 0,
        source: meta.source || "未知应用",
        sourcePath: meta.path || "",
        copiedAt: now,
        createdAt: now,
        hash,
        bytes: Object.values(payload).reduce((n, b) => n + b.length, 0),
        boardIds: []
      };
      if (clip.bytes > Math.min(settings.maxBytes, 100 * 1024 * 1024)) throw new Error("此内容超过单条 100 MB 或存储上限，未记录");
      let files;
      if (pixels) {
        // Deduplicate before decoding and writing a new full-size image and thumbnail.
        if(await store.call("touchDuplicate",{hash,copiedAt:now,source:clip.source,sourcePath:clip.sourcePath})){
          warning="";notify("data");return;
        }
        const image = electron.nativeImage.createFromBuffer(pixels);
        if (image.isEmpty()) return;
        const size = image.getSize();
        clip.width = size.width;
        clip.height = size.height;
        const png = image.toPNG();
        const ratio=Math.min(1, 640/size.width, 768/size.height);
        const thumb=ratio===1?png:image.resize({width:Math.max(1,Math.round(size.width*ratio)),height:Math.max(1,Math.round(size.height*ratio))}).toPNG();
        clip.image = `${id}.png`;
        clip.thumb = `${id}-thumb.png`;
        clip.bytes = png.length + thumb.length;
        files=[[clip.image,png],[clip.thumb,thumb]];
      }
      const written=[];
      try{
        for(const [name,bytes] of files||[]){
          const file=node_path.join(assetRoot,name);
          const handle=await node_fs.promises.open(file,"wx");
          written.push(file);
          try{await handle.writeFile(bytes)}finally{await handle.close()}
        }
        const added=await store.call("add",clip);
        if(!added.duplicate)written.length=0;
      }finally{
        // On timeout the worker may have committed. Keep any file it still references.
        if(written.length && !(await store.call("get",clip.id)))
          for(const file of written)await node_fs.promises.unlink(file).catch(()=>{});
      }
      if(clip.image)desktop?.schedule();
      warning = "";
      notify("data");
      return;
    } catch (e) {
      if (attempt < 3) await sleep(40 * (attempt + 1));
      else report(e instanceof Error ? e.message : "暂时无法读取剪贴板");
    }
  }
}
function phrasePicture(data){
  if(typeof data!=="string" || data.length>28*1024*1024)throw Error("请选择 20 MB 以内的图片");
  const image=electron.nativeImage.createFromDataURL(data);
  if(image.isEmpty())throw Error("图片无法读取，请选择 PNG 或 JPG");
  const {width,height}=image.getSize();
  if(width*height>32000000)throw Error("图片尺寸过大，请缩小后重试");
  const png=image.toPNG();
  if(png.length>32*1024*1024)throw Error("图片过大，请缩小后重试");
  const ratio=Math.min(1,640/width,768/height);
  const thumb=ratio===1?png:image.resize({width:Math.max(1,Math.round(width*ratio)),height:Math.max(1,Math.round(height*ratio))}).toPNG();
  return {png,thumb,width,height};
}
async function pasteClip(id, plain = false, copyOnly = false, custom,used=[],caret=0) {
  if (pasting) return { ok: false, message: "正在粘贴，请稍候" };
  pasting = true;
  try {
    const clip = id ? await store.call("get", id) : { type:"text", text:custom };
    if (!clip) throw new Error("记录已不存在");
    if(clip.kind==="phrase"){
      if(clip.templateError)throw Error(clip.templateError);
      clip.text=custom ?? (clip.expanded??clip.text).replace("{{光标}}","");
    }
    const combo=clip.kind==="phrase" && clip.image && !plain;
    const picture=combo ? await node_fs.promises.readFile(node_path.join(assetRoot,clip.image)) : null;
    const data = { "web application/x.paste-local": new Blob(["1"]) };
    if (clip.type === "image") {
      if (!node_fs.existsSync(node_path.join(assetRoot, clip.image))) throw new Error("图片文件已丢失");
      data["image/png"] = new Blob([await node_fs.promises.readFile(node_path.join(assetRoot, clip.image))], { type: "image/png" });
    } else {
      data["text/plain"] = new Blob([clip.text], { type: "text/plain" });
      if (!plain && clip.html) data["text/html"] = new Blob([clip.html], { type: "text/html" });
      if (!plain && clip.rtf) data["text/rtf"] = new Blob([new Uint8Array(Buffer.from(clip.rtf, "base64"))], { type: "text/rtf" });
    }
    if(picture && copyOnly){
      const safe=clip.text.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replace(/\r?\n/g,"<br>");
      data["text/html"]=new Blob([safe+'<br><img src="data:image/png;base64,'+picture.toString("base64")+'">'],{type:"text/html"});
    }
    const recordUse=()=>{
      const keys=id?[id]:used;
      if(keys.length)void store.call("used",keys).then(()=>notify(settings.frequent?"data":"usage")).catch(()=>{});
    };
    if(testing && testMetrics.fixture){
      testMetrics.fixture.writes.push(data);
      recordUse();
      return {ok:true,message:"测试粘贴"};
    }
    await electron.clipboard.write([new electron.ClipboardItem(data)]);
    if (copyOnly) {recordUse();return { ok: true, message: "已复制到剪贴板" }}
    if (pendingTarget) await pendingTarget;
    const destination=targetHandle;
    if(targetValid && !window.isFocused() && (await bridge.call("desktop")).foreground!==destination)
      throw Error("原窗口已关闭或已切换，已停止粘贴");
    if (!docked()) window.hide();
    if (!targetValid) throw new Error("内容已复制，请回到目标应用按 Ctrl+V");
    if (docked()) window.blur();
    const sequence=picture && (await bridge.call("ping")).sequence;
    await bridge.call("paste");
    if(picture){
      // A window switch cancels the picture even if the user returns during the gap.
      for(let tick=0;tick<8;tick++){
        await requireDestination(destination);
        await sleep(40);
      }
      await requireDestination(destination);
      if((await bridge.call("ping")).sequence!==sequence)throw Error("剪贴板已变化，已停止粘贴图片");
      await electron.clipboard.write([new electron.ClipboardItem({
        "web application/x.paste-local":new Blob(["1"]),
        "image/png":new Blob([picture],{type:"image/png"})
      })]);
      await requireDestination(destination);
      await bridge.call("paste");
    }
    if(!picture && caret>0 && Number.isSafeInteger(caret) && !testing)node_child_process.execFile(node_path.join(node_path.dirname(bridgePath),"Expand.exe"),["caret",String(caret)],{windowsHide:true,timeout:1600},err=>{if(err)notify("status","目标应用无法定位光标")});
    recordUse();
    return { ok: true, message: "已发送粘贴" };
  } catch (e) {
    const message = e instanceof Error ? e.message : "请手动 Ctrl+V";
    report(message);
    if (!window.isVisible() && electron.Notification.isSupported()) new electron.Notification({ title: "Flow Paste", body: message }).show();
    return { ok: false, message };
  } finally {
    if (!copyOnly && !window.isVisible()) restoreSidebar();
    if (docked() && !copyOnly) targetValid = false;
    pasting = false;
  }
}
function string(value, max = 200) {
  if (typeof value !== "string" || value.length > max) throw new Error("输入内容无效");
  return value;
}
function ids(value) {
  if (!Array.isArray(value) || value.length > 1e4) throw new Error("选择无效");
  return value.map((id) => string(id, 100));
}
const semantic=require("./semantic.js").service({
  root,electron,notify,call:(...a)=>store.call(...a),enabled:()=>settings.semantic,
  owner:()=>window,visible:()=>window?.isVisible(),save:semantic=>saveSettings({semantic})
});
function validateQuery(value) {
  if (!value || typeof value !== "object") throw new Error("查询无效");
  const q = value;
  if (q.search !== void 0) string(q.search, 1e3);
  if (q.source !== void 0) string(q.source);
  if (q.type && !["text", "link", "image"].includes(q.type)) throw new Error("类型无效");
  for (const key of ["since", "offset", "limit"]) if (q[key] !== void 0 && (!Number.isFinite(q[key]) || q[key] < 0)) throw new Error("查询范围无效");
  return { sort:["old","name"].includes(q.sort)?q.sort:"", language:["zh","en","pt","es"].includes(q.language)?q.language:"",
    semanticIds:settings.semantic && Array.isArray(q.semanticIds)?ids(q.semanticIds.slice(0,12)):[],
    tags:Array.isArray(q.tags)?q.tags.map(t=>string(t,240)):[], usage:["recent","frequent"].includes(q.usage)?q.usage:"",
    summary:true,frequent:!!settings.frequent,library:!!q.library, quick:!!q.quick, category:string(q.category||"",30), untagged:!!q.untagged, search: q.search, source: q.source, type: q.type, since: q.since, offset: q.offset, limit: q.limit };
}
let settingsWrites = Promise.resolve();
async function saveSettings(patch) {
  const result = settingsWrites.then(() => applySettings(patch));
  settingsWrites = result.catch(() => {
  });
  return result;
}
async function applySettings(patch) {
  const next = { ...settings };
  if (!patch || typeof patch !== "object") throw new Error("设置无效");
  if (["cards","compact","list"].includes(patch.browseMode)) next.browseMode=patch.browseMode;
  if (typeof patch.workspace==="boolean") next.workspace=patch.workspace;
  if (patch.shortcut !== void 0) next.shortcut = normalizeShortcut(string(patch.shortcut, 80));
  for(const k of ["autoOcr","frequent","hoverPreview","autoUpdate","semantic"])if(k in patch)next[k]=patch[k]===true;
  if([100,300,500].includes(patch.edgeDelay))next.edgeDelay=patch.edgeDelay;
  if(Array.isArray(patch.hiddenParts))next.hiddenParts=["brand","source","time","size","footer","icons"].filter(k=>patch.hiddenParts.includes(k));
  if (patch.expand !== undefined) next.expand = patch.expand === true;
  if (patch.panelPosition !== undefined) {
    if (!["bottom","right","edge"].includes(patch.panelPosition)) throw new Error("面板位置无效");
    next.panelPosition = patch.panelPosition;
  }
  if (patch.theme !== void 0) {
    if (!["system", "dark", "light", "orbit", "courier", "stone"].includes(patch.theme)) throw new Error("主题无效");
    next.theme = patch.theme;
  }
  if (patch.retentionDays !== void 0) {
    if (![0, 7, 30, 90].includes(patch.retentionDays)) throw new Error("保留期限无效");
    next.retentionDays = patch.retentionDays;
  }
  if (patch.maxBytes !== void 0) {
    if (!Number.isFinite(patch.maxBytes) || patch.maxBytes < 64 * 1024 * 1024 || patch.maxBytes > 20 * 1024 ** 3) throw new Error("空间上限应为 64 MB–20 GB");
    next.maxBytes = patch.maxBytes;
  }
  if (patch.excludedApps !== void 0) {
    if (!Array.isArray(patch.excludedApps) || patch.excludedApps.length > 100) throw new Error("最多排除 100 个应用");
    next.excludedApps = patch.excludedApps.map((s) => string(s, 500).trim()).filter(Boolean);
  }
  if (patch.launchAtLogin !== void 0) {
    if (typeof patch.launchAtLogin !== "boolean") throw new Error("启动设置无效");
    next.launchAtLogin = patch.launchAtLogin;
  }
  const persist = async () => {
    const changed = Object.fromEntries(Object.entries(next).filter(([key,value]) => value !== settings[key]));
    await store.call("saveSettings", changed);
    if (patch.launchAtLogin !== void 0) electron.app.setLoginItemSettings({ openAtLogin: next.launchAtLogin, path: process.env.PORTABLE_EXECUTABLE_FILE || process.execPath, args: ["--startup"] });
  };
  if (patch.shortcut !== void 0) await shortcuts.save(next.shortcut, persist);
  else await persist();
  settings = next;
  if ("expand" in patch || "excludedApps" in patch) updateExpansion();
  if (patch.panelPosition !== undefined && !settingsWindow && !workspace && !quick) window.setBounds(panelBounds(null, true));
  if ("edgeDelay" in patch || "panelPosition" in patch || "autoOcr" in patch)desktop?.configure();
  electron.nativeTheme.themeSource = nativeAppearance(settings.theme);
  notify(["frequent","retentionDays","maxBytes"].some(k=>k in patch)?"data":"prefs");
}
async function backup(action) {
  if (transferring) throw new Error("正在处理备份");
  if (!["import","export"].includes(action)) throw new Error("无效操作");
  transferring = true;
  try {
    const filters = [{ name:"Flow Paste 备份", extensions:["pastebackup"] }];
    const importing = action === "import";
    const dialog = electron.dialog;
    const result = importing
      ? await dialog.showOpenDialog(window, { filters, properties:["openFile"], title:"选择可信的 Flow Paste 备份" })
      : await dialog.showSaveDialog(window, { filters, defaultPath:"Flow-Paste-" + new Date().toISOString().slice(0,10) + ".pastebackup", title:"导出未加密备份，请妥善保存" });
    if (result.canceled) return null;
    const file = importing ? result.filePaths[0] : result.filePath;
    if (!/\.pastebackup$/i.test(file)) throw new Error("请选择 .pastebackup 文件");
    if (importing) {
      const answer = await dialog.showMessageBox(window, {
        type:"question", buttons:["合并导入","取消"], defaultId:1, cancelId:1,
        message:"将可信备份合并到本机？",
        detail:"重复内容保留本机标题，同名标签合并，旧分组转为标签。普通历史按本机保留期限导入。"
      });
      if (answer.response !== 0) return null;
    }
    const stats = await store.call(importing ? "importLibrary" : "exportData", file);
    if (importing) {updateExpansion();desktop?.schedule();notify("semanticChanged");notify("data");}
    return stats;
  } finally { transferring = false; }
}
// Keep the HWND for the whole operation. The bridge normally restores its last
// captured window on paste, which would steal focus back after a user switch.
async function captureDestination(){
  const epoch=captureEpoch;
  const [before, target, after]=await Promise.all([fastBridge("desktop"),fastBridge("capture"),fastBridge("desktop")]);
  if(epoch!==captureEpoch)return null;
  const hwnd=before?.foreground;
  const own=electron.BrowserWindow.getAllWindows().some(w=>!w.isDestroyed() && w.getNativeWindowHandle().readUInt32LE(0)===hwnd);
  targetHandle=hwnd && !own && hwnd===after?.foreground && target?.valid ? hwnd : 0;
  return targetHandle ? target : null;
}
async function requireDestination(hwnd){
  const current=await bridge.call("desktop");
  if(!hwnd || current.foreground!==hwnd || targetHandle!==hwnd)
    throw Error("原窗口已关闭或已切换，已停止粘贴图片");
}
// Capture on entry while the destination still owns keyboard focus.
function prepareTarget() {
  if (!docked() || transferring || pasting || window.isFocused() || !window.isVisible()) return;
  const epoch = ++captureEpoch;
  targetValid = false;
  pendingTarget = captureDestination().then(target => {
    if (epoch === captureEpoch) targetValid = !!target?.valid;
  }).finally(() => { if (epoch === captureEpoch) pendingTarget = undefined; });
}
function setupIPC() {
  electron.ipcMain.handle("paste:call", async (event, method, ...args) => {
    if(installing)throw Error("正在备份并安装更新");
    const card=desktop?.cardFor(event.sender);
    if(card&&event.senderFrame===event.sender.mainFrame&&method==="desktop"){
      const [op,value]=args;
      if(op==="copy")return pasteClip(card.id,false,true);
      if(op==="edit"){if(!window.isVisible()||quick)await showPanel();window.focus();notify("edit",card.id);return}
      return desktop.cardAction(card,op,value);
    }
    if (window.isDestroyed() || event.sender !== window.webContents || event.senderFrame !== window.webContents.mainFrame) throw new Error("请求来源无效");
    switch (method) {
      case "desktop":{
        const [op,key,value]=args;
        if(op==="interacting"){interacting=!!key;return}
        if(op==="undo"){const count=await store.call("undo");updateExpansion();desktop.schedule();notify("data");return count}
        const id=string(key,100);
        if(op==="float")return desktop.float(id);
        if(op==="ocr")return desktop.ocr(id,value);
        if(op==="note"){const note=string(value,4000);await store.call("note",id,note);notify("memo",{id,note});return}
        if(op==="star"){const star=await store.call("star",id);notify("data");return star}
        throw Error("未知操作");
      }
      case "semantic":{
        if(args[0]==="search")return semantic.search(validateQuery(args[1]));
        if(args[0]==="stop")return semantic.cancel();
        if(args[0]==="import"){
          if(transferring)throw Error("请稍后再试");
          transferring=true;
          try{return await semantic.manage("import")}finally{transferring=false}
        }
        return semantic.manage(args[0]);
      }
      case "checkUpdates": return checkUpdates(true);
      case "workspaceCounts": return store.call("workspaceCounts",args[0]===true);
      case "windowGesture": return windowGesture(...args);
      case "settingsWindow": {
        if(typeof args[0]!=="boolean")return settingsWindow;
        if(!args[0]){closeSettingsWindow();return false}
        if(!window.isVisible() || quick || hiding || pasting || transferring)return settingsWindow;
        if(!settingsWindow){
          rememberFloating();
          settingsReturnDisplay=electron.screen.getDisplayMatching(window.getBounds()).id;
          gesture=undefined;
          settingsWindow=true;
          window.setBounds(panelBounds(null,true));
        }
        return settingsWindow;
      }
      case "workspace": {
        if(typeof args[0]!=="boolean" || !window.isVisible() || quick || settingsWindow || pasting || hiding || transferring) return workspace;
        if(workspace!==args[0]){
          const previous=workspace;
          rememberFloating();
          gesture=undefined;
          workspace=args[0];
          try { window.setBounds(panelBounds(null,true)); }
          catch (e) { workspace=previous; throw e; }
          notify("workspace",workspace);
          await saveSettings({workspace});
        }
        return workspace;
      }
      case "quick": return showPanel(true);
      case "output": {
        const used=ids(args[2]||[]);
        const phrase=args[4] && used.length===1 ? used[0] : null;
        return pasteClip(phrase,!phrase,!!args[1],string(args[0],10*1024*1024),used,args[3]);
      }
      case "choosePicture": {
        if(transferring)throw Error("请稍后再试");
        transferring=true;
        try{
          const result=await electron.dialog.showOpenDialog(window,{title:"添加图片",properties:["openFile"],filters:[{name:"图片",extensions:["png","jpg","jpeg"]}]});
          if(result.canceled)return;
          const file=result.filePaths[0];
          if((await node_fs.promises.stat(file)).size>20*1024*1024)throw Error("请选择 20 MB 以内的图片");
          const data=await node_fs.promises.readFile(file);
          const url="data:image/"+(/\.png$/i.test(file)?"png":"jpeg")+";base64,"+data.toString("base64");
          phrasePicture(url);
          return url;
        }finally{transferring=false}
      }
      case "librarySave": {
        if(!["clip","phrase","profile"].includes(args[0]?.kind))throw Error("无效的卡片类型");
        delete args[0].boardId;
        delete args[0].folder;
        if(args[0].picture)args[0].picture=phrasePicture(args[0].picture);
        const key=await store.call("librarySave",args[0]);
        updateExpansion();desktop.syncCards();notify("semanticChanged");notify("data");return key;
      }
      case "dragImage": {
        const clip=await store.call("get",string(args[0],100));
        if(clip?.type!=="image" || !/^[a-f0-9-]+\.png$/.test(clip.image))throw Error("找不到图片");
        event.sender.startDrag({file:node_path.join(assetRoot,clip.image),icon:electron.nativeImage.createFromPath(node_path.join(assetRoot,clip.thumb)).resize({width:72})});
        return;
      }
      case "prepareTarget": return prepareTarget();
      case "backup": return backup(args[0]);
      case "state":
        return state();
      case "tagCounts":
        return store.call("tagCounts",validateQuery(args[0]));
      case "keep":
        await store.call("keep",ids(args[0]),args[1]===true);
        break;
      case "query":
        return store.call("query", validateQuery(args[0]));
      case "get":
        return store.call("get", string(args[0], 100));
      case "update": {
        const p = args[1];
        if (!p || typeof p !== "object") throw new Error("编辑内容无效");
        await store.call("update", string(args[0], 100), { ...p.tags !== undefined ? {tags:p.tags} : {}, ...p.title !== void 0 ? { title: string(p.title, 160) } : {}, ...p.text !== void 0 ? { text: string(p.text, 10 * 1024 * 1024) } : {} });
        break;
      }
      case "remove":
        await store.call("remove", ids(args[0]));updateExpansion();
        break;
      case "boardSave": {
        const b = args[0];
        if (b?.scope!=="tag") throw new Error("标签无效");
        const name = string(b.name, 240).trim(), color = string(b.color, 7);
        if (!name || !/^#[\da-f]{6}$/i.test(color)) throw new Error("请输入名称并选择颜色");
        await store.call("boardSave", { scope:b.scope, from:b.from ? string(b.from,240) : undefined, deleting:!!b.deleting, id: b.id ? string(b.id, 100) : void 0, name, color });
        break;
      }
      case "paste":
        return pasteClip(string(args[0], 100), !!args[1], !!args[2]);
      case "settings":
        await saveSettings(args[0]);
        return;
      case "shortcutRecord": {
        if (typeof args[0] !== "boolean") throw new Error("录入状态无效");
        if (args[0]) {
          if (!testing && !window.isFocused()) throw new Error("请先打开并聚焦设置窗口");
          shortcuts.beginRecording();
        } else shortcuts.cancelRecording();
        return;
      }
      case "panelReady": {
        if (!Number.isSafeInteger(args[0]) || !["frame", "settled"].includes(args[1])) throw new Error("绘制状态无效");
        if (testing && args[0] === panelRequest && window.isVisible()) {
          const elapsed = performance.now() - panelStarted;
          if (args[1] === "frame") {testMetrics.panelFirstFrameMs = elapsed;testMetrics.panelFrameId=args[0]}
          else {
            testMetrics.panelSettledMs = elapsed;
            testMetrics.panelSettledId = args[0];
          }
        }
        return;
      }
      case "pause":
        if (typeof args[0] !== "boolean") throw new Error("状态无效");
        paused = args[0]; updateExpansion();
        trayMenu();
        notify("status");
        return;
      case "clearHistory":
        await store.call("clearHistory");
        break;
      case "hide":
        return hidePanel();
      case "resize": {
        if (floatingMode() || quick || docked()) return;
        const height = Number(args[0]);
        if (!Number.isFinite(height)) throw new Error("高度无效");
        settings.panelHeight = Math.max(260, Math.min(height, 800));
        const b = window.getBounds();
        const area = electron.screen.getDisplayMatching(b).workArea;
        const h = Math.min(settings.panelHeight, area.height - 40);
        window.setBounds({ ...b, height: Math.round(h), y: area.y + area.height - Math.round(h) - 12 });
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          void store.call("saveSettings", { panelHeight: settings.panelHeight }).catch(() => {
          });
        }, 400);
        return;
      }
      case "openLink": {
        const url = new URL(string(args[0], 4e3));
        if (!["https:", "http:"].includes(url.protocol)) throw new Error("链接协议无效");
        await electron.shell.openExternal(url.toString());
        return;
      }
      default:
        throw new Error("不支持的操作");
    }
    if(["remove","update","clearHistory"].includes(method))desktop.syncCards();
    notify("semanticChanged");
    notify("data");
  });
}
const testMetrics = {};
async function run() {
  electron.app.setAppUserModelId("local.paste.desktop");
  node_fs.mkdirSync(assetRoot, { recursive: true });
  store = new Store(root);
  await store.ready;
  settings = await store.call("settings");
  workspace = settings.workspace===true;
  // Keep the original app ID so upgrades replace the old login entry.
  if (!testing && !demo && electron.app.isPackaged && settings.launchAtLogin) {
    const path = process.env.PORTABLE_EXECUTABLE_FILE || process.execPath;
    const login = electron.app.getLoginItemSettings({ path, args: ["--startup"] });
    if (!login.openAtLogin && login.launchItems?.some(item => item.name === "local.paste.desktop" && item.enabled && node_path.basename(item.path.replaceAll('"', '')).toLowerCase() === "paste local.exe"))
      electron.app.setLoginItemSettings({ openAtLogin: true, path, args: ["--startup"] });
  }
  shortcuts = new ShortcutManager(settings.shortcut, () => {
    if (testing) testMetrics.shortcutTriggers = Number(testMetrics.shortcutTriggers || 0) + 1;
    void showPanel().catch(() => report("面板暂时无法打开，请点击托盘重试"));
  }, () => notify("status"), async (value) => {
    if (testing) testMetrics.shortcutCallbacks = Number(testMetrics.shortcutCallbacks || 0) + 1;
    const accepted = await fastBridge("acceptShortcut", { accelerator: value }, 32);
    if (testing) testMetrics.lastShortcutAccepted = accepted === void 0 ? "timeout" : accepted;
    return accepted !== false;
  }, (detail) => {
    if (testing) {
      testMetrics.rawShortcutCallbacks = Number(testMetrics.rawShortcutCallbacks || 0) + 1;
      testMetrics.rawShortcutState = detail;
    }
  });
  electron.nativeTheme.themeSource = nativeAppearance(settings.theme);
  electron.protocol.handle("paste-asset", (request) => {
    try {
      const url = new URL(request.url), file = decodeURIComponent(url.pathname.slice(1));
      if (url.hostname !== "local" || !/^[a-f0-9-]+(?:-thumb)?\.png$/.test(file)) return new Response("Not found", { status: 404 });
      return electron.net.fetch(node_url.pathToFileURL(node_path.join(assetRoot, file)).toString());
    } catch {
      return new Response("Not found", { status: 404 });
    }
  });
  bridge = new NativeBridge(bridgePath, testing);
  bridge.on("ready", () => {
    warning = "";
    notify("status");
  });
  bridge.on("unavailable", (message) => report(message));
  bridge.on("clipboard", (meta) => {
    if(installing)return;
    capturing = capturing.then(() => readCapture(meta)).catch(() => report("采集暂不可用，请暂停后重试"));
  });
  bridge.start();
  window = new electron.BrowserWindow({
    ...panelBounds(),
    frame: false,
    transparent: true,
    // Load the renderer and IPC eagerly, defer the first surface until shown.
    paintWhenInitiallyHidden: false,
    show: false,
    resizable: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    hasShadow: false,
    backgroundColor: "#00000000",
    icon: iconPath,
    webPreferences: { preload: node_path.join(__dirname, "../preload/index.js"), contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false, backgroundThrottling: false }
  });
  window.on("hide", finishFloating);
  window.on("hide", schedulePanelIdle);
  window.on("hide", semantic.cancel);
  window.on("show", wakePanel);
  window.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  window.webContents.on("will-navigate", (e) => e.preventDefault());
  window.webContents.session.setPermissionRequestHandler((_wc, _permission, callback) => callback(false));
  window.on("close", (e) => {
    if (!quitting) {
      e.preventDefault();
      window.hide();
    }
  });
  // WM_MOUSEACTIVATE arrives before a click activates the sidebar.
  window.hookWindowMessage?.(0x21, () => {
    if (!pendingTarget && !targetValid) prepareTarget();
  });
  window.on("blur", () => {
    if (transferring) return;
    if (docked() && !pasting) { captureEpoch++; pendingTarget = undefined; targetValid = false; }
    if (!testing) shortcuts.cancelRecording();
    if (!testing && !pasting && !hiding && !docked()) {window.hide();restoreSidebar()}
  });
  window.webContents.on("render-process-gone", () => shortcuts.cancelRecording());
  desktop=require("./desktop.js")({electron,store,window,assetRoot,helper:node_path.join(node_path.dirname(bridgePath),"Expand.exe"),
    settings:()=>settings,blocked:()=>interacting&&window.isVisible()||transferring||showing||hiding||pasting||shortcuts.status().recording||(quick||floatingMode())&&window.isVisible(),
    showEdge:display=>{
      wakePanel();
      showLayout(false);
      if(quick){quick=false;notify("mode","full")}
      targetValid=false;
      window.setBounds(panelBounds(display));
      window.showInactive();prepareTarget();notify("slide");
    },notify,testing:testing||demo});
  setupIPC();
  const icon = electron.nativeImage.createFromPath(iconPath);
  tray = new electron.Tray(icon.resize({ width: 24, height: 24 }));
  trayMenu();
  tray.on("click", () => void showPanel());
  if (!testing && !demo) {
    shortcuts.start();
    quickRegistered = electron.globalShortcut.register("Control+Alt+Space",()=>void showPanel(true).catch(()=>report("无法打开快捷搜索")));
    updateExpansion();
  }
  electron.nativeTheme.on("updated", () => notify("theme"));
  for (const event of ["display-metrics-changed","display-removed"]) electron.screen.on(event, () => {
    if (window.isVisible()) {
      gesture=undefined;
      rememberFloating();
      window.setBounds(panelBounds(null, true));
    }
  });
  if (process.env.ELECTRON_RENDERER_URL && !electron.app.isPackaged) await window.loadURL(process.env.ELECTRON_RENDERER_URL);
  else {
    await window.loadFile(node_path.join(__dirname, "../renderer/index.html"));
  }
  setInterval(() => {
    void store.call("cleanup").then(removed => {if(removed)notify("data")}).catch(() => report("历史清理失败，请检查存储空间"));
  }, 36e5).unref();
  panelReady = true;
  schedulePanelIdle();
  desktop.configure();
  if(!testing && !demo && !explicitRoot && electron.app.isPackaged){
    void finishUpdate();
    setTimeout(()=>void checkUpdates(),30000).unref();
    setInterval(()=>void checkUpdates(),24*60*60*1000).unref();
  }
  if (testing) await runSelfTest();
  else if (demo || manualLaunchPending || !process.argv.includes("--startup")) await showPanel();
}
async function runSelfTest() {
  const { selfTest } = await Promise.resolve().then(() => require("./chunks/selftest-BcnHpp9S.js"));
  try {
    await selfTest({ installModel:semantic.install, store, bridge, window, state, readCapture, pasteClip, showPanel, root, testMetrics, notify, setPaused: (value) => {
      paused = value;
    }, setSettings: (patch) => saveSettings(patch) });
    quitting = true;
    electron.app.exit(0);
  } catch (e) {
    node_fs.writeFileSync(node_path.join(testDiagnostics, "test-failure.txt"), String(e instanceof Error ? e.stack : e));
    quitting = true;
    electron.app.exit(1);
  }
}
if (!electron.app.requestSingleInstanceLock()) electron.app.quit();
else {
  electron.app.on("second-instance", (_event, args) => {
    if (args.includes("--startup")) return;
    if (!panelReady) { manualLaunchPending = true; return; }
    if (window.isVisible()) window.focus();
    else if (!showing) void showPanel();
  });
  electron.app.whenReady().then(run).catch((e) => {
    node_fs.mkdirSync(root, { recursive: true });
    node_fs.writeFileSync(node_path.join(root, "startup-failure.txt"), String(e.stack || e));
    if (testing) node_fs.writeFileSync(node_path.join(testDiagnostics, "startup-failure.txt"), String(e.stack || e));
    else electron.dialog.showErrorBox("Flow Paste 无法启动", "请查看应用数据目录中的 startup-failure.txt。" + String(e.message || e));
    electron.app.exit(1);
  });
}
electron.app.on("before-quit", () => {
  quitting = true;
  semantic.stop();
  stopExpansion();
  desktop?.stop();
  bridge?.stop();
  shortcuts?.dispose();
  electron.globalShortcut.unregisterAll();
});
electron.app.on("window-all-closed", () => {
});
exports.ShortcutManager = ShortcutManager;
exports.Store = Store;
exports.normalizeShortcut = normalizeShortcut;
exports.shortcutFromCode = shortcutFromCode;
