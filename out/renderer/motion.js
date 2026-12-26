// Coordinates in CSS pixels, velocity in px/s, time in seconds.
// Sample a damped oscillator once per transition. No perpetual JS frame loop.
export const tokens = Object.freeze({
  press: 76,
  fast: 108,
  enter: 188,
  exit: 122,
  page: 182,
  ease: "cubic-bezier(.22,1,.36,1)",
  leave: "cubic-bezier(.35,0,.85,.5)",
  mass: 1,
  stiffness: 980,
  damping: 55,
  rest: 0.35,
  restSpeed: 6,
  lift: 7,
  edge: 22,
  travel: 56,
  scale: 0.985,
  opacity: 0.78,
});
export function sample(x, v, t, k = tokens) {
  const a = k.damping / (2 * k.mass),
    w = Math.sqrt(k.stiffness / k.mass - a * a);
  const c = Math.cos(w * t),
    s = Math.sin(w * t),
    decay = Math.exp(-a * t);
  return [
    decay * (x * c + ((v + a * x) * s) / w),
    decay * (v * c - ((a * v + (x * k.stiffness) / k.mass) * s) / w),
  ];
}
export function trajectory(x, v = 0) {
  const points = [];
  for (let i = 0; i <= 48; i++) {
    const [p, speed] = sample(x, v, i / 120);
    points.push(p);
    if (i > 3 && Math.abs(p) < tokens.rest && Math.abs(speed) < tokens.restSpeed) break;
  }
  points.push(0);
  return points;
}

const pref = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : null;
export const reduced = () => !!pref?.matches;
const active = new Map();
function cancel(el) {
  const state = active.get(el);
  if (state) {
    active.delete(el);
    state.animation.cancel();
  }
}
function run(el, frames, duration, easing = tokens.ease, extra = {}) {
  cancel(el);
  if (!el || reduced() || document.hidden) return;
  const animation = el.animate(frames, { duration, easing });
  active.set(el, { animation, ...extra });
  const release = () => {
    if (active.get(el)?.animation === animation) active.delete(el);
  };
  animation.onfinish = animation.oncancel = release;
  return animation;
}
pref?.addEventListener("change", () => {
  for (const el of active.keys()) cancel(el);
});
export function shift(el, delta, vertical, fade = false) {
  if (!el || reduced() || document.hidden) return;
  const old = active.get(el);
  let v = 0;
  if (old?.vertical === vertical) {
    const [x, speed] = sample(old.delta, old.v, (old.animation.currentTime || 0) / 1000);
    delta += x;
    v = speed;
  }
  delta = Math.min(tokens.travel, Math.max(-tokens.travel, delta));
  const p = trajectory(delta, v);
  const frames = p.map((x, i) => ({
    translate: vertical ? "0 " + x + "px" : x + "px 0",
    ...(fade ? { opacity: tokens.opacity + (1 - tokens.opacity) * Math.min(1, i / 9) } : {}),
  }));
  return run(el, frames, ((p.length - 1) * 1000) / 120, "linear", { delta, v, vertical });
}
// Electron resizes the native window once. Animate only its newly revealed content.
export function layoutChange(app,expanded){
  if(!app || document.hidden || reduced())return;
  const body=app.querySelector(".history-body");
  const dock=app.classList.contains("docked");
  const start=expanded?"inset(30% 0 0 0 round 22px)":dock?"inset(0 0 0 12% round 18px)":"inset(12% 0 0 0 round 18px)";
  app.getAnimations().filter(a=>a.id==="layout-change").forEach(a=>a.cancel());
  app.animate([{clipPath:start,opacity:.7},{clipPath:"inset(0 round 18px)",opacity:1}],
    {id:"layout-change",duration:expanded?245:175,easing:tokens.ease});
  if(!expanded)shift(body?.querySelector(".cards-track"),tokens.lift,!dock,true);
}
export function reveal(edge = false) {
  const el = document.querySelector("main.app");
  if (!el) return;
  const right = el.classList.contains("docked");
  shift(el, edge ? tokens.edge : right ? 10 : tokens.lift, !right, true);
}
export function confirmCopy(el) {
  // Keep the card's scroll compensation intact while confirming a copy.
  const mark = el?.querySelector(".selection-check, .row-check, .source-icon");
  run(mark, [{ scale: "1" }, { scale: "1.22", offset: .38 }, { scale: "1" }], 245);
}
// Restoring a page only needs stable IDs and the fraction of a clipped column.
// Keep nearby alternatives when the leading record is deleted or pinned.
export function bookmark(items, pixels, step, rows, active) {
  if (!items.length) return null;
  const units = Math.max(0, pixels) / step;
  const first = Math.min(Math.floor(units) * rows, items.length - 1);
  const neighbors = [];
  for (let i = first; i < Math.min(items.length, first + 16); i++) neighbors.push(items[i].id);
  return {first, neighbors, fraction: units % 1, top: pixels <= 0,
    selected: items[active]?.id, loaded: items.length};
}

