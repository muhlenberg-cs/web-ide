import { describe, expect, it } from "vitest";
import { FAMILIES, FAMILY_BY_ID, THEME_BY_ID, THEMES } from "./themes";
import type { ThemeDef } from "./types";

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// The CSI 240 look must stay byte-for-byte; its placeholder tone predates
// these rules. Named exceptions only, never a looser threshold.
const EXCEPTIONS = new Set(["csi-paper:ui.ink3"]);

type Rule = [
  string,
  (t: ThemeDef) => string,
  (t: ThemeDef) => string[],
  number,
];

const RULES: Rule[] = [
  ["ui.ink", (t) => t.ui.ink, (t) => [t.ui.paper, t.ui.panel], 7],
  ["ui.ink2", (t) => t.ui.ink2, (t) => [t.ui.panel], 4.5],
  ["ui.ink3", (t) => t.ui.ink3, (t) => [t.ui.panel], 3],
  ["ui.bad", (t) => t.ui.bad, (t) => [t.ui.panel], 4.5],
  ["ui.good", (t) => t.ui.good, (t) => [t.ui.panel], 4.5],
  ...(["fg", "keyword", "chip", "number", "string", "comment"] as const).map(
    (k): Rule => [
      `syntax.${k}`,
      (t) => t.syntax[k],
      (t) => [t.editor.background],
      4.5,
    ],
  ),
  ...[0, 1, 2, 3, 4, 5].map(
    (i): Rule => [
      `rainbow.${i}`,
      (t) => t.rainbow[i],
      (t) => [t.editor.background],
      3,
    ],
  ),
];

function allHex(t: ThemeDef): string[] {
  return [
    ...Object.values(t.ui),
    ...Object.values(t.syntax).filter((v) => typeof v === "string"),
    ...Object.values(t.editor),
    ...t.rainbow,
  ] as string[];
}

describe("theme table", () => {
  it("has unique theme and family ids", () => {
    const ids = THEMES.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    const fids = FAMILIES.map((f) => f.id);
    expect(new Set(fids).size).toBe(fids.length);
    expect(Object.keys(FAMILY_BY_ID).sort()).toEqual([...fids].sort());
  });

  it("lists every family variant with matching family and dark flag", () => {
    for (const f of FAMILIES) {
      expect(f.light.length + f.dark.length).toBeGreaterThan(0);
      for (const [ids, dark] of [
        [f.light, false],
        [f.dark, true],
      ] as const) {
        for (const id of ids) {
          const t = THEME_BY_ID[id];
          expect(t, id).toBeDefined();
          expect(t.family, id).toBe(f.id);
          expect(t.dark, id).toBe(dark);
        }
      }
    }
  });

  it("places every theme in exactly one family list", () => {
    const listed = FAMILIES.flatMap((f) => [...f.light, ...f.dark]);
    expect([...listed].sort()).toEqual(THEMES.map((t) => t.id).sort());
  });

  it("uses #rrggbb for every colour", () => {
    for (const t of THEMES) {
      expect(t.rainbow).toHaveLength(6);
      for (const v of allHex(t)) {
        expect(v, t.id).toMatch(/^#[0-9a-f]{6}$/);
      }
    }
  });

  it.each(THEMES.map((t) => [t.id, t] as const))(
    "%s meets the contrast targets",
    (id, t) => {
      for (const [name, fg, bgs, min] of RULES) {
        if (EXCEPTIONS.has(`${id}:${name}`)) continue;
        for (const bg of bgs(t)) {
          const ratio = contrast(fg(t), bg);
          expect(
            ratio,
            `${id} ${name} ${fg(t)} on ${bg}`,
          ).toBeGreaterThanOrEqual(min);
        }
      }
    },
  );
});
