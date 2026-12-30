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

test("zero denominator gets its own message and is never treated as a normal rate", () => {
  assert.throws(() => frameWindow("30/0", 0, 100), /denominator cannot be zero/);
  assert.throws(() => frameWindow("30/1", 500, 400), /End frame/);
});
test("decimal FPS is distinct from the exact broadcast fraction", () => {
  const broadcast = frameWindow("30000/1001", 0, 1800);
  const literal = frameWindow("29.97", 0, 1800);
  assert.equal(broadcast.seconds.toFixed(6), "60.060000");
  assert.equal(literal.seconds.toFixed(6), "60.060060");
  assert.equal(frameWindow("60000/1001", 0, 1800).seconds.toFixed(6), "30.030000");
});

import { dropFrameTimecode, frameWindowDetailed } from "./frame-window.mjs";

test("drop-frame skips 2 numbers each minute except every tenth (29.97)", () => {
  assert.equal(dropFrameTimecode("30000/1001", 0), "00:00:00;00");
  assert.equal(dropFrameTimecode("30000/1001", 1799), "00:00:59;29");
  assert.equal(dropFrameTimecode("30000/1001", 1800), "00:01:00;02");
  assert.equal(dropFrameTimecode("30000/1001", 17982), "00:10:00;00");
  assert.equal(dropFrameTimecode("30000/1001", 107892), "01:00:00;00");
});
test("drop-frame at 59.94 drops 4 and other rates return null", () => {
  assert.equal(dropFrameTimecode("60000/1001", 3600), "00:01:00;04");
  assert.equal(dropFrameTimecode(30, 1800), null);
  assert.equal(dropFrameTimecode(25, 1800), null);
  assert.equal(dropFrameTimecode("29.97", 1800), null);
});
test("detailed window: inclusive end, milliseconds, drop-frame", () => {
  const half = frameWindowDetailed("30000/1001", 0, 1800);
  assert.equal(half.frames, 1800);
  assert.ok(Math.abs(half.milliseconds - 60060) < 1e-6);
  assert.equal(half.dropFrame, "00:01:00;02");
  const incl = frameWindowDetailed(24, 48, 120, { inclusiveEnd: true });
  assert.equal(incl.frames, 73);
  assert.equal(incl.nonDropFrame, "00:00:03:01");
});
test("edge cases: max fps, tiny range, invalid fps forms", () => {
  assert.equal(frameWindow(240, 0, 240).seconds, 1);
  assert.throws(() => frameWindow(241, 0, 1), RangeError);
  assert.throws(() => frameWindow("0", 0, 1), RangeError);
  assert.throws(() => frameWindow("-24", 0, 1), RangeError);
  assert.throws(() => frameWindow("24.5.1", 0, 1), RangeError);
  assert.throws(() => frameWindow(24, 0, 1000000000), RangeError);
});
