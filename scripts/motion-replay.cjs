const fs = require("fs"),
  path = require("path"),
  assert = require("assert/strict");
exports.selfTest = async (c) => {
  const { store, window, notify, showPanel, root, testMetrics: t } = c;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms)),
    exec = (s) => window.webContents.executeJavaScript(s);
  if ((await store.call("stats")).count) throw Error("Use an empty test profile");
  const now = Date.now();
  await store.call(
    "seed",
    Array.from({ length: 10000 }, (_, i) => ({
      id: String(i),
      type: "text",
      title: "示例 " + i,
      text: "用于检查常用语的搜索、排序和卡片间距。".repeat(8),
      html: "",
      rtf: "",
      image: "",
      thumb: "",
      width: 0,
      height: 0,
      source: "Example",
      sourcePath: "",
      copiedAt: now - i,
      createdAt: now - i,
      hash: "sample" + i,
      bytes: 400,
    })),
  );
  notify("data");
  await wait(700);
  let data = [];
  await exec(
    `window.trace=[];window.paste.onChange(e=>{if(e.kind==="show"){const rec={id:e.message,visibility:document.visibilityState,start:performance.now()};window.trace.push(rec);requestAnimationFrame(()=>{rec.first=performance.now()-rec.start;requestAnimationFrame(()=>{rec.second=performance.now()-rec.start})})}});true`,
  );
  for (let i = 0; i < 64; i++) {
    await showPanel();
    for (let j = 0; j < 150 && t.panelFrameId !== t.panelShowId; j++) await wait(10);
    assert.equal(t.panelFrameId, t.panelShowId);
    data.push(
      [t.panelShowMs, t.panelFirstFrameMs, t.panelSettledId === t.panelShowId ? t.panelSettledMs : NaN].map(
        (x) => Math.round(x * 10) / 10,
      ),
    );
    if (i !== 63) {
      await showPanel();
      await wait(i < 52 ? 70 : 650);
    }
  }
  fs.writeFileSync(path.join(root, "bench.json"), JSON.stringify(data));
  await wait(400);
  fs.writeFileSync(path.join(root, "trace.json"), JSON.stringify(await exec("window.trace")));
  const report = {
    wake: data,
    screen: require("electron")
      .screen.getAllDisplays()
      .map(({ bounds, scaleFactor, displayFrequency }) => ({ bounds, scaleFactor, displayFrequency })),
  };
  const save = () => fs.writeFileSync(path.join(root, "audit.json"), JSON.stringify(report));
  const snap = async (name) =>
    fs.writeFileSync(path.join(root, name + ".png"), (await window.webContents.capturePage()).toPNG());
  const run = (fn) => exec("(" + fn.toString() + ")()");
  report.env = await run(() => [
    innerWidth,
    innerHeight,
    devicePixelRatio,
    matchMedia("(prefers-reduced-motion:reduce)").matches,
    getComputedStyle(document.querySelector("article")).animationName,
  ]);
  save();
  const scroll = async (side) =>
    exec(
      "(" +
        (async (side) => {
          const list = document.querySelector(".cards-scroll"),
            key = side ? "scrollTop" : "scrollLeft";
          const raf = () => new Promise((r) => requestAnimationFrame(r));
          let frames = [],
            max = 0,
            first = await raf(),
            prev = first;
          for (let i = 1; i <= 180; i++) {
            list[key] += 75;
            const t = await raf();
            frames.push(+(t - prev).toFixed(2));
            prev = t;
            max = Math.max(max, document.querySelectorAll("article").length);
          }
          return { frames, max, end: list[key], elapsed: prev - first };
        }).toString() +
        ")(" +
        side +
        ")",
    );
  report.bottom = await scroll(false);
  save();
  await wait(250);
  await snap("bottom");
  await exec("window.paste.settings({panelPosition:'right'})");
  await wait(550);
  report.right = await scroll(true);
  save();
  await wait(200);
  await exec(`document.querySelector("article").click()`);
  await wait(350);
  await snap("before");
  report.mutation = await run(async () => {
    const list = document.querySelector(".cards-scroll"),
      before = list.scrollTop,
      track = list.firstElementChild,
      card = track.querySelector("article");
    card.click();
    await new Promise((r) => setTimeout(r, 70));
    const id = card.dataset.clipId;
    await window.paste.desktop("note", id, "演示用备注");
    await new Promise((r) => setTimeout(r, 350));
    return {
      before,
      after: list.scrollTop,
      trackReplaced: !track.isConnected,
      selectedBefore: id,
      selectedAfter: document.querySelector(".selected")?.dataset.clipId,
    };
  });
  save();
  await snap("right");
  report.search = await run(async () => {
    const input = document.querySelector(".search-box input"),
      setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    const times = [];
    for (let s of ["示", "示例", "示例 1", "示例 12", "示例 123", "示例 12", "示例 1", "示例", "示", ""]) {
      const list = document.querySelector(".cards-scroll"),
        old = list.dataset.result,
        start = performance.now();
      setter.call(input, s);
      input.dispatchEvent(new Event("input", { bubbles: true }));
      while (old === list.dataset.result && performance.now() - start < 1200)
        await new Promise((r) => requestAnimationFrame(r));
      times.push([Math.round(performance.now() - start), old !== list.dataset.result]);
    }
    return times;
  });
  save();
  report.modal = await run(async () => {
    const sleep = (n) => new Promise((r) => setTimeout(r, n)),
      get = () =>
        document
          .getAnimations()
          .map((a) => [a.animationName || a.transitionProperty, a.effect.getTiming().duration]);
    const trigger = (key, ctrlKey = false) =>
      document.activeElement.dispatchEvent(
        new KeyboardEvent("keydown", { bubbles: true, key, ctrlKey, shiftKey: key === "f" }),
      );
    trigger("f", true);
    await sleep(42);
    const entry = get();
    trigger("Escape");
    await sleep(30);
    const exit = get();
    trigger("f", true);
    await sleep(350);
    const visible = !!document.querySelector(".filter-popover");
    trigger("Escape");
    await sleep(230);
    trigger("n", true);
    await sleep(65);
    const editor = [!!document.querySelector(".tool-dialog"), get()];
    trigger("Escape");
    return { entry, exit, visible, editor };
  });
  save();
  await wait(360);
  await showPanel();
  await wait(400);
  await showPanel();
  await wait(10);
  report.normalWake = await run(() =>
    document
      .querySelector(".app")
      .getAnimations()
      .map((a) => a.animationName),
  );
  await wait(350);
  notify("slide");
  await wait(36);
  report.slide = await run(() =>
    document
      .querySelector(".app")
      .getAnimations()
      .map((a) => a.effect.getTiming().duration),
  );
  await wait(250);
  save();

  report.nav = await run(async () => {
    const wait = (n) => new Promise((r) => setTimeout(r, n)),
      list = document.querySelector(".cards-scroll");
    list.scrollTop = 0;
    await wait(250);
    const article = document.querySelector("article");
    article.focus();
    for (let i = 0; i < 8; i++) {
      document.activeElement.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, key: "ArrowDown" }));
      await wait(60);
    }
    return {
      active: document.activeElement.tagName,
      id: document.activeElement.dataset.clipId,
      selected: document.querySelector(".clip-card.selected")?.dataset.clipId,
      offset: list.scrollTop,
    };
  });
  save();
  const dbg = window.webContents.debugger;
  dbg.attach("1.3");
  await dbg.sendCommand("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });
  await wait(150);
  notify("slide");
  await wait(34);
  report.reduce = await run(() => [
    matchMedia("(prefers-reduced-motion: reduce)").matches,
    document.querySelector(".app").getAnimations().length,
    getComputedStyle(document.querySelector("article")).transitionDuration,
  ]);
  save();
  dbg.detach();
  await wait(300);

  await exec('window.paste.settings({theme:"light"})');
  await wait(500);
  await snap("light");
  await exec('document.querySelector("[aria-label=设置]").click()');
  await wait(400);
  await snap("settings");
  await exec('document.querySelector(".modal-close").click()');
  await wait(280);
  await exec('window.paste.settings({panelPosition:"bottom",theme:"dark"})');
  await wait(400);
  await exec(
    'document.querySelector("article").dispatchEvent(new MouseEvent("contextmenu",{bubbles:true,clientX:240,clientY:132}))',
  );
  await wait(300);
  await snap("menu");
  await exec('window.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape"}))');
  await wait(330);
  await snap("dark");
  assert.ok(report.modal.visible);
  assert.equal(report.nav.id, report.nav.selected);
  assert.equal(report.mutation.before, report.mutation.after);
  assert.ok(!report.mutation.trackReplaced);
  assert.ok(report.search.every((x) => x[1]));
  assert.equal(report.reduce[1], 0);
  await showPanel();
  await wait(2300);
  assert.equal(await exec("document.body.style.opacity"), "0");
  await showPanel();
  window.webContents.sendInputEvent({ type: "char", keyCode: "x" });
  await wait(280);
  assert.equal(await exec("document.querySelector('.search-box input').value"), "x");
  assert.equal(await exec("getComputedStyle(document.body).opacity"), "1");
  await snap("resumed");
  await showPanel();
  await wait(2200);
  await showPanel(true);
  await wait(350);
  assert.equal(await exec("getComputedStyle(document.body).opacity"), "1");
  assert.ok(await exec("!!document.querySelector('.quick-view input')"));
  await store.close();
  fs.writeFileSync(path.join(root, "pass.txt"), "ok");
};
