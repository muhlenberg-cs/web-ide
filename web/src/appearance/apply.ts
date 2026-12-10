// Turns the student's appearance choice into CSS variables on <html> and a
// Monaco theme. The CSI 240 themes with their own orange accent set no inline
// variables at all, so the default look is exactly muhlenberg.scss.
import type * as monacoT from "monaco-editor";
import { contrast, ensureContrast, mix, rgbDistance, withAlpha } from "./color";
import { FONT_BY_ID, FONTS } from "./fonts";
import { FAMILY_BY_ID, THEME_BY_ID } from "./themes";
import type {
  AccentId,
  Appearance,
  Corners,
  FontDef,
  Hex,
  Mode,
  ThemeDef,
} from "./types";

/** Pastel accents offered in settings, as their light-ground "paint". */
export const PASTELS: Record<Exclude<AccentId, "theme">, Hex> = {
  rose: "#f4a3b4",
  peach: "#f7b58a",
  butter: "#f1d688",
  mint: "#9bd8b2",
  sky: "#93c6ef",
  lavender: "#b9a6f1",
};

export interface AccentSet {
  accent: Hex; // lines, focus rings, cursor, lit pin border (>= 3:1)
  accentInk: Hex; // accent text (>= 4.5:1 on panel, paper and soft)
  accentSoft: Hex; // lit pin / current row fill
  accentBtn: Hex; // filled controls
  accentBtnHover: Hex;
  onAccent: Hex; // text on accentBtn
}

// Today's CSI 240 values from muhlenberg.scss, so the default stays exact.
const CSI_ACCENTS: Record<string, AccentSet> = {
  "csi-paper": {
    accent: "#e8551b",
    accentInk: "#b43d0c",
    accentSoft: "#fbe2d4",
    accentBtn: "#c2440f",
    accentBtnHover: "#9e3609",
    onAccent: "#ffffff",
  },
  "csi-night": {
    accent: "#ff7a3c",
    accentInk: "#ff9a66",
    accentSoft: "#3b2216",
    accentBtn: "#e8551b",
    accentBtnHover: "#ff7a3c",
    onAccent: "#ffffff",
  },
};

/**
 * Corner radii for every choice but "soft" (which leaves each stylesheet's
 * own fallback in charge). Shared with the schematic viewer: --corner-part
 * and --corner-wire are unitless SVG radii.
 */
export const CORNER_VARS: Record<
  Exclude<Corners, "soft">,
  Record<string, string>
> = {
  square: {
    "--corner-ui": "0px",
    "--corner-box": "0px",
    "--corner-part": "0",
    "--corner-wire": "0",
  },
  round: {
    "--corner-ui": "7px",
    "--corner-box": "12px",
    "--corner-part": "9",
    "--corner-wire": "8",
  },
  rounder: {
    "--corner-ui": "14px",
    "--corner-box": "18px",
    "--corner-part": "14",
    "--corner-wire": "14",
  },
};

function isDefaultLook(theme: ThemeDef, accent: AccentId) {
  return accent === "theme" && theme.id in CSI_ACCENTS;
}

