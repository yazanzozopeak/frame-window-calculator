import test from "node:test";
import assert from "node:assert/strict";
import { frameWindow } from "./frame-window.mjs";

test("integer rate and half-open interval", () => {
  assert.deepEqual(frameWindow(24, 48, 120), { frames: 72, seconds: 3, nonDropFrame: "00:00:03:00" });
});
test("fractional rate separates real duration from NDF timecode", () => {
  const r = frameWindow("30000/1001", 0, 1800);
  assert.equal(r.frames, 1800);
  assert.ok(Math.abs(r.seconds - 60.06) < 1e-9);
  assert.equal(r.nonDropFrame, "00:01:00:00");
});
test("reversed range and malformed values are rejected", () => {
  for (const args of [[25, 500, 450], ["24/0", 0, 2], [24, "", 2], [24, 0, 2.3]]) {
    assert.throws(() => frameWindow(...args), RangeError);
  }
});
test("same frame gives zero duration and frame patterns allow 3 digits", () => {
  assert.deepEqual(frameWindow(24, 2, 2), { frames: 0, seconds: 0, nonDropFrame: "00:00:00:00" });
  assert.equal(frameWindow(120, 0, 101).nonDropFrame, "00:00:00:101");
});