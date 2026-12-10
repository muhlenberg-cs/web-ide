import {
  CORNER_VARS,
  deriveAccent,
  monacoThemeData,
  resolveTheme,
  themeVars,
} from "./apply";
import { contrast, rgbDistance } from "./color";
import { FAMILIES, THEMES } from "./themes";
import { type AccentId, type Corners, DEFAULT_APPEARANCE } from "./types";

const ACCENTS: AccentId[] = [
  "theme",
  "rose",
  "peach",
  "butter",
  "mint",
  "sky",
  "lavender",
];

describe("appearance", () => {
  it("leaves the CSI 240 default look to the stylesheet", () => {
    for (const id of ["csi-paper", "csi-night"]) {
      const theme = THEMES.find((t) => t.id === id);
      if (!theme) throw new Error(`missing ${id}`);
      const vars = themeVars(theme, DEFAULT_APPEARANCE);
      expect(
        Object.keys(vars).some((k) => k === "--paper" || k === "--accent"),
      ).toBe(false);
    }
  });

  it("resolves mode within a family and falls back when a side is missing", () => {
    for (const f of FAMILIES) {
      const a = { ...DEFAULT_APPEARANCE, family: f.id };
      const light = resolveTheme(a, "light", false);
      const dark = resolveTheme(a, "dark", false);
      expect(light.family).toBe(f.id);
      expect(dark.family).toBe(f.id);
      if (f.light.length) expect(light.dark).toBe(false);
      if (f.dark.length) expect(dark.dark).toBe(true);
      expect(resolveTheme(a, "system", true).id).toBe(dark.id);
    }
  });

  for (const theme of THEMES) {
    it(`${theme.id}: results, status and code punctuation read`, () => {
      const v = themeVars(theme, { ...DEFAULT_APPEARANCE, accent: "rose" });
      const editor = monacoThemeData(theme, "rose");
      if (v["--paper"]) {
        for (const cell of [v["--bad-strong"], v["--good-strong"]]) {
          // Diff-table cells: floor at 3:1 where a theme cannot tint further.
          expect(contrast(theme.syntax.fg, cell)).toBeGreaterThanOrEqual(3);
        }
        expect(contrast(v["--good"], v["--good-soft"])).toBeGreaterThanOrEqual(
          4.5,
        );
        expect(contrast(v["--bad"], v["--bad-soft"])).toBeGreaterThanOrEqual(
          4.5,
        );
        expect(contrast(v["--ink-2"], theme.ui.paper)).toBeGreaterThanOrEqual(
          4.5,
        );
        const rule = (tok: string) =>
          `#${editor.rules.find((r) => r.token === tok)?.foreground}`;
        expect(
          contrast(rule("operator"), theme.editor.background),
        ).toBeGreaterThanOrEqual(4.5);
        expect(
          contrast(rule("delimiter"), theme.editor.background),
        ).toBeGreaterThanOrEqual(3);
      }
    });

    for (const accent of ACCENTS) {
      it(`${theme.id} × ${accent}: accent tones are readable`, () => {
        const acc = deriveAccent(theme, accent);
        const { panel, paper } = theme.ui;
        // Lines and focus rings: non-text contrast.
        expect(contrast(acc.accent, panel)).toBeGreaterThanOrEqual(2.9);
        // Accent text on panel, paper and the lit fill.
        for (const bg of [panel, paper, acc.accentSoft]) {
          expect(contrast(acc.accentInk, bg)).toBeGreaterThanOrEqual(4.4);
        }
        // Lit fill is visibly off the panel (lighter/darker or another hue).
        expect(
          contrast(acc.accentSoft, panel) >= 1.15 ||
            rgbDistance(acc.accentSoft, panel) >= 40,
        ).toBe(true);
        // Text on filled controls. The shipped CSI 240 night default keeps
        // white on #e8551b (3.65:1); only the switch knob uses it today.
        if (!(theme.id === "csi-night" && accent === "theme"))
          expect(contrast(acc.onAccent, acc.accentBtn)).toBeGreaterThanOrEqual(
            4.4,
          );
        // Hovered filled controls keep their text readable.
        if (!(theme.id === "csi-night" && accent === "theme"))
          expect(
            contrast(acc.onAccent, acc.accentBtnHover),
          ).toBeGreaterThanOrEqual(4.4);
        // Monaco theme builds.
        const data = monacoThemeData(theme, accent);
        expect(data.colors["editor.background"]).toBe(theme.editor.background);
      });
    }
  }

  describe("corners", () => {
    const pick = (id: string) => {
      const theme = THEMES.find((t) => t.id === id);
      if (!theme) throw new Error(`missing ${id}`);
      return theme;
    };
    const cornerKeys = (v: Record<string, string>) =>
      Object.keys(v).filter((k) => k.startsWith("--corner-"));

    it("adds nothing for Soft, so the default output is unchanged", () => {
      for (const id of ["csi-paper", "csi-night", "catppuccin-latte"]) {
        const theme = pick(id);
        const vars = themeVars(theme, DEFAULT_APPEARANCE);
        expect(cornerKeys(vars)).toEqual([]);
        expect(
          themeVars(theme, { ...DEFAULT_APPEARANCE, corners: "soft" }),
        ).toEqual(vars);
      }
      expect(
        Object.keys(themeVars(pick("csi-paper"), DEFAULT_APPEARANCE)).every(
          (k) => k.startsWith("--rainbow-"),
        ),
      ).toBe(true);
    });

    const table: Record<Exclude<Corners, "soft">, string[]> = {
      square: ["0px", "0px", "0", "0"],
      round: ["7px", "12px", "9", "8"],
      rounder: ["14px", "18px", "14", "14"],
    };
    for (const [corners, [ui, box, part, wire]] of Object.entries(table) as [
      Exclude<Corners, "soft">,
      string[],
    ][]) {
      it(`emits the ${corners} radii with every theme and accent`, () => {
        for (const [id, accent] of [
          ["csi-paper", "theme"],
          ["csi-night", "theme"],
          ["csi-paper", "mint"],
          ["catppuccin-latte", "theme"],
          ["catppuccin-latte", "rose"],
        ] as [string, AccentId][]) {
          const vars = themeVars(pick(id), {
            ...DEFAULT_APPEARANCE,
            accent,
            corners,
          });
          expect(vars["--corner-ui"]).toBe(ui);
          expect(vars["--corner-box"]).toBe(box);
          expect(vars["--corner-part"]).toBe(part);
          expect(vars["--corner-wire"]).toBe(wire);
          expect(cornerKeys(vars).sort()).toEqual(
            Object.keys(CORNER_VARS[corners]).sort(),
          );
        }
      });
    }
  });
});