export function deriveAccent(theme: ThemeDef, accent: AccentId): AccentSet {
  if (isDefaultLook(theme, accent)) return CSI_ACCENTS[theme.id];
  const { panel, paper, ink } = theme.ui;
  const base = accent === "theme" ? theme.ui.accent : PASTELS[accent];
  const grounds = [panel, paper];

  const line = ensureContrast(base, grounds, 3, ink);

  // A soft fill that is clearly off the panel but still quiet.
  let soft = mix(panel, base, 0.16);
  for (let t = 0.16; t <= 0.88; t += 0.04) {
    soft = mix(panel, base, t);
    // Either lighter/darker enough, or a clearly different hue.
    if (
      contrast(soft, panel) >= (theme.dark ? 1.35 : 1.2) ||
      rgbDistance(soft, panel) >= 48
    )
      break;
  }
  const accentInk = ensureContrast(base, [...grounds, soft], 4.5, ink);

  // Filled control: start from the line colour and move it the least far
  // that makes either white or the theme's dark ink readable on it.
  const darkText = theme.dark ? paper : ink;
  const options: [Hex, Hex][] = [
    [ensureContrast(line, "#ffffff", 4.5, "#000000"), "#ffffff"],
    [ensureContrast(line, darkText, 4.5, "#ffffff"), darkText],
  ];
  const [btn, onAccent] = options
    .filter(([c, on]) => contrast(c, on) >= 4.5)
    .sort((x, y) => contrast(x[0], line) - contrast(y[0], line))[0] ?? [
    ink,
    paper,
  ];
  const away = onAccent === "#ffffff" ? "#000000" : "#ffffff";
  const accentBtnHover = ensureContrast(
    mix(btn, theme.dark ? "#ffffff" : ink, 0.15),
    onAccent,
    4.5,
    away,
  );

  return {
    accent: line,
    accentInk,
    accentSoft: soft,
    accentBtn: btn,
    accentBtnHover,
    onAccent,
  };
}

export function resolveTheme(
  a: Appearance,
  mode: Mode,
  systemDark: boolean,
): ThemeDef {
  const family = FAMILY_BY_ID[a.family] ?? FAMILY_BY_ID.csi240;
  const wantDark = mode === "system" ? systemDark : mode === "dark";
  const pick = (ids: string[], chosen?: string) =>
    chosen && ids.includes(chosen) ? chosen : ids[0];
  const id = wantDark
    ? family.dark.length
      ? pick(family.dark, a.darkVariant)
      : pick(family.light, a.lightVariant)
    : family.light.length
      ? pick(family.light, a.lightVariant)
      : pick(family.dark, a.darkVariant);
  return THEME_BY_ID[id] ?? THEME_BY_ID["csi-paper"];
}

export function fontFor(a: Appearance): FontDef {
  return FONT_BY_ID[a.font] ?? FONTS[0];
}

/** CSS custom properties to set inline on <html> for this theme + accent. */
export function themeVars(
  theme: ThemeDef,
  a: Appearance,
): Record<string, string> {
  const vars: Record<string, string> = {};
  const r = theme.rainbow;
  r.forEach((c, i) => {
    vars[`--rainbow-${i}`] = c;
  });
  vars["--rainbow-alpha"] = theme.dark ? "24%" : "38%";

  // The system font leaves muhlenberg.scss's stack in charge, as before.
  if (a.font !== "system") vars["--font-family-monospace"] = fontFor(a).family;

  if (a.corners !== "soft" && a.corners in CORNER_VARS)
    Object.assign(vars, CORNER_VARS[a.corners]);

  if (isDefaultLook(theme, a.accent)) return vars;

  const acc = deriveAccent(theme, a.accent);
  Object.assign(vars, {
    "--accent": acc.accent,
    "--accent-ink": acc.accentInk,
    "--accent-soft": acc.accentSoft,
    "--accent-btn": acc.accentBtn,
    "--accent-btn-hover": acc.accentBtnHover,
    "--on-accent": acc.onAccent,
  });
  if (theme.id in CSI_ACCENTS) return vars; // CSI ground, new accent only

  const u = theme.ui;
  const t = theme.dark;
  const textOn = [theme.syntax.fg, u.ink];
  // Result tints: as strong as possible while code and body text still read.
  const tint = (hue: string, start: number, floor: number) => {
    for (let r = start; r > floor; r -= 0.02) {
      const c = mix(u.panel, hue, r);
      if (textOn.every((fg) => contrast(fg, c) >= 4.5)) return c;
    }
    return mix(u.panel, hue, floor);
  };
  const badSoft = mix(u.panel, u.bad, t ? 0.2 : 0.16);
  const goodSoft = mix(u.panel, u.good, t ? 0.2 : 0.16);
  const readable = (c: string, extra: string[]) =>
    ensureContrast(c, [u.panel, u.paper, ...extra], 4.5, u.ink);
  Object.assign(vars, {
    "--paper": u.paper,
    "--panel": u.panel,
    "--ink": u.ink,
    "--ink-2": readable(u.ink2, []),
    "--ink-3": u.ink3,
    "--hair": u.hair,
    "--hair-2": u.hair2,
    "--bad": readable(u.bad, [badSoft]),
    "--bad-soft": badSoft,
    "--bad-strong": tint(u.bad, t ? 0.4 : 0.32, t ? 0.14 : 0.1),
    "--good": readable(u.good, [goodSoft]),
    "--good-soft": goodSoft,
    "--good-strong": tint(u.good, t ? 0.4 : 0.32, t ? 0.14 : 0.1),
    "--warn-soft": mix(u.panel, u.warn, t ? 0.22 : 0.26),
    "--shadow": t
      ? "0 10px 28px rgb(0 0 0 / 0.5), 0 1px 3px rgb(0 0 0 / 0.4)"
      : `0 8px 24px ${withAlpha(u.ink, 0.14)}, 0 1px 3px ${withAlpha(u.ink, 0.1)}`,
  });
  return vars;
}

