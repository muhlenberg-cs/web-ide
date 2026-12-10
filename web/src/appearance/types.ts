// Appearance contract for the CSI 240 edition: themes, accents, code fonts and
// editor options. Theme and font tables live beside this file
// (themes.ts, fonts.ts); apply.ts turns a resolved choice into CSS variables
// and a Monaco theme.

/** Six-digit hex, "#rrggbb". */
export type Hex = `#${string}`;

/**
 * One concrete theme (a single light or dark palette). Every value is a
 * literal hex taken from the theme's official palette; derived tones (soft
 * accent fills, result row tints, on-accent text) are computed in apply.ts.
 */
export interface ThemeDef {
  id: string; // "catppuccin-mocha"
  name: string; // "Mocha"
  family: string; // FamilyDef.id
  dark: boolean;
  ui: {
    paper: Hex; // page ground
    panel: Hex; // editor / panel ground (one step off paper)
    ink: Hex; // body text
    ink2: Hex; // secondary text (>= 4.5:1 on panel)
    ink3: Hex; // tertiary / placeholders (>= 3:1 on panel)
    hair: Hex; // primary rule
    hair2: Hex; // faint rule / stripe
    accent: Hex; // the theme's own signature accent
    bad: Hex; // failing result text (>= 4.5:1 on panel)
    good: Hex; // passing result text (>= 4.5:1 on panel)
    warn: Hex; // warning hue (used tinted)
  };
  syntax: {
    fg: Hex;
    comment: Hex; // >= 4.5:1 on editor.background
    keyword: Hex; // CHIP IN OUT PARTS, Jack keywords
    chip: Hex; // builtin chip names (keyword.chip)
    number: Hex;
    string: Hex;
    operator: Hex;
    delimiter: Hex;
    annotation: Hex;
    invalid: Hex;
    /** Optional font styles; CSI 240 uses bold keywords + italic comments. */
    keywordBold?: boolean;
    commentItalic?: boolean;
  };
  editor: {
    background: Hex;
    lineHighlight: Hex;
    selection: Hex;
    lineNumber: Hex;
    lineNumberActive: Hex;
    cursor: Hex;
  };
  /**
   * Six pastel hues for rainbow indentation and brackets, taken from the
   * theme's palette, in rainbow order (red, orange/peach, yellow, green,
   * blue, violet). Used as text for brackets (must be >= 3:1 on editor
   * background) and as low-alpha bands for indentation.
   */
  rainbow: [Hex, Hex, Hex, Hex, Hex, Hex];
  /** Source URL of the official palette, for the record. */
  source: string;
}

/** A named theme family with a light and/or dark variant(s). */
export interface FamilyDef {
  id: string; // "catppuccin"
  name: string; // "Catppuccin"
  light: string[]; // ThemeDef ids, first is default
  dark: string[]; // ThemeDef ids, first is default
  blurb: string; // one short line for the settings card
}

/** Self-hosted monospace font. Files live in web/public/fonts/<id>/. */
export interface FontDef {
  id: string; // "fira-code"
  name: string; // "Fira Code"
  /** CSS font-family value including fallbacks. */
  family: string;
  ligatures: boolean; // has programming ligatures
  note: string; // one short line, e.g. "Ligatures" / "Made for legibility"
  license: string; // "OFL-1.1"
}

export type Mode = "light" | "dark" | "system";

export type AccentId =
  | "theme" // the theme's own accent (CSI 240 orange on paper/night)
  | "rose"
  | "peach"
  | "butter"
  | "mint"
  | "sky"
  | "lavender";

/** How round controls and panels are; "soft" is the shipped look. */
export type Corners = "square" | "soft" | "round" | "rounder";

/** What the student picks; stored as JSON under localStorage "/appearance". */
export interface Appearance {
  family: string; // FamilyDef.id, default "csi240"
  lightVariant?: string; // ThemeDef id within family.light
  darkVariant?: string; // ThemeDef id within family.dark
  accent: AccentId;
  font: string; // FontDef.id, default "system"
  fontSize: number; // editor px, 12..20, default 14
  ligatures: boolean; // default false
  rainbowIndent: boolean; // default false
  rainbowBrackets: boolean; // default false
  corners: Corners; // default "soft"
}

export const DEFAULT_APPEARANCE: Appearance = {
  family: "csi240",
  accent: "theme",
  font: "system",
  fontSize: 14,
  ligatures: false,
  rainbowIndent: false,
  rainbowBrackets: false,
  corners: "soft",
};
