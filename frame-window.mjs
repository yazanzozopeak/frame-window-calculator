export function parseFps(input) {
  const raw = String(input).trim();
  const match = /^(\d{1,7})(?:\/(\d{1,7})|\.(\d{1,6}))?$/.exec(raw);
  if (!match) throw new RangeError("Use a positive frame rate such as 24, 29.97, or 30000/1001.");
  const den = match[2] ? Number(match[2]) : match[3] ? 10 ** match[3].length : 1;
  const num = match[3] ? Number(match[1]) * den + Number(match[3]) : Number(match[1]);
  if (!den) throw new RangeError("The FPS denominator cannot be zero.");
  if (num < den || num / den > 240) throw new RangeError("Frame rate must be between 1 and 240 FPS.");
  return { num, den, nominal: Math.round(num / den) };
}

function parseFrame(input) {
  const raw = String(input).trim();
  if (!/^\d{1,9}$/.test(raw)) throw new RangeError("Use a whole frame number from 0 to 999,999,999.");
  return Number(raw);
}

export function frameWindow(fps, start, end) {
  const { num, den, nominal } = parseFps(fps);
  const first = parseFrame(start), last = parseFrame(end);
  if (last < first) throw new RangeError("End frame must be at or after the start frame.");
  const frames = last - first;
  const nominalSeconds = Math.floor(frames / nominal);
  const parts = [
    Math.floor(nominalSeconds / 3600),
    Math.floor(nominalSeconds / 60) % 60,
    nominalSeconds % 60,
    frames % nominal,
  ];
  return {
    frames,
    seconds: frames * (den / num),
    nonDropFrame: parts.map((v, i) => String(v).padStart(i === 3 && nominal > 100 ? 3 : 2, "0")).join(":")
  };
}

export function dropFrameTimecode(fps, frames) {
  const { num, den, nominal } = parseFps(fps);
  const total = parseFrame(frames);
  // Drop-frame counting exists only for 30000/1001 (29.97) and 60000/1001 (59.94).
  const isDropRate = (nominal === 30 || nominal === 60) && Math.abs(num / den - nominal * 1000 / 1001) < 1e-9;
  if (!isDropRate) return null;
  const drop = nominal === 30 ? 2 : 4;
  const framesPer10Min = nominal * 600 - drop * 9;
  const framesPerMin = nominal * 60 - drop;
  const d = Math.floor(total / framesPer10Min);
  const m = total % framesPer10Min;
  const adjusted = total + drop * 9 * d + (m > drop ? drop * Math.floor((m - drop) / framesPerMin) : 0);
  const ff = adjusted % nominal;
  const s = Math.floor(adjusted / nominal) % 60;
  const min = Math.floor(adjusted / (nominal * 60)) % 60;
  const h = Math.floor(adjusted / (nominal * 3600));
  const p = v => String(v).padStart(2, "0");
  return `${p(h)}:${p(min)}:${p(s)};${p(ff)}`;
}

export function frameWindowDetailed(fps, start, end, { inclusiveEnd = false } = {}) {
  const base = frameWindow(fps, start, end);
  const frames = base.frames + (inclusiveEnd && base.frames >= 0 ? 1 : 0);
  // Recompute through frameWindow so all validation stays in one place.
  const r = frameWindow(fps, 0, frames);
  return {
    ...r,
    inclusiveEnd,
    milliseconds: r.seconds * 1000,
    dropFrame: dropFrameTimecode(fps, frames),
  };
}