let appliedVars: string[] = [];

/** Apply a resolved theme to the document (data-theme, variables, meta). */
export function applyToDocument(theme: ThemeDef, a: Appearance): void {
  const root = document.documentElement;
  root.dataset.theme = theme.dark ? "dark" : "light";
  const vars = themeVars(theme, a);
  for (const k of appliedVars) {
    if (!(k in vars)) root.style.removeProperty(k);
  }
  for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v);
  appliedVars = Object.keys(vars);
  root.dataset.rainbowIndent = a.rainbowIndent ? "on" : "off";
  for (const meta of document.querySelectorAll<HTMLMetaElement>(
    'meta[name="theme-color"]',
  )) {
    meta.content = theme.ui.paper;
  }
}

export const BOOT_KEY = "/appearance-boot";

/**
 * Cache what the inline script in index.html needs to paint the right theme
 * before React loads: the variables for the light and the dark resolution.
 */
export function writeBootCache(a: Appearance, mode: Mode): void {
  try {
    const side = (dark: boolean) => {
      const theme = resolveTheme(a, dark ? "dark" : "light", dark);
      return { d: theme.dark, v: themeVars(theme, a) };
    };
    localStorage.setItem(
      BOOT_KEY,
      JSON.stringify({ mode, light: side(false), dark: side(true) }),
    );
  } catch {
    // Not fatal: the theme is applied again once React runs.
  }
}

