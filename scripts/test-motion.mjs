import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const js = readFileSync(new URL("../out/renderer/motion.js", import.meta.url));
const { tokens, trajectory, sample, shift, reset } = await import(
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
