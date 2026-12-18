"use strict";
const { spawn, execFile } = require("node:child_process");
const path = require("node:path"),
  fs = require("node:fs"),
  readline = require("node:readline");
const { randomUUID } = require("node:crypto");

module.exports = ({
  electron,
  store,
  window,
  assetRoot,
  helper,
  settings,
  blocked,
  showEdge,
  notify,
  testing,
}) => {
  let child,
    job,
    serial = Promise.resolve(),
    idle,
    poll,
    sweep,
    held = false,
    inside = false,
    edgeStart = 0,
    leaveStart = 0,
    checking = false,
    stopped = false;
  const cards = new Map();
  function end() {
    clearTimeout(idle);
    if (child) {
      child.stdin.end();
      child = undefined;
    }
  }
  function read(file) {
    const task = serial.then(
      () =>
        new Promise((resolve, reject) => {
          if (stopped) return reject(Error("应用正在关闭"));
          clearTimeout(idle);
          if (!child) {
            const proc = (child = spawn(helper, ["ocr"], {
              windowsHide: true,
              stdio: ["pipe", "pipe", "ignore"],
            }));
            const fail = () => {
              if (child === proc) {
                child = undefined;
                job?.(null);
              }
            };
            proc.on("error", fail);
            proc.stdin.on("error", fail);
            proc.on("exit", fail);
            readline.createInterface({ input: proc.stdout }).on("line", (line) => {
              if (proc === child) job?.(line);
            });
          }
          const timer = setTimeout(() => {
            child?.kill();
            job?.(null);
          }, 30000);
          job = (line) => {
            job = null;
            clearTimeout(timer);
            idle = setTimeout(end, 3000);
            if (line?.startsWith("ok:")) resolve(Buffer.from(line.slice(3), "base64").toString("utf8"));
            else
              reject(
                Error(
                  line === "missing"
                    ? "请先安装 Windows 语言包中的文字识别功能"
                    : "识别失败，请检查图片和 Windows OCR 语言包",
                ),
              );
          };
          child.stdin.write(Buffer.from(file).toString("base64") + "\n");
        }),
    );
    serial = task.catch(() => {});
    return task;
  }
  async function ocr(id, rect) {
    const clip = await store.call("get", id);
    if (!clip || clip.type !== "image" || !/^[a-f0-9-]+\.png$/.test(clip.image)) throw Error("图片不存在");
    const file = path.join(assetRoot, clip.image);
    if (!rect) {
      const cached = await store.call("ocrText", id);
      if (cached) return cached;
      const text = await read(file);
      await store.call("ocrSave", id, text);
      return text;
    }
    const { x, y, width, height } = rect;
    if (
      ![x, y, width, height].every((n) => Number.isFinite(n) && n >= 0 && n <= 1) ||
      width <= 0 ||
      height <= 0 ||
      x + width > 1.001 ||
      y + height > 1.001
    )
      throw Error("请选择有效区域");
    const src = electron.nativeImage.createFromPath(file),
      s = src.getSize();
    const crop = src.crop({
      x: Math.floor(x * s.width),
      y: Math.floor(y * s.height),
      width: Math.max(1, Math.floor(width * s.width)),
      height: Math.max(1, Math.floor(height * s.height)),
    });
    const tmp = path.join(assetRoot, randomUUID() + "-crop.png");
    try {
      await fs.promises.writeFile(tmp, crop.toPNG(), { flag: "wx" });
      return await read(tmp);
    } finally {
      await fs.promises.unlink(tmp).catch(() => {});
    }
  }
  let running = false,
    errors = 0;
  const skipped = new Set();
  function schedule(delay = 700) {
    clearTimeout(sweep);
    if (stopped || testing || !settings().autoOcr || running) return;
    sweep = setTimeout(async () => {
      running = true;
      let next;
      try {
        const item = await store.call("ocrNext", [...skipped]);
        if (item) {
          try {
            const text = await read(path.join(assetRoot, item.image));
            await store.call("ocrSave", item.id, text);
            errors = 0;
            next = 350;
          } catch {
            skipped.add(item.id);
            if (++errors < 3) next = 1500;
            else notify("status", "自动识别暂停，请检查 Windows OCR 语言包");
          }
        }
      } catch {
      } finally {
        running = false;
        if (next) schedule(next);
      }
    }, delay);
  }
  let leaving=false;
  function setLeaving(value){
    if(leaving===value)return;
    leaving=value;notify("edgeLeave",value);
  }
  function edge() {
    if (stopped || window.isDestroyed() || settings().panelPosition !== "edge") return;
    const pos = electron.screen.getCursorScreenPoint(),
      display = electron.screen.getDisplayNearestPoint(pos);
    const { x, y, width, height } = display.workArea,
      now = Date.now();
    const atEdge = pos.x >= x + width - 2 && pos.x < x + width && pos.y >= y && pos.y < y + height;
    if (!atEdge) {
      edgeStart = 0;
      held = false;
    }
    if (blocked()) {
      setLeaving(false);
      leaveStart = 0;
      return;
    }
    if (window.isVisible()) {
      edgeStart = 0;
      const a = window.getBounds();
      if (pos.x >= a.x && pos.x < a.x + a.width && pos.y >= a.y && pos.y < a.y + a.height) {
        setLeaving(false);
        inside = true;
        leaveStart = 0;
      } else if (inside) {
        if (!leaveStart) leaveStart = now;
        if(now-leaveStart>=220)setLeaving(true);
        if (now - leaveStart > 320) {
          inside = false;
          held = true;
          leaveStart = 0;
          notify("hide");
          window.hide();setLeaving(false);
        }
      }
    } else if (atEdge && !held && !checking) {
      if (!edgeStart) edgeStart = now;
      if (now - edgeStart < settings().edgeDelay) return;
      checking = true;
      held = true;
      execFile(helper, ["full"], { windowsHide: true, timeout: 1800 }, (err, out) => {
        checking = false;
        if (
          err ||
          stopped ||
          !held ||
          blocked() ||
          window.isVisible() ||
          settings().panelPosition !== "edge" ||
          out.trim() === "full"
        )
          return;
        const p = electron.screen.getCursorScreenPoint();
        if (p.x < x + width - 2 || p.x >= x + width || p.y < y || p.y >= y + height) return;
        inside = true;
        leaveStart = 0;
        showEdge(display);
      });
    }
  }
  function configure() {
    setLeaving(false);
    clearInterval(poll);
    skipped.clear();
    errors = 0;
    inside = false;
    held = false;
    leaveStart = edgeStart = 0;
    if (settings().panelPosition === "edge" && !testing) poll = setInterval(edge, 50);
    schedule();
  }
  async function float(id) {
    if (cards.has(id)) {
      const w = cards.get(id).win;
      if (w.isMinimized()) w.restore();
      w.focus();
      return;
    }
    if (cards.size >= 12) throw Error("最多同时悬浮 12 张卡片");
    const data = await store.call("get", id);
    if (!data) throw Error("记录不存在");
    if (cards.has(id) || cards.size >= 12 || stopped) return;
    const win = new electron.BrowserWindow({
      width: 345,
      height: 260,
      minWidth: 208,
      minHeight: 44,
      show: false,
      frame: false,
      alwaysOnTop: true,
      skipTaskbar: true,
      backgroundColor: "#f7f3eb",
      webPreferences: {
        preload: path.join(__dirname, "../preload/index.js"),
        sandbox: true,
        contextIsolation: true,
        nodeIntegration: false,
      },
    });
    const area = electron.screen.getDisplayNearestPoint(electron.screen.getCursorScreenPoint()).workArea;
    const offset = 22 * (cards.size % 8);
    win.setPosition(area.x + 44 + offset, area.y + 48 + offset);
    cards.set(id, { win, id });
    win.on("closed", () => cards.delete(id));
    win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
    win.webContents.on("will-navigate", (e) => e.preventDefault());
    try {
      await win.loadFile(path.join(__dirname, "../renderer/float.html"));
      win.showInactive();
    } catch (e) {
      win.destroy();
      throw e;
    }
  }
  function cardFor(sender) {
    return [...cards.values()].find((c) => !c.win.isDestroyed() && c.win.webContents === sender);
  }
  function cardAction(c, action, value) {
    const w = c.win;
    switch (action) {
      case "load":
        return store.call("get", c.id);
      case "close":
        w.close();
        break;
      case "opacity":
        if (Number.isFinite(value)) w.setOpacity(Math.min(1, Math.max(0.35, value)));
        break;
      case "fold": {
        const [width, height] = w.getSize();
        if (!c.before) {
          c.before = [width, height];
          w.setSize(Math.min(width, 260), 44);
          w.setResizable(false);
        } else {
          w.setResizable(true);
          w.setSize(...c.before);
          c.before = null;
        }
        break;
      }
      default:
        throw Error("无效操作");
    }
  }
  function syncCards() {
    for (const { win, id } of cards.values())
      store
        .call("get", id)
        .then((c) => {
          if (win.isDestroyed()) return;
          if (!c) win.close();
          else win.webContents.send("paste:change", { kind: "refresh" });
        })
        .catch(() => {});
  }
  return {
    configure,
    schedule,
    ocr,
    float,
    cardFor,
    cardAction,
    syncCards,
    stop() {
      stopped = true;
      clearInterval(poll);
      clearTimeout(sweep);
      end();
      for (const { win } of cards.values()) win.destroy();
    },
  };
};