// The CSI 240 editor themes exactly as they shipped before Settings had an
// Appearance section, so the default look does not move.
const LEGACY_CSI: Record<string, monacoT.editor.IStandaloneThemeData> = {
  "csi-paper": {
    base: "vs" as const,
    inherit: true,
    rules: [
      { token: "", foreground: "23211d" },
      { token: "comment", foreground: "6a6458", fontStyle: "italic" },
      { token: "keyword", foreground: "23211d", fontStyle: "bold" },
      { token: "keyword.chip", foreground: "23211d", fontStyle: "bold" },
      { token: "number", foreground: "6a6458" },
      { token: "constant", foreground: "6a6458" },
      { token: "string", foreground: "2e7a4d" },
      { token: "identifier", foreground: "23211d" },
      { token: "operator", foreground: "6a6458" },
      { token: "delimiter", foreground: "6a6458" },
      { token: "annotation", foreground: "6a6458", fontStyle: "italic" },
    ],
    colors: {
      "editor.background": "#fbf8f1",
      "editor.foreground": "#23211d",
      "editorLineNumber.foreground": "#b3ac9d",
      "editorLineNumber.activeForeground": "#6a6458",
      "editor.lineHighlightBackground": "#f4f0e6",
      "editor.lineHighlightBorder": "#00000000",
      "editor.selectionBackground": "#f6c9b3",
      "editor.inactiveSelectionBackground": "#efe2d6",
      "editorCursor.foreground": "#e8551b",
      "editorIndentGuide.background1": "#e6e0d2",
      "editorWhitespace.foreground": "#d6cfbf",
      "editorGutter.background": "#fbf8f1",
      "editorWidget.background": "#fbf8f1",
      "editorWidget.border": "#d6cfbf",
      "editorSuggestWidget.background": "#fbf8f1",
      "editorSuggestWidget.border": "#d6cfbf",
      "editorSuggestWidget.selectedBackground": "#fbe2d4",
      "scrollbarSlider.background": "#d6cfbf80",
      "scrollbarSlider.hoverBackground": "#a59e90a0",
    },
  },
  "csi-night": {
    base: "vs-dark" as const,
    inherit: true,
    rules: [
      { token: "", foreground: "ece6d7" },
      { token: "comment", foreground: "9a9384", fontStyle: "italic" },
      { token: "keyword", foreground: "ece6d7", fontStyle: "bold" },
      { token: "keyword.chip", foreground: "ece6d7", fontStyle: "bold" },
      { token: "number", foreground: "aaa293" },
      { token: "constant", foreground: "aaa293" },
      { token: "string", foreground: "8fd1a8" },
      { token: "identifier", foreground: "ece6d7" },
      { token: "operator", foreground: "aaa293" },
      { token: "delimiter", foreground: "aaa293" },
      { token: "annotation", foreground: "aaa293", fontStyle: "italic" },
    ],
    colors: {
      "editor.background": "#1d1c17",
      "editor.foreground": "#ece6d7",
      "editorLineNumber.foreground": "#5c574c",
      "editorLineNumber.activeForeground": "#aaa293",
      "editor.lineHighlightBackground": "#24231d",
      "editor.lineHighlightBorder": "#00000000",
      "editor.selectionBackground": "#5a3220",
      "editor.inactiveSelectionBackground": "#3b2a20",
      "editorCursor.foreground": "#ff7a3c",
      "editorIndentGuide.background1": "#2a2822",
      "editorWhitespace.foreground": "#3a372f",
      "editorGutter.background": "#1d1c17",
      "editorWidget.background": "#1d1c17",
      "editorWidget.border": "#3a372f",
      "editorSuggestWidget.background": "#1d1c17",
      "editorSuggestWidget.border": "#3a372f",
      "editorSuggestWidget.selectedBackground": "#3b2216",
      "scrollbarSlider.background": "#3a372f80",
      "scrollbarSlider.hoverBackground": "#6f695da0",
    },
  },
};

export function monacoThemeName(theme: ThemeDef, accent: AccentId): string {
  return `ide-${theme.id}-${accent}`;
}

const hex = (c: string) => c.replace("#", "");