export function readingPosition(mark, items, step, rows) {
  if (!mark || !items.length || mark.top) return 0;
  const positions = new Map(items.map((item,i)=>[item.id,i]));
  const surviving = mark.neighbors.filter(id=>positions.has(id)).map(id=>positions.get(id));
  // A newly pinned item is an outlier. Prefer the surrounding reading order,
  // even when an entire page was inserted or removed before the viewport.
  let first = Math.min(mark.first, items.length - 1);
  if (surviving.length) {
    const shifts = surviving.map((index,i)=>index-i).sort((a,b)=>a-b);
    const median = shifts[Math.floor(shifts.length/2)];
    first = Math.max(0, surviving.filter((index,i)=>index-i===median).length>surviving.length/2 ? median : surviving[0]);
  }
  return (Math.floor(first / rows) + mark.fraction) * step;
}

export function layout(list, previous, next, vertical, step, refresh, scrollDelta = 0) {
  if (!list || reduced() || document.hidden) return;
  if (!refresh) {
    shift(list.firstElementChild, 4, true, true);
    return;
  }
  const nodes = list.querySelectorAll("article");
  for (const el of nodes) {
    const i = Number(el.dataset.index),
      id = el.dataset.clipId;
    if (previous[i]?.id === id && !scrollDelta) continue;
    const j = previous.findIndex((c) => c.id === id);
    if (j < 0) shift(el, -tokens.lift, vertical, true);
    else {
      const delta = (j - i) * step + scrollDelta;
      if (Math.abs(delta) > 0.5) shift(el, delta, vertical);
    }
  }
}
// Only animate coarse wheel notches. Precision devices already supply momentum.
const wheels = new WeakMap();
export function stopWheel(el) {
  const job = wheels.get(el);
  if (job) {
    cancelAnimationFrame(job.id);
    wheels.delete(el);
  }
}
export function wheel(el, e, vertical) {
  if (!el || Math.abs(e.deltaY) <= Math.abs(e.deltaX) || e.ctrlKey) return;
  const delta = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el.clientWidth : 1);
  const key = vertical ? "scrollTop" : "scrollLeft";
  if (reduced() || Math.abs(delta) < 80 || !Number.isInteger(delta)) {
    stopWheel(el);
    if (!vertical) el.scrollLeft += delta;
    return;
  }
  if (vertical) {
    if (!e.cancelable) return;
    e.preventDefault();
  }
  const old = wheels.get(el);
  stopWheel(el);
  const max = vertical ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth;
  const start = el[key],
    target = Math.min(
      max,
      Math.max(0, (old && Math.sign(old.target - start) === Math.sign(delta) ? old.target : start) + delta),
    );
  const job = { target },
    t = performance.now();
  function advance(now) {
    const p = Math.max(0, Math.min(1, (now - t) / tokens.fast));
    el[key] = start + (target - start) * (1 - (1 - p) ** 3);
    if (p < 1 && !reduced() && el.isConnected) job.id = requestAnimationFrame(advance);
    else wheels.delete(el);
  }
  job.id = requestAnimationFrame(advance);
  wheels.set(el, job);
}
export function usePresence(R, value) {
  const [last, set] = R.useState(value);
  const ref = R.useRef(null);
  R.useLayoutEffect(() => {
    if (value != null) {
      set(value);
      return;
    }
    if (last == null) return;
    // Read the live CSS transitions after React applies .exiting. Their
    // finished promises also settle on cancellation or a preference change.
    const transitions = ref.current?.getAnimations().filter(a => a.transitionProperty === "opacity");
    if (!transitions?.length) {
      set(null);
      return;
    }
    let current = true;
    Promise.allSettled(transitions.map(a => a.finished)).then(() => {
      if (current) set(null);
    });
    return () => { current = false };
  }, [value, last]);
  return { ref, value: value ?? last, exiting: value == null };
}
if (typeof document !== "undefined") {
  const style = document.documentElement.style;
  for (const key of ["press", "fast", "enter", "exit", "page"])
    style.setProperty("--m-" + key, tokens[key] + "ms");
  style.setProperty("--m-ease", tokens.ease);
  style.setProperty("--m-leave", tokens.leave);
}

// A short, cancellable exit for the close button only. Esc, blur, paste and
// global shortcut go directly to the native window to release focus immediately.
export function closeButton(hide) {
  const el = document.querySelector("main.app");
  if (!el || reduced()) return hide();
  const right = el.classList.contains("docked");
  const animation = run(
    el,
    [{}, { translate: right ? "8px 0" : "0 6px", opacity: 0.55 }],
    tokens.press,
    tokens.leave,
  );
  if (!animation) return hide();

  const abort = () => animation.cancel();
  const remove = () => {
    window.removeEventListener("keydown", abort, true);
    window.removeEventListener("pointerdown", abort, true);
    window.removeEventListener("blur", abort);
  };
  window.addEventListener("keydown", abort, true);
  window.addEventListener("pointerdown", abort, true);
  window.addEventListener("blur", abort);
  animation.finished.then(() => {
    remove();
    hide();
  }, remove);
}
export function reset() {
  for (const el of active.keys()) cancel(el);
}
export function menuOrigin(event) {
  const x = event.x - Math.min(event.x, innerWidth - 245),
    y = event.y - Math.max(25, Math.min(event.y, innerHeight - 440));
  return Math.min(220, x) + "px " + Math.max(0, Math.min(y, 400)) + "px";
}
