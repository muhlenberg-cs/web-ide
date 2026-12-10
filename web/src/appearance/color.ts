// Small colour helpers for deriving theme tones. Hex in, hex out.
import type { Hex } from "./types";

type Rgb = [number, number, number];

export function parseHex(hex: string): Rgb {
  const h = hex.replace("#", "");
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h.slice(0, 6);
  return [0, 2, 4].map((i) => Number.parseInt(full.slice(i, i + 2), 16)) as Rgb;
}

export function toHex([r, g, b]: Rgb): Hex {
  const c = (n: number) =>
    Math.round(Math.min(255, Math.max(0, n)))
      .toString(16)
      .padStart(2, "0");
  return `#${c(r)}${c(g)}${c(b)}`;
}

/** Mix `a` toward `b`; t = 0 gives a, t = 1 gives b (sRGB, like color-mix). */
export function mix(a: string, b: string, t: number): Hex {
  const x = parseHex(a);
  const y = parseHex(b);
  return toHex([0, 1, 2].map((i) => x[i] + (y[i] - x[i]) * t) as Rgb);
}

export function luminance(hex: string): number {
  const [r, g, b] = parseHex(hex).map((v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/**
 * Move `fg` toward `toward` in small steps until it reaches `ratio` against
 * every colour in `bgs`. Returns the first colour that passes (or `toward`).
 */
export function ensureContrast(
  fg: string,
  bgs: string | string[],
  ratio: number,
  toward: string,
): Hex {
  const list = Array.isArray(bgs) ? bgs : [bgs];
  for (let t = 0; t <= 1.0001; t += 0.02) {
    const c = mix(fg, toward, t);
    if (list.every((bg) => contrast(c, bg) >= ratio)) return c;
  }
  return toHex(parseHex(toward));
}

/** Whichever of the candidates reads best on `bg`. */
export function bestOn(bg: string, candidates: string[]): Hex {
  return candidates.reduce((best, c) =>
    contrast(c, bg) > contrast(best, bg) ? c : best,
  ) as Hex;
}

export function withAlpha(hex: string, alpha: number): string {
  const a = Math.round(Math.min(1, Math.max(0, alpha)) * 255)
    .toString(16)
    .padStart(2, "0");
  return `${toHex(parseHex(hex))}${a}`;
}

/** Euclidean distance in sRGB (0..441); a rough "is it a different colour". */
export function rgbDistance(a: string, b: string): number {
  const x = parseHex(a);
  const y = parseHex(b);
  return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]);
}