export function monacoThemeData(
  theme: ThemeDef,
  accent: AccentId,
): monacoT.editor.IStandaloneThemeData {
  const rainbowColors = {
    "editorBracketHighlight.foreground1": theme.rainbow[0],
    "editorBracketHighlight.foreground2": theme.rainbow[1],
    "editorBracketHighlight.foreground3": theme.rainbow[2],
    "editorBracketHighlight.foreground4": theme.rainbow[3],
    "editorBracketHighlight.foreground5": theme.rainbow[4],
    "editorBracketHighlight.foreground6": theme.rainbow[5],
    "editorBracketHighlight.unexpectedBracket.foreground": theme.ui.bad,
  };
  const legacy = isDefaultLook(theme, accent)
    ? LEGACY_CSI[theme.id]
    : undefined;
  if (legacy) {
    // Bracket colours only show when rainbow brackets is switched on.
    return { ...legacy, colors: { ...legacy.colors, ...rainbowColors } };
  }
  const s = theme.syntax;
  const e = theme.editor;
  const u = theme.ui;
  const acc = deriveAccent(theme, accent);
  const kw = s.keywordBold ? "bold" : "";
  const cm = s.commentItalic ? "italic" : "";
  const cursor = accent === "theme" ? e.cursor : acc.accent;
  const selection =
    accent === "theme" ? e.selection : mix(e.background, acc.accent, 0.3);
  return {
    base: theme.dark ? "vs-dark" : "vs",
    inherit: true,
    rules: [
      { token: "", foreground: hex(s.fg) },
      { token: "white", foreground: hex(s.fg) },
      { token: "identifier", foreground: hex(s.fg) },
      { token: "comment", foreground: hex(s.comment), fontStyle: cm },
      { token: "keyword", foreground: hex(s.keyword), fontStyle: kw },
      { token: "keyword.chip", foreground: hex(s.chip), fontStyle: kw },
      { token: "number", foreground: hex(s.number) },
      { token: "number.hex", foreground: hex(s.number) },
      { token: "constant", foreground: hex(s.number) },
      { token: "string", foreground: hex(s.string) },
      { token: "string.quote", foreground: hex(s.string) },
      { token: "string.escape", foreground: hex(s.operator) },
      { token: "string.invalid", foreground: hex(s.invalid) },
      {
        token: "operator",
        foreground: hex(ensureContrast(s.operator, e.background, 4.5, s.fg)),
      },
      {
        token: "delimiter",
        foreground: hex(ensureContrast(s.delimiter, e.background, 3, s.fg)),
      },
      { token: "annotation", foreground: hex(s.annotation), fontStyle: cm },
      { token: "invalid", foreground: hex(s.invalid) },
    ],
    colors: {
      "editor.background": e.background,
      "editor.foreground": s.fg,
      "editorLineNumber.foreground": e.lineNumber,
      "editorLineNumber.activeForeground": e.lineNumberActive,
      "editor.lineHighlightBackground": e.lineHighlight,
      "editor.lineHighlightBorder": "#00000000",
      "editor.selectionBackground": selection,
      "editor.inactiveSelectionBackground": mix(e.background, selection, 0.55),
      "editorCursor.foreground": cursor,
      "editorIndentGuide.background": u.hair2,
      "editorIndentGuide.background1": u.hair2,
      "editorIndentGuide.activeBackground": u.hair,
      "editorIndentGuide.activeBackground1": u.hair,
      "editorWhitespace.foreground": u.hair,
      "editorGutter.background": e.background,
      "editorWidget.background": u.panel,
      "editorWidget.border": u.hair,
      "editorHoverWidget.background": u.panel,
      "editorHoverWidget.border": u.hair,
      "editorSuggestWidget.background": u.panel,
      "editorSuggestWidget.border": u.hair,
      "editorSuggestWidget.foreground": u.ink,
      "editorSuggestWidget.selectedBackground": acc.accentSoft,
      "editorSuggestWidget.highlightForeground": acc.accentInk,
      "editorBracketMatch.background": withAlpha(acc.accent, 0.14),
      "editorBracketMatch.border": acc.accent,
      "editorError.foreground": u.bad,
      "editorWarning.foreground": u.warn,
      "scrollbarSlider.background": withAlpha(u.hair, 0.5),
      "scrollbarSlider.hoverBackground": withAlpha(u.ink3, 0.6),
      "scrollbarSlider.activeBackground": withAlpha(u.ink3, 0.8),
      ...rainbowColors,
    },
  };
}

/** Define (or redefine) this theme on a Monaco instance; returns its name. */
export function defineMonacoTheme(
  mon: typeof monacoT,
  theme: ThemeDef,
  accent: AccentId,
): string {
  const name = monacoThemeName(theme, accent);
  mon.editor.defineTheme(name, monacoThemeData(theme, accent));
  return name;
}
