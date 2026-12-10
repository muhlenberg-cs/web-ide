// Theme table for the CSI 240 edition. Generated from each theme's official
// palette (URL in `source`); every value is a literal hex. Where an official
// value missed a WCAG contrast target (see themes.test.ts) only its HSL
// lightness was moved, hue and saturation kept; each such value carries a
// comment with the official hex and the ratios.
import type { FamilyDef, ThemeDef } from "./types";

export const THEMES: ThemeDef[] = [
  {
    id: "csi-paper",
    name: "Paper",
    family: "csi240",
    dark: false,
    ui: {
      paper: "#f4f0e6",
      panel: "#fbf8f1",
      ink: "#23211d",
      ink2: "#6a6458",
      // frozen CSI 240 value, 2.51:1 (below 3:1); kept byte-for-byte (named exception in themes.test.ts)
      ink3: "#a59e90",
      hair: "#d6cfbf",
      hair2: "#e6e0d2",
      accent: "#e8551b",
      bad: "#c3352b",
      good: "#2e7a4d",
      warn: "#b7791f",
    },
    syntax: {
      fg: "#23211d",
      comment: "#6a6458",
      keyword: "#23211d",
      chip: "#23211d",
      number: "#6a6458",
      string: "#2e7a4d",
      operator: "#6a6458",
      delimiter: "#6a6458",
      annotation: "#6a6458",
      invalid: "#c3352b",
      keywordBold: true,
      commentItalic: true,
    },
    editor: {
      background: "#fbf8f1",
      lineHighlight: "#f4f0e6",
      selection: "#f6c9b3",
      lineNumber: "#b3ac9d",
      lineNumberActive: "#6a6458",
      cursor: "#e8551b",
    },
    rainbow: ["#c8553d", "#c7782a", "#a88a1c", "#5b8a4a", "#4a7fa8", "#8a62a8"],
    source:
      "web/src/pico/muhlenberg.scss (light block) + web/src/shell/monacoSetup.ts (csi-paper)",
  },
  {
    id: "csi-night",
    name: "Night",
    family: "csi240",
    dark: true,
    ui: {
      paper: "#161511",
      panel: "#1d1c17",
      ink: "#ece6d7",
      ink2: "#aaa293",
      ink3: "#6f695d",
      hair: "#3a372f",
      hair2: "#2a2822",
      accent: "#ff7a3c",
      bad: "#ff6a5a",
      good: "#6cc38f",
      warn: "#e0b450",
    },
    syntax: {
      fg: "#ece6d7",
      comment: "#9a9384",
      keyword: "#ece6d7",
      chip: "#ece6d7",
      number: "#aaa293",
      string: "#8fd1a8",
      operator: "#aaa293",
      delimiter: "#aaa293",
      annotation: "#aaa293",
      invalid: "#ff6a5a",
      keywordBold: true,
      commentItalic: true,
    },
    editor: {
      background: "#1d1c17",
      lineHighlight: "#24231d",
      selection: "#5a3220",
      lineNumber: "#5c574c",
      lineNumberActive: "#aaa293",
      cursor: "#ff7a3c",
    },
    rainbow: ["#f2998a", "#f0b27a", "#e6cf86", "#9fd1a3", "#8fb8de", "#c4a3db"],
    source:
      "web/src/pico/muhlenberg.scss (dark block) + web/src/shell/monacoSetup.ts (csi-night)",
  },
  {
    id: "catppuccin-latte",
    name: "Latte",
    family: "catppuccin",
    dark: false,
    // Derived: lineHighlight = text at 10% on base, selection = overlay2 at 25% on base (style guide opacities, pre-blended).
    ui: {
      paper: "#e6e9ef",
      panel: "#eff1f5",
      // official #4c4f69 is 6.57:1; lightness 35.5% -> 33.7%, hue kept, now 7.00:1
      ink: "#484b64",
      // official #6c6f85 is 4.37:1; lightness 47.3% -> 46.3%, hue kept, now 4.50:1
      ink2: "#6a6d82",
      // official #8c8fa1 is 2.83:1; lightness 59.0% -> 57.3%, hue kept, now 3.02:1
      ink3: "#878a9d",
      hair: "#bcc0cc",
      hair2: "#ccd0da",
      accent: "#8839ef",
      bad: "#d20f39",
      // official #40a02b is 2.96:1; lightness 39.8% -> 31.1%, hue kept, now 4.54:1
      good: "#327d22",
      warn: "#df8e1d",
    },
    syntax: {
      fg: "#4c4f69",
      // official #7c7f93 is 3.49:1; lightness 53.1% -> 46.1%, hue kept, now 4.51:1
      comment: "#6a6d81",
      keyword: "#8839ef",
      // official #df8e1d is 2.31:1; lightness 49.4% -> 33.9%, hue kept, now 4.56:1
      chip: "#996114",
      // official #fe640b is 2.64:1; lightness 52.0% -> 37.5%, hue kept, now 4.57:1
      number: "#be4601",
      // official #40a02b is 2.96:1; lightness 39.8% -> 31.1%, hue kept, now 4.54:1
      string: "#327d22",
      operator: "#04a5e5",
      delimiter: "#7c7f93",
      annotation: "#df8e1d",
      invalid: "#d20f39",
    },
    editor: {
      background: "#eff1f5",
      lineHighlight: "#dfe1e7",
      selection: "#d2d5dd",
      lineNumber: "#8c8fa1",
      lineNumberActive: "#7287fd",
      cursor: "#dc8a78",
    },
    // rainbow[1] official #fe640b is 2.64:1; lightness 52.0% -> 47.5%, hue kept, now 3.01:1
    // rainbow[2] official #df8e1d is 2.31:1; lightness 49.4% -> 42.9%, hue kept, now 3.02:1
    // rainbow[3] official #40a02b is 2.96:1; lightness 39.8% -> 39.3%, hue kept, now 3.03:1
    rainbow: ["#d20f39", "#f15901", "#c27b19", "#3f9e2a", "#1e66f5", "#8839ef"],
    source: "https://github.com/catppuccin/palette/blob/main/palette.json",
  },
  {
    id: "catppuccin-mocha",
    name: "Mocha",
    family: "catppuccin",
    dark: true,
    // Derived: lineHighlight = text at 10% on base, selection = overlay2 at 25% on base (style guide opacities, pre-blended).
    ui: {
      paper: "#181825",
      panel: "#1e1e2e",
      ink: "#cdd6f4",
      ink2: "#a6adc8",
      ink3: "#7f849c",
      hair: "#45475a",
      hair2: "#313244",
      accent: "#cba6f7",
      bad: "#f38ba8",
      good: "#a6e3a1",
      warn: "#f9e2af",
    },
    syntax: {
      fg: "#cdd6f4",
      comment: "#9399b2",
      keyword: "#cba6f7",
      chip: "#f9e2af",
      number: "#fab387",
      string: "#a6e3a1",
      operator: "#89dceb",
      delimiter: "#9399b2",
      annotation: "#f9e2af",
      invalid: "#f38ba8",
    },
    editor: {
      background: "#1e1e2e",
      lineHighlight: "#303042",
      selection: "#3b3d4f",
      lineNumber: "#7f849c",
      lineNumberActive: "#b4befe",
      cursor: "#f5e0dc",
    },
    rainbow: ["#f38ba8", "#fab387", "#f9e2af", "#a6e3a1", "#89b4fa", "#cba6f7"],
    source: "https://github.com/catppuccin/palette/blob/main/palette.json",
  },
  {
    id: "catppuccin-macchiato",
    name: "Macchiato",
    family: "catppuccin",
    dark: true,
    // Derived: lineHighlight = text at 10% on base, selection = overlay2 at 25% on base (style guide opacities, pre-blended).
    ui: {
      paper: "#1e2030",
      panel: "#24273a",
      ink: "#cad3f5",
      ink2: "#a5adcb",
      ink3: "#8087a2",
      hair: "#494d64",
      hair2: "#363a4f",
      accent: "#c6a0f6",
      bad: "#ed8796",
      good: "#a6da95",
      warn: "#eed49f",
    },
    syntax: {
      fg: "#cad3f5",
      comment: "#939ab7",
      keyword: "#c6a0f6",
      chip: "#eed49f",
      number: "#f5a97f",
      string: "#a6da95",
      operator: "#91d7e3",
      delimiter: "#939ab7",
      annotation: "#eed49f",
      invalid: "#ed8796",
    },
    editor: {
      background: "#24273a",
      lineHighlight: "#35384d",
      selection: "#404459",
      lineNumber: "#8087a2",
      lineNumberActive: "#b7bdf8",
      cursor: "#f4dbd6",
    },
    rainbow: ["#ed8796", "#f5a97f", "#eed49f", "#a6da95", "#8aadf4", "#c6a0f6"],
    source: "https://github.com/catppuccin/palette/blob/main/palette.json",
  },
  {
    id: "catppuccin-frappe",
    name: "Frappé",
    family: "catppuccin",
    dark: true,
    // Derived: lineHighlight = text at 10% on base, selection = overlay2 at 25% on base (style guide opacities, pre-blended).
    ui: {
      paper: "#292c3c",
      panel: "#303446",
      ink: "#c6d0f5",
      ink2: "#a5adce",
      ink3: "#838ba7",
      hair: "#51576d",
      hair2: "#414559",
      accent: "#ca9ee6",
      bad: "#e78284",
      good: "#a6d189",
      warn: "#e5c890",
    },
    syntax: {
      fg: "#c6d0f5",
      comment: "#949cbb",
      keyword: "#ca9ee6",
      chip: "#e5c890",
      number: "#ef9f76",
      string: "#a6d189",
      operator: "#99d1db",
      delimiter: "#949cbb",
      annotation: "#e5c890",
      invalid: "#e78284",
    },
    editor: {
      background: "#303446",
      lineHighlight: "#3f4458",
      selection: "#494e63",
      lineNumber: "#838ba7",
      lineNumberActive: "#babbf1",
      cursor: "#f2d5cf",
    },
    rainbow: ["#e78284", "#ef9f76", "#e5c890", "#a6d189", "#8caaee", "#ca9ee6"],
    source: "https://github.com/catppuccin/palette/blob/main/palette.json",
  },
  {
    id: "dracula",
    name: "Dracula",
    family: "dracula",
    dark: true,
    ui: {
      paper: "#21222c",
      panel: "#282a36",
      ink: "#f8f8f2",
      // official #6272a4 is 3.03:1; lightness 51.4% -> 61.6%, hue kept, now 4.50:1
      ink2: "#8390b7",
      ink3: "#6272a4",
      hair: "#44475a",
      hair2: "#343746",
      accent: "#bd93f9",
      bad: "#ff5555",
      good: "#50fa7b",
      warn: "#ffb86c",
    },
    syntax: {
      fg: "#f8f8f2",
      // official #6272a4 is 3.03:1; lightness 51.4% -> 61.6%, hue kept, now 4.50:1
      comment: "#8390b7",
      keyword: "#ff79c6",
      chip: "#8be9fd",
      number: "#ffb86c",
      string: "#f1fa8c",
      operator: "#ff79c6",
      delimiter: "#f8f8f2",
      annotation: "#50fa7b",
      invalid: "#ff5555",
    },
    editor: {
      background: "#282a36",
      lineHighlight: "#353747",
      selection: "#44475a",
      lineNumber: "#6272a4",
      lineNumberActive: "#f8f8f2",
      cursor: "#f8f8f2",
    },
    rainbow: ["#ff5555", "#ffb86c", "#f1fa8c", "#50fa7b", "#8be9fd", "#bd93f9"],
    source: "https://draculatheme.com/spec",
  },
  {
    id: "dracula-alucard",
    name: "Alucard",
    family: "dracula",
    dark: false,
    ui: {
      paper: "#ece9df",
      panel: "#fffbeb",
      ink: "#1f1f1f",
      ink2: "#6c664b",
      ink3: "#6c664b",
      hair: "#cfcfde",
      hair2: "#dedccf",
      accent: "#644ac9",
      bad: "#cb3a2a",
      good: "#14710a",
      warn: "#a34d14",
    },
    syntax: {
      fg: "#1f1f1f",
      comment: "#6c664b",
      keyword: "#a3144d",
      chip: "#036a96",
      number: "#a34d14",
      string: "#846e15",
      operator: "#a3144d",
      delimiter: "#1f1f1f",
      annotation: "#14710a",
      invalid: "#cb3a2a",
    },
    editor: {
      background: "#fffbeb",
      lineHighlight: "#e2deca",
      selection: "#cfcfde",
      lineNumber: "#6c664b",
      lineNumberActive: "#1f1f1f",
      cursor: "#1f1f1f",
    },
    rainbow: ["#cb3a2a", "#a34d14", "#846e15", "#14710a", "#036a96", "#644ac9"],
    source: "https://draculatheme.com/spec",
  },
  {
    id: "nord",
    name: "Nord",
    family: "nord",
    dark: true,
    // No ground darker than nord0 exists, so paper = nord1 (sidebar tone) and panel = nord0 (editor), as in Nord's own editor ports.
    ui: {
      paper: "#3b4252",
      panel: "#2e3440",
      ink: "#eceff4",
      ink2: "#d8dee9",
      // official #4c566a is 1.69:1; lightness 35.7% -> 51.7%, hue kept, now 3.01:1
      ink3: "#6f7d98",
      hair: "#4c566a",
      hair2: "#434c5e",
      accent: "#88c0d0",
      // official #bf616a is 3.05:1; lightness 56.5% -> 67.2%, hue kept, now 4.50:1
      bad: "#cf888f",
      good: "#a3be8c",
      warn: "#ebcb8b",
    },
    syntax: {
      fg: "#d8dee9",
      // official #4c566a is 1.69:1; lightness 35.7% -> 63.2%, hue kept, now 4.53:1
      comment: "#929cb1",
      keyword: "#81a1c1",
      chip: "#8fbcbb",
      // official #b48ead is 4.41:1; lightness 63.1% -> 63.9%, hue kept, now 4.52:1
      number: "#b690af",
      string: "#a3be8c",
      operator: "#81a1c1",
      delimiter: "#eceff4",
      annotation: "#d08770",
      invalid: "#bf616a",
    },
    editor: {
      background: "#2e3440",
      lineHighlight: "#3b4252",
      selection: "#434c5e",
      lineNumber: "#4c566a",
      lineNumberActive: "#d8dee9",
      cursor: "#d8dee9",
    },
    rainbow: ["#bf616a", "#d08770", "#ebcb8b", "#a3be8c", "#88c0d0", "#b48ead"],
    source: "https://github.com/nordtheme/nord/blob/develop/src/nord.css",
  },
  {
    id: "gruvbox-dark",
    name: "Dark",
    family: "gruvbox",
    dark: true,
    ui: {
      paper: "#1d2021",
      panel: "#282828",
      ink: "#ebdbb2",
      ink2: "#a89984",
      ink3: "#7c6f64",
      hair: "#504945",
      hair2: "#3c3836",
      accent: "#fe8019",
      // official #fb4934 is 4.29:1; lightness 59.4% -> 61.7%, hue kept, now 4.50:1
      bad: "#fb533f",
      good: "#b8bb26",
      warn: "#fabd2f",
    },
    syntax: {
      fg: "#ebdbb2",
      // official #928374 is 4.02:1; lightness 51.4% -> 54.9%, hue kept, now 4.51:1
      comment: "#9a8c7e",
      // official #fb4934 is 4.29:1; lightness 59.4% -> 61.7%, hue kept, now 4.50:1
      keyword: "#fb533f",
      chip: "#fabd2f",
      number: "#d3869b",
      string: "#b8bb26",
      operator: "#ebdbb2",
      delimiter: "#a89984",
      annotation: "#8ec07c",
      invalid: "#fb4934",
    },
    editor: {
      background: "#282828",
      lineHighlight: "#3c3836",
      selection: "#504945",
      lineNumber: "#7c6f64",
      lineNumberActive: "#fabd2f",
      cursor: "#ebdbb2",
    },
    rainbow: ["#fb4934", "#fe8019", "#fabd2f", "#b8bb26", "#83a598", "#d3869b"],
    source: "https://github.com/morhetz/gruvbox/blob/master/colors/gruvbox.vim",
  },
  {
    id: "gruvbox-light",
    name: "Light",
    family: "gruvbox",
    dark: false,
    ui: {
      paper: "#f2e5bc",
      panel: "#fbf1c7",
      ink: "#3c3836",
      // official #7c6f64 is 4.29:1; lightness 43.9% -> 42.4%, hue kept, now 4.54:1
      ink2: "#786b61",
      // official #a89984 is 2.45:1; lightness 58.8% -> 52.1%, hue kept, now 3.02:1
      ink3: "#9a8870",
      hair: "#d5c4a1",
      hair2: "#ebdbb2",
      accent: "#af3a03",
      bad: "#9d0006",
      // official #79740e is 4.29:1; lightness 26.5% -> 25.5%, hue kept, now 4.55:1
      good: "#74700d",
      warn: "#b57614",
    },
    syntax: {
      fg: "#3c3836",
      // official #928374 is 3.24:1; lightness 51.4% -> 42.1%, hue kept, now 4.56:1
      comment: "#786b5e",
      keyword: "#9d0006",
      // official #b57614 is 3.33:1; lightness 39.4% -> 32.9%, hue kept, now 4.50:1
      chip: "#976311",
      number: "#8f3f71",
      // official #79740e is 4.29:1; lightness 26.5% -> 25.5%, hue kept, now 4.55:1
      string: "#74700d",
      operator: "#3c3836",
      delimiter: "#7c6f64",
      annotation: "#427b58",
      invalid: "#9d0006",
    },
    editor: {
      background: "#fbf1c7",
      lineHighlight: "#ebdbb2",
      selection: "#d5c4a1",
      lineNumber: "#a89984",
      lineNumberActive: "#b57614",
      cursor: "#3c3836",
    },
    rainbow: ["#9d0006", "#af3a03", "#b57614", "#79740e", "#076678", "#8f3f71"],
    source: "https://github.com/morhetz/gruvbox/blob/master/colors/gruvbox.vim",
  },
  {
    id: "solarized-light",
    name: "Light",
    family: "solarized",
    dark: false,
    // ink uses base02 (light) / base2 (dark), Solarized's highlight-background tones; body base00/base0 and emphasis base01/base1 cannot reach 7:1.
    // Derived: hair2 = hair at 40% on panel and selection = base1/base01 at 30% on panel (pre-blended; Solarized's Visual is base1/base01 in reverse video, and base2/base02 alone would equal paper and the cursor line).
    ui: {
      paper: "#eee8d5",
      panel: "#fdf6e3",
      ink: "#073642",
      ink2: "#586e75",
      // official #93a1a1 is 2.48:1; lightness 60.4% -> 54.1%, hue kept, now 3.01:1
      ink3: "#829292",
      hair: "#93a1a1",
      hair2: "#d3d4c9",
      accent: "#cb4b16",
      // official #dc322f is 4.29:1; lightness 52.4% -> 50.1%, hue kept, now 4.52:1
      bad: "#da2825",
      // official #859900 is 2.97:1; lightness 30.0% -> 23.5%, hue kept, now 4.55:1
      good: "#687800",
      warn: "#b58900",
    },
    syntax: {
      // official #657b83 is 4.13:1; lightness 45.5% -> 43.0%, hue kept, now 4.55:1
      fg: "#5f747c",
      // official #93a1a1 is 2.48:1; lightness 60.4% -> 42.6%, hue kept, now 4.52:1
      comment: "#657474",
      // official #859900 is 2.97:1; lightness 30.0% -> 23.5%, hue kept, now 4.55:1
      keyword: "#687800",
      // official #b58900 is 2.98:1; lightness 35.5% -> 28.0%, hue kept, now 4.51:1
      chip: "#8f6c00",
      // official #2aa198 is 2.93:1; lightness 39.8% -> 31.1%, hue kept, now 4.51:1
      number: "#217e77",
      // official #2aa198 is 2.93:1; lightness 39.8% -> 31.1%, hue kept, now 4.51:1
      string: "#217e77",
      operator: "#859900",
      delimiter: "#586e75",
      annotation: "#cb4b16",
      invalid: "#dc322f",
    },
    editor: {
      background: "#fdf6e3",
      lineHighlight: "#eee8d5",
      selection: "#ddddcf",
      lineNumber: "#93a1a1",
      lineNumberActive: "#586e75",
      cursor: "#657b83",
    },
    // rainbow[2] official #b58900 is 2.98:1; lightness 35.5% -> 35.2%, hue kept, now 3.01:1
    // rainbow[3] official #859900 is 2.97:1; lightness 30.0% -> 29.8%, hue kept, now 3.01:1
    rainbow: ["#dc322f", "#cb4b16", "#b48800", "#849800", "#268bd2", "#6c71c4"],
    source: "https://github.com/altercation/solarized/blob/master/README.md",
  },
  {
    id: "solarized-dark",
    name: "Dark",
    family: "solarized",
    dark: true,
    // ink uses base02 (light) / base2 (dark), Solarized's highlight-background tones; body base00/base0 and emphasis base01/base1 cannot reach 7:1. paper = base02, panel = base03 (editor).
    // Derived: hair2 = hair at 40% on panel and selection = base1/base01 at 30% on panel (pre-blended; Solarized's Visual is base1/base01 in reverse video, and base2/base02 alone would equal paper and the cursor line).
    ui: {
      paper: "#073642",
      panel: "#002b36",
      ink: "#eee8d5",
      ink2: "#93a1a1",
      // official #586e75 is 2.79:1; lightness 40.2% -> 42.4%, hue kept, now 3.04:1
      ink3: "#5d747c",
      hair: "#586e75",
      hair2: "#23464f",
      accent: "#cb4b16",
      // official #dc322f is 3.25:1; lightness 52.4% -> 64.1%, hue kept, now 4.55:1
      bad: "#e56562",
      good: "#859900",
      warn: "#b58900",
    },
    syntax: {
      fg: "#839496",
      // official #586e75 is 2.79:1; lightness 40.2% -> 53.7%, hue kept, now 4.56:1
      comment: "#78929a",
      keyword: "#859900",
      chip: "#b58900",
      number: "#2aa198",
      string: "#2aa198",
      operator: "#859900",
      delimiter: "#93a1a1",
      annotation: "#cb4b16",
      invalid: "#dc322f",
    },
    editor: {
      background: "#002b36",
      lineHighlight: "#073642",
      selection: "#1a3f49",
      lineNumber: "#586e75",
      lineNumberActive: "#93a1a1",
      cursor: "#839496",
    },
    rainbow: ["#dc322f", "#cb4b16", "#b58900", "#859900", "#268bd2", "#6c71c4"],
    source: "https://github.com/altercation/solarized/blob/master/README.md",
  },
  {
    id: "rosepine-dawn",
    name: "Dawn",
    family: "rosepine",
    dark: false,
    // Rosé Pine has no green; good = pine and the rainbow uses pine in the green slot. paper = base, panel = surface (one step up) so the editor sits on surface; lineHighlight = overlay.
    // text #464261 comes from palette.json (current; also rose-pine/neovim palette.lua), not dist/index.js, which still has the older #575279 (6.66:1 on base, below 7:1). highlightLow/Med/High come from dist/index.js, as palette.json omits them.
    ui: {
      paper: "#faf4ed",
      panel: "#fffaf3",
      ink: "#464261",
      // official #797593 is 4.23:1; lightness 51.8% -> 50.0%, hue kept, now 4.54:1
      ink2: "#74708f",
      // official #9893a5 is 2.87:1; lightness 61.2% -> 59.7%, hue kept, now 3.01:1
      ink3: "#948fa2",
      hair: "#cecacd",
      hair2: "#dfdad9",
      accent: "#d7827e",
      // official #b4637a is 4.04:1; lightness 54.7% -> 51.7%, hue kept, now 4.50:1
      bad: "#af5971",
      good: "#286983",
      warn: "#ea9d34",
    },
    syntax: {
      fg: "#464261",
      // official #9893a5 is 2.87:1; lightness 61.2% -> 48.4%, hue kept, now 4.56:1
      comment: "#767087",
      keyword: "#286983",
      // official #56949f is 3.30:1; lightness 48.0% -> 40.0%, hue kept, now 4.55:1
      chip: "#487b85",
      // official #ea9d34 is 2.16:1; lightness 56.1% -> 35.6%, hue kept, now 4.51:1
      number: "#a46611",
      // official #ea9d34 is 2.16:1; lightness 56.1% -> 35.6%, hue kept, now 4.51:1
      string: "#a46611",
      operator: "#797593",
      delimiter: "#797593",
      annotation: "#907aa9",
      invalid: "#b4637a",
    },
    editor: {
      background: "#fffaf3",
      lineHighlight: "#f2e9e1",
      selection: "#dfdad9",
      lineNumber: "#9893a5",
      lineNumberActive: "#464261",
      cursor: "#9893a5",
    },
    // rainbow[1] official #d7827e is 2.74:1; lightness 66.9% -> 64.1%, hue kept, now 3.00:1
    // rainbow[2] official #ea9d34 is 2.16:1; lightness 56.1% -> 44.6%, hue kept, now 3.01:1
    rainbow: ["#b4637a", "#d47873", "#ce8015", "#286983", "#56949f", "#907aa9"],
    source: "https://github.com/rose-pine/palette/blob/main/dist/index.js",
  },
  {
    id: "rosepine",
    name: "Rosé Pine",
    family: "rosepine",
    dark: true,
    // Rosé Pine has no green; good = pine and the rainbow uses pine in the green slot. paper = base, panel = surface (one step up) so the editor sits on surface; lineHighlight = overlay.
    ui: {
      paper: "#191724",
      panel: "#1f1d2e",
      ink: "#e0def4",
      ink2: "#908caa",
      ink3: "#6e6a86",
      hair: "#524f67",
      hair2: "#403d52",
      accent: "#ebbcba",
      bad: "#eb6f92",
      // official #31748f is 3.16:1; lightness 37.6% -> 46.4%, hue kept, now 4.51:1
      good: "#3c8fb0",
      warn: "#f6c177",
    },
    syntax: {
      fg: "#e0def4",
      // official #6e6a86 is 3.20:1; lightness 47.1% -> 56.3%, hue kept, now 4.51:1
      comment: "#86839d",
      // official #31748f is 3.16:1; lightness 37.6% -> 46.4%, hue kept, now 4.51:1
      keyword: "#3c8fb0",
      chip: "#9ccfd8",
      number: "#f6c177",
      string: "#f6c177",
      operator: "#908caa",
      delimiter: "#908caa",
      annotation: "#c4a7e7",
      invalid: "#eb6f92",
    },
    editor: {
      background: "#1f1d2e",
      lineHighlight: "#26233a",
      selection: "#403d52",
      lineNumber: "#6e6a86",
      lineNumberActive: "#e0def4",
      cursor: "#6e6a86",
    },
    rainbow: ["#eb6f92", "#ebbcba", "#f6c177", "#31748f", "#9ccfd8", "#c4a7e7"],
    source: "https://github.com/rose-pine/palette/blob/main/dist/index.js",
  },
  {
    id: "rosepine-moon",
    name: "Moon",
    family: "rosepine",
    dark: true,
    // Rosé Pine has no green; good = pine and the rainbow uses pine in the green slot. paper = base, panel = surface (one step up) so the editor sits on surface; lineHighlight = overlay.
    ui: {
      paper: "#232136",
      panel: "#2a273f",
      ink: "#e0def4",
      // official #908caa is 4.46:1; lightness 60.8% -> 61.0%, hue kept, now 4.52:1
      ink2: "#918dab",
      // official #6e6a86 is 2.79:1; lightness 47.1% -> 49.1%, hue kept, now 3.00:1
      ink3: "#736f8c",
      hair: "#56526e",
      hair2: "#44415a",
      accent: "#ea9a97",
      bad: "#eb6f92",
      // official #3e8fb0 is 3.94:1; lightness 46.7% -> 50.2%, hue kept, now 4.52:1
      good: "#439abd",
      warn: "#f6c177",
    },
    syntax: {
      fg: "#e0def4",
      // official #6e6a86 is 2.79:1; lightness 47.1% -> 60.3%, hue kept, now 4.54:1
      comment: "#918ea6",
      // official #3e8fb0 is 3.94:1; lightness 46.7% -> 50.2%, hue kept, now 4.52:1
      keyword: "#439abd",
      chip: "#9ccfd8",
      number: "#f6c177",
      string: "#f6c177",
      operator: "#908caa",
      delimiter: "#908caa",
      annotation: "#c4a7e7",
      invalid: "#eb6f92",
    },
    editor: {
      background: "#2a273f",
      lineHighlight: "#393552",
      selection: "#44415a",
      lineNumber: "#6e6a86",
      lineNumberActive: "#e0def4",
      cursor: "#6e6a86",
    },
    rainbow: ["#eb6f92", "#ea9a97", "#f6c177", "#3e8fb0", "#9ccfd8", "#c4a7e7"],
    source: "https://github.com/rose-pine/palette/blob/main/dist/index.js",
  },
  {
    id: "tokyonight-day",
    name: "Day",
    family: "tokyonight",
    dark: false,
    ui: {
      paper: "#d0d5e3",
      panel: "#e1e2e7",
      // official #3760bf is 3.99:1; lightness 48.2% -> 30.7%, hue kept, now 7.08:1
      ink: "#233d7a",
      // official #6172b0 is 3.57:1; lightness 53.5% -> 47.3%, hue kept, now 4.51:1
      ink2: "#5062a1",
      ink3: "#68709a",
      hair: "#a8aecb",
      hair2: "#c4c8da",
      accent: "#2e7de9",
      // official #c64343 is 3.79:1; lightness 52.0% -> 46.5%, hue kept, now 4.52:1
      bad: "#b63737",
      // official #587539 is 4.04:1; lightness 34.1% -> 31.9%, hue kept, now 4.51:1
      good: "#526d35",
      warn: "#8c6c3e",
    },
    syntax: {
      fg: "#3760bf",
      // official #848cb5 is 2.54:1; lightness 61.4% -> 46.4%, hue kept, now 4.51:1
      comment: "#596294",
      // official #9854f1 is 3.33:1; lightness 63.7% -> 56.0%, hue kept, now 4.52:1
      keyword: "#822fee",
      // official #188092 is 3.57:1; lightness 33.3% -> 28.8%, hue kept, now 4.50:1
      chip: "#156f7e",
      // official #b15c00 is 3.69:1; lightness 34.7% -> 30.5%, hue kept, now 4.55:1
      number: "#9b5100",
      // official #587539 is 4.04:1; lightness 34.1% -> 31.9%, hue kept, now 4.51:1
      string: "#526d35",
      operator: "#006a83",
      delimiter: "#6172b0",
      annotation: "#8c6c3e",
      invalid: "#c64343",
    },
    editor: {
      background: "#e1e2e7",
      lineHighlight: "#c4c8da",
      selection: "#b7c1e3",
      lineNumber: "#a8aecb",
      lineNumberActive: "#68709a",
      cursor: "#3760bf",
    },
    rainbow: ["#f52a65", "#b15c00", "#8c6c3e", "#587539", "#2e7de9", "#9854f1"],
    source:
      "https://github.com/folke/tokyonight.nvim/blob/main/extras/lua/tokyonight_day.lua",
  },
  {
    id: "tokyonight-night",
    name: "Night",
    family: "tokyonight",
    dark: true,
    ui: {
      paper: "#16161e",
      panel: "#1a1b26",
      ink: "#c0caf5",
      ink2: "#a9b1d6",
      ink3: "#737aa2",
      hair: "#3b4261",
      hair2: "#292e42",
      accent: "#7aa2f7",
      // official #db4b4b is 4.17:1; lightness 57.6% -> 60.1%, hue kept, now 4.51:1
      bad: "#dd5656",
      good: "#9ece6a",
      warn: "#e0af68",
    },
    syntax: {
      fg: "#c0caf5",
      // official #565f89 is 2.76:1; lightness 43.7% -> 57.2%, hue kept, now 4.55:1
      comment: "#7982ab",
      keyword: "#bb9af7",
      chip: "#2ac3de",
      number: "#ff9e64",
      string: "#9ece6a",
      operator: "#89ddff",
      delimiter: "#a9b1d6",
      annotation: "#e0af68",
      invalid: "#db4b4b",
    },
    editor: {
      background: "#1a1b26",
      lineHighlight: "#292e42",
      selection: "#283457",
      lineNumber: "#3b4261",
      lineNumberActive: "#737aa2",
      cursor: "#c0caf5",
    },
    rainbow: ["#f7768e", "#ff9e64", "#e0af68", "#9ece6a", "#7aa2f7", "#bb9af7"],
    source:
      "https://github.com/folke/tokyonight.nvim/blob/main/extras/lua/tokyonight_night.lua",
  },
  {
    id: "tokyonight-storm",
    name: "Storm",
    family: "tokyonight",
    dark: true,
    ui: {
      paper: "#1f2335",
      panel: "#24283b",
      ink: "#c0caf5",
      ink2: "#a9b1d6",
      ink3: "#737aa2",
      hair: "#3b4261",
      hair2: "#292e42",
      accent: "#7aa2f7",
      // official #db4b4b is 3.55:1; lightness 57.6% -> 65.1%, hue kept, now 4.52:1
      bad: "#e16b6b",
      good: "#9ece6a",
      warn: "#e0af68",
    },
    syntax: {
      fg: "#c0caf5",
      // official #565f89 is 2.35:1; lightness 43.7% -> 61.5%, hue kept, now 4.53:1
      comment: "#868eb3",
      keyword: "#bb9af7",
      chip: "#2ac3de",
      number: "#ff9e64",
      string: "#9ece6a",
      operator: "#89ddff",
      delimiter: "#a9b1d6",
      annotation: "#e0af68",
      invalid: "#db4b4b",
    },
    editor: {
      background: "#24283b",
      lineHighlight: "#292e42",
      selection: "#2e3c64",
      lineNumber: "#3b4261",
      lineNumberActive: "#737aa2",
      cursor: "#c0caf5",
    },
    rainbow: ["#f7768e", "#ff9e64", "#e0af68", "#9ece6a", "#7aa2f7", "#bb9af7"],
    source:
      "https://github.com/folke/tokyonight.nvim/blob/main/extras/lua/tokyonight_storm.lua",
  },
  {
    id: "one-dark",
    name: "Dark",
    family: "one",
    dark: true,
    // Derived: computed from Atom's Less formulas: paper = level-3 (bg darken 3%), hair = @ui-border (ui-lightness * 0.6), hair2 = @background-color-highlight (bg lighten 4%) from one-dark-ui/ui-variables*.less; selection = bg lighten 10%, lineHighlight = hsla(220,100%,80%,.04) pre-blended on bg, lineNumber = fg darken 26%, cursor = @syntax-accent from one-dark-syntax/syntax-variables.less + colors.less.
    ui: {
      paper: "#21252b",
      panel: "#282c34",
      // official #abb2bf is 6.57:1; lightness 71.0% -> 73.2%, hue kept, now 7.03:1
      ink: "#b2b8c4",
      // official #828997 is 3.98:1; lightness 55.1% -> 58.8%, hue kept, now 4.53:1
      ink2: "#8c93a0",
      // official #5c6370 is 2.32:1; lightness 40.0% -> 47.3%, hue kept, now 3.02:1
      ink3: "#6d7584",
      hair: "#181a1f",
      hair2: "#31363f",
      accent: "#61afef",
      // official #e06c75 is 4.38:1; lightness 65.1% -> 66.1%, hue kept, now 4.53:1
      bad: "#e17079",
      good: "#98c379",
      warn: "#e5c07b",
    },
    syntax: {
      fg: "#abb2bf",
      // official #5c6370 is 2.32:1; lightness 40.0% -> 58.8%, hue kept, now 4.53:1
      comment: "#8c93a0",
      keyword: "#c678dd",
      chip: "#e5c07b",
      number: "#d19a66",
      string: "#98c379",
      operator: "#56b6c2",
      delimiter: "#abb2bf",
      annotation: "#61afef",
      invalid: "#e06c75",
    },
    editor: {
      background: "#282c34",
      lineHighlight: "#2d323c",
      selection: "#3e4451",
      lineNumber: "#636d83",
      lineNumberActive: "#abb2bf",
      cursor: "#528bff",
    },
    rainbow: ["#e06c75", "#d19a66", "#e5c07b", "#98c379", "#61afef", "#c678dd"],
    source:
      "https://github.com/atom/atom/blob/master/packages/one-dark-syntax/styles/colors.less",
  },
  {
    id: "one-light",
    name: "Light",
    family: "one",
    dark: false,
    // Derived: computed from Atom's Less formulas: paper = level-3 (bg darken 6%), hair = @ui-border (level-3 darken 6%), hair2 = @background-color-highlight (level-3 darken 2%) from one-light-ui/ui-variables*.less; selection = bg darken 8%, lineHighlight = fg at 5% pre-blended on bg, lineNumber = bg darken 36%, cursor = @syntax-accent from one-light-syntax/syntax-variables.less + colors.less. Rainbow uses red 2 (344), red 1 (5) and orange (35) for its first three slots, as One Light has no separate yellow.
    ui: {
      paper: "#eaeaeb",
      panel: "#fafafa",
      ink: "#383a42",
      ink2: "#696c77",
      // official #a0a1a7 is 2.47:1; lightness 64.1% -> 58.1%, hue kept, now 3.01:1
      ink3: "#909198",
      hair: "#dbdbdc",
      hair2: "#e5e5e6",
      accent: "#4078f2",
      bad: "#ca1243",
      // official #50a14f is 3.07:1; lightness 47.1% -> 37.8%, hue kept, now 4.54:1
      good: "#40813f",
      warn: "#b76b01",
    },
    syntax: {
      fg: "#383a42",
      // official #a0a1a7 is 2.47:1; lightness 64.1% -> 46.4%, hue kept, now 4.52:1
      comment: "#72737b",
      keyword: "#a626a4",
      // official #b76b01 is 3.93:1; lightness 36.1% -> 33.1%, hue kept, now 4.56:1
      chip: "#a86201",
      // official #cb7701 is 3.26:1; lightness 40.0% -> 33.0%, hue kept, now 4.58:1
      number: "#a76201",
      // official #50a14f is 3.07:1; lightness 47.1% -> 37.8%, hue kept, now 4.54:1
      string: "#40813f",
      operator: "#0184bc",
      delimiter: "#383a42",
      annotation: "#4078f2",
      invalid: "#ca1243",
    },
    editor: {
      background: "#fafafa",
      lineHighlight: "#f0f0f1",
      selection: "#e5e5e6",
      lineNumber: "#9d9d9f",
      lineNumberActive: "#383a42",
      cursor: "#526fff",
    },
    rainbow: ["#ca1243", "#e45649", "#cb7701", "#50a14f", "#4078f2", "#a626a4"],
    source:
      "https://github.com/atom/atom/blob/master/packages/one-light-syntax/styles/colors.less",
  },
  {
    id: "everforest-light",
    name: "Light",
    family: "everforest",
    dark: false,
    ui: {
      paper: "#efebd4",
      panel: "#fdf6e3",
      // official #5c6a72 is 4.66:1; lightness 40.4% -> 29.9%, hue kept, now 7.11:1
      ink: "#444e54",
      // official #829181 is 3.08:1; lightness 53.7% -> 43.0%, hue kept, now 4.51:1
      ink2: "#677566",
      // official #a6b0a0 is 2.08:1; lightness 65.9% -> 53.4%, hue kept, now 3.01:1
      ink3: "#85937d",
      hair: "#bdc3af",
      hair2: "#e6e2cc",
      accent: "#8da101",
      // official #f85552 is 3.04:1; lightness 64.7% -> 46.2%, hue kept, now 4.53:1
      bad: "#e20d09",
      // official #8da101 is 2.69:1; lightness 31.8% -> 23.8%, hue kept, now 4.54:1
      good: "#697801",
      warn: "#dfa000",
    },
    syntax: {
      fg: "#5c6a72",
      // official #939f91 is 2.56:1; lightness 59.6% -> 42.9%, hue kept, now 4.50:1
      comment: "#687566",
      // official #f85552 is 3.04:1; lightness 64.7% -> 46.2%, hue kept, now 4.53:1
      keyword: "#e20d09",
      // official #dfa000 is 2.12:1; lightness 43.7% -> 29.0%, hue kept, now 4.51:1
      chip: "#946a00",
      // official #df69ba is 2.83:1; lightness 64.3% -> 48.1%, hue kept, now 4.52:1
      number: "#ca2b98",
      // official #8da101 is 2.69:1; lightness 31.8% -> 23.8%, hue kept, now 4.54:1
      string: "#697801",
      operator: "#f57d26",
      delimiter: "#939f91",
      annotation: "#df69ba",
      invalid: "#f85552",
    },
    editor: {
      background: "#fdf6e3",
      lineHighlight: "#f4f0d9",
      selection: "#eaedc8",
      lineNumber: "#a6b0a0",
      lineNumberActive: "#829181",
      cursor: "#5c6a72",
    },
    // rainbow[1] official #f57d26 is 2.48:1; lightness 55.5% -> 47.7%, hue kept, now 3.02:1
    // rainbow[2] official #dfa000 is 2.12:1; lightness 43.7% -> 36.5%, hue kept, now 3.02:1
    // rainbow[3] official #8da101 is 2.69:1; lightness 31.8% -> 30.0%, hue kept, now 3.00:1
    // rainbow[5] official #df69ba is 2.83:1; lightness 64.3% -> 62.3%, hue kept, now 3.01:1
    rainbow: ["#f85552", "#e9680b", "#ba8500", "#859801", "#3a94c5", "#dd61b6"],
    source: "https://github.com/sainnhe/everforest/blob/master/palette.md",
  },
  {
    id: "everforest-dark",
    name: "Dark",
    family: "everforest",
    dark: true,
    ui: {
      paper: "#232a2e",
      panel: "#2d353b",
      ink: "#d3c6aa",
      ink2: "#9da9a0",
      ink3: "#7a8478",
      hair: "#4f585e",
      hair2: "#3d484d",
      accent: "#a7c080",
      bad: "#e67e80",
      good: "#a7c080",
      warn: "#dbbc7f",
    },
    syntax: {
      fg: "#d3c6aa",
      // official #859289 is 3.84:1; lightness 54.7% -> 60.0%, hue kept, now 4.54:1
      comment: "#939f97",
      keyword: "#e67e80",
      chip: "#dbbc7f",
      number: "#d699b6",
      string: "#a7c080",
      operator: "#e69875",
      delimiter: "#859289",
      annotation: "#d699b6",
      invalid: "#e67e80",
    },
    editor: {
      background: "#2d353b",
      lineHighlight: "#343f44",
      selection: "#543a48",
      lineNumber: "#7a8478",
      lineNumberActive: "#9da9a0",
      cursor: "#d3c6aa",
    },
    rainbow: ["#e67e80", "#e69875", "#dbbc7f", "#a7c080", "#7fbbb3", "#d699b6"],
    source: "https://github.com/sainnhe/everforest/blob/master/palette.md",
  },
  {
    id: "kanagawa-lotus",
    name: "Lotus",
    family: "kanagawa",
    dark: false,
    // Roles from themes.lua (lotus): paper = ui.bg_m3, panel = ui.bg, ink2 = ui.special, ink3/lineNumber = ui.nontext, hair = bg_p2, hair2 = bg_p1, chip = syn.fun, annotation = syn.preproc, lineNumberActive = diag.warning (CursorLineNr).
    ui: {
      paper: "#d5cea3",
      panel: "#f2ecbc",
      // official #545464 is 4.66:1; lightness 36.1% -> 25.1%, hue kept, now 7.04:1
      ink: "#3a3a46",
      // official #766b90 is 4.09:1; lightness 49.2% -> 46.2%, hue kept, now 4.55:1
      ink2: "#6f6487",
      // official #a09cac is 2.23:1; lightness 64.3% -> 55.8%, hue kept, now 3.01:1
      ink3: "#898498",
      hair: "#e4d794",
      hair2: "#e7dba0",
      accent: "#4d699b",
      // official #e82424 is 3.72:1; lightness 52.5% -> 45.5%, hue kept, now 4.53:1
      bad: "#d21616",
      // official #6f894e is 3.26:1; lightness 42.2% -> 34.7%, hue kept, now 4.51:1
      good: "#5b7140",
      warn: "#e98a00",
    },
    syntax: {
      fg: "#545464",
      // official #8a8980 is 2.93:1; lightness 52.2% -> 40.4%, hue kept, now 4.53:1
      comment: "#6b6a63",
      keyword: "#624c83",
      chip: "#4d699b",
      // official #b35b79 is 3.73:1; lightness 52.9% -> 47.4%, hue kept, now 4.52:1
      number: "#a54d6b",
      // official #6f894e is 3.26:1; lightness 42.2% -> 34.7%, hue kept, now 4.51:1
      string: "#5b7140",
      operator: "#836f4a",
      delimiter: "#4e8ca2",
      annotation: "#c84053",
      invalid: "#e82424",
    },
    editor: {
      background: "#f2ecbc",
      lineHighlight: "#e4d794",
      selection: "#c9cbd1",
      lineNumber: "#a09cac",
      lineNumberActive: "#e98a00",
      cursor: "#545464",
    },
    // rainbow[2] official #de9800 is 2.04:1; lightness 43.5% -> 35.3%, hue kept, now 3.03:1
    rainbow: ["#c84053", "#cc6d00", "#b47b00", "#6f894e", "#4d699b", "#624c83"],
    source:
      "https://github.com/rebelot/kanagawa.nvim/blob/master/lua/kanagawa/colors.lua",
  },
  {
    id: "kanagawa-wave",
    name: "Wave",
    family: "kanagawa",
    dark: true,
    // Roles from themes.lua (wave): paper = ui.bg_m3, panel = ui.bg, ink2 = ui.special, ink3/lineNumber = ui.nontext, hair = bg_p2, hair2 = bg_p1, chip = syn.fun, annotation = syn.preproc, lineNumberActive = diag.warning (CursorLineNr).
    ui: {
      paper: "#16161d",
      panel: "#1f1f28",
      ink: "#dcd7ba",
      ink2: "#938aa9",
      // official #54546d is 2.23:1; lightness 37.8% -> 46.3%, hue kept, now 3.00:1
      ink3: "#676785",
      hair: "#363646",
      hair2: "#2a2a37",
      accent: "#7e9cd8",
      // official #e82424 is 3.66:1; lightness 52.5% -> 61.8%, hue kept, now 4.51:1
      bad: "#ec4f4f",
      good: "#98bb6c",
      warn: "#ff9e3b",
    },
    syntax: {
      fg: "#dcd7ba",
      // official #727169 is 3.33:1; lightness 42.9% -> 51.2%, hue kept, now 4.52:1
      comment: "#88877d",
      keyword: "#957fb8",
      chip: "#7e9cd8",
      number: "#d27e99",
      string: "#98bb6c",
      operator: "#c0a36e",
      delimiter: "#9cabca",
      annotation: "#e46876",
      invalid: "#e82424",
    },
    editor: {
      background: "#1f1f28",
      lineHighlight: "#363646",
      selection: "#223249",
      lineNumber: "#54546d",
      lineNumberActive: "#ff9e3b",
      cursor: "#dcd7ba",
    },
    rainbow: ["#e46876", "#ffa066", "#e6c384", "#98bb6c", "#7e9cd8", "#957fb8"],
    source:
      "https://github.com/rebelot/kanagawa.nvim/blob/master/lua/kanagawa/colors.lua",
  },
  {
    id: "kanagawa-dragon",
    name: "Dragon",
    family: "kanagawa",
    dark: true,
    // Roles from themes.lua (dragon): paper = ui.bg_m3, panel = ui.bg, ink2 = ui.special, ink3/lineNumber = ui.nontext, hair = bg_p2, hair2 = bg_p1, chip = syn.fun, annotation = syn.preproc, lineNumberActive = diag.warning (CursorLineNr).
    ui: {
      paper: "#0d0c0c",
      panel: "#181616",
      ink: "#c5c9c5",
      ink2: "#7a8382",
      // official #625e5a is 2.80:1; lightness 36.9% -> 38.9%, hue kept, now 3.03:1
      ink3: "#67635f",
      hair: "#393836",
      hair2: "#282727",
      accent: "#8ba4b0",
      // official #e82424 is 4.04:1; lightness 52.5% -> 57.8%, hue kept, now 4.50:1
      bad: "#eb3c3c",
      good: "#98bb6c",
      warn: "#ff9e3b",
    },
    syntax: {
      fg: "#c5c9c5",
      // official #737c73 is 4.17:1; lightness 46.9% -> 49.1%, hue kept, now 4.53:1
      comment: "#798279",
      keyword: "#8992a7",
      chip: "#8ba4b0",
      number: "#a292a3",
      string: "#8a9a7b",
      operator: "#c4746e",
      delimiter: "#9e9b93",
      annotation: "#c4746e",
      invalid: "#e82424",
    },
    editor: {
      background: "#181616",
      lineHighlight: "#393836",
      selection: "#223249",
      lineNumber: "#625e5a",
      lineNumberActive: "#ff9e3b",
      cursor: "#c5c9c5",
    },
    rainbow: ["#c4746e", "#b6927b", "#c4b28a", "#8a9a7b", "#8ba4b0", "#8992a7"],
    source:
      "https://github.com/rebelot/kanagawa.nvim/blob/master/lua/kanagawa/colors.lua",
  },
  {
    id: "flexoki-light",
    name: "Light",
    family: "flexoki",
    dark: false,
    // Accents are the 600 values (Flexoki: light themes use 600, dark themes 400). Mappings table: comment = tx-3, operator/delimiter = tx-2, keyword = gr, chip = or (functions), string = cy, number = pu, annotation = ma (language features); accent = cy (links, active states); hair = ui-2, hair2 = ui.
    // Derived: selection = tx at 27% on bg (pre-blended, as in Flexoki's own VS Code theme).
    ui: {
      paper: "#f2f0e5",
      panel: "#fffcf0",
      ink: "#100f0f",
      ink2: "#6f6e69",
      // official #b7b5ac is 2.00:1; lightness 69.6% -> 55.4%, hue kept, now 3.04:1
      ink3: "#959285",
      hair: "#dad8ce",
      hair2: "#e6e4d9",
      accent: "#24837b",
      bad: "#af3029",
      // official #66800b is 4.39:1; lightness 27.3% -> 26.8%, hue kept, now 4.51:1
      good: "#647e0b",
      warn: "#bc5215",
    },
    syntax: {
      fg: "#100f0f",
      // official #b7b5ac is 2.00:1; lightness 69.6% -> 43.6%, hue kept, now 4.56:1
      comment: "#777467",
      // official #66800b is 4.39:1; lightness 27.3% -> 26.8%, hue kept, now 4.51:1
      keyword: "#647e0b",
      chip: "#bc5215",
      number: "#5e409d",
      // official #24837b is 4.43:1; lightness 32.7% -> 32.2%, hue kept, now 4.55:1
      string: "#238179",
      operator: "#6f6e69",
      delimiter: "#6f6e69",
      annotation: "#a02f6f",
      invalid: "#af3029",
    },
    editor: {
      background: "#fffcf0",
      lineHighlight: "#f2f0e5",
      selection: "#bfbdb4",
      lineNumber: "#cecdc3",
      lineNumberActive: "#100f0f",
      cursor: "#100f0f",
    },
    rainbow: ["#af3029", "#bc5215", "#ad8301", "#66800b", "#205ea6", "#5e409d"],
    source: "https://stephango.com/flexoki",
  },
  {
    id: "flexoki-dark",
    name: "Dark",
    family: "flexoki",
    dark: true,
    // Accents are the 400 values (Flexoki: light themes use 600, dark themes 400). Mappings table: comment = tx-3, operator/delimiter = tx-2, keyword = gr, chip = or (functions), string = cy, number = pu, annotation = ma (language features); accent = cy (links, active states); hair = ui-2, hair2 = ui.
    // Derived: selection = tx at 20% on bg (pre-blended, as in Flexoki's own VS Code theme).
    ui: {
      paper: "#1c1b1a",
      panel: "#100f0f",
      ink: "#cecdc3",
      ink2: "#878580",
      // official #575653 is 2.61:1; lightness 33.3% -> 37.1%, hue kept, now 3.04:1
      ink3: "#61605c",
      hair: "#343331",
      hair2: "#282726",
      accent: "#3aa99f",
      // official #d14d41 is 4.42:1; lightness 53.7% -> 54.5%, hue kept, now 4.53:1
      bad: "#d25044",
      good: "#879a39",
      warn: "#da702c",
    },
    syntax: {
      fg: "#cecdc3",
      // official #575653 is 2.61:1; lightness 33.3% -> 47.6%, hue kept, now 4.51:1
      comment: "#7c7b76",
      keyword: "#879a39",
      chip: "#da702c",
      number: "#8b7ec8",
      string: "#3aa99f",
      operator: "#878580",
      delimiter: "#878580",
      annotation: "#ce5d97",
      invalid: "#d14d41",
    },
    editor: {
      background: "#100f0f",
      lineHighlight: "#1c1b1a",
      selection: "#363533",
      lineNumber: "#403e3c",
      lineNumberActive: "#cecdc3",
      cursor: "#cecdc3",
    },
    rainbow: ["#d14d41", "#da702c", "#d0a215", "#879a39", "#4385be", "#8b7ec8"],
    source: "https://stephango.com/flexoki",
  },
  {
    id: "ayu-light",
    name: "Light",
    family: "ayu",
    dark: false,
    // Roles named after ayu-theme/ayu-colors (themes/light.yaml), values from ayu-theme/vscode-ayu (ayu-light.json); paper = surface.base, panel = surface.lift (editor), hair = ui.line, hair2 = editor.line, good = vcs.added, warn = accent (as in Ayu's editorWarning), chip = syntax.func, annotation = syntax.special.
    // Derived: Ayu's text, line number, selection, border and delimiter (punctuation.separator) colours are translucent; each is pre-blended on panel (hair on paper).
    ui: {
      paper: "#f8f9fa",
      panel: "#fcfcfc",
      // official #020a12a3 (on panel #5c6166) is 5.93:1; lightness 38.0% -> 33.8%, hue kept, now 7.01:1
      ink: "#52565b",
      // official #021a3c7a (on panel #8490a0) is 3.16:1; lightness 57.3% -> 47.3%, hue kept, now 4.50:1
      ink2: "#697688",
      // official #021a3c3d (on panel #c0c6ce) is 1.68:1; lightness 78.0% -> 58.5%, hue kept, now 3.04:1
      ink3: "#8893a2",
      hair: "#e7eaed",
      hair2: "#f0f1f3",
      accent: "#f29718",
      // official #e65050 is 3.64:1; lightness 60.8% -> 52.0%, hue kept, now 4.53:1
      bad: "#e02929",
      // official #6cbf43 is 2.23:1; lightness 50.6% -> 34.1%, hue kept, now 4.54:1
      good: "#48822c",
      warn: "#f29718",
    },
    syntax: {
      fg: "#5c6166",
      // official #adaeb1 is 2.16:1; lightness 68.6% -> 46.1%, hue kept, now 4.55:1
      comment: "#737479",
      // official #fa8532 is 2.42:1; lightness 58.8% -> 38.8%, hue kept, now 4.54:1
      keyword: "#c15305",
      // official #eba400 is 2.08:1; lightness 46.1% -> 30.3%, hue kept, now 4.51:1
      chip: "#9b6c00",
      // official #a37acc is 3.29:1; lightness 63.9% -> 56.2%, hue kept, now 4.54:1
      number: "#8f5dc1",
      // official #86b300 is 2.42:1; lightness 35.1% -> 24.8%, hue kept, now 4.53:1
      string: "#5f7f00",
      operator: "#f2a191",
      delimiter: "#8c9093",
      annotation: "#e59645",
      invalid: "#e65050",
    },
    editor: {
      background: "#fcfcfc",
      lineHighlight: "#f0f1f3",
      selection: "#d7e4f6",
      lineNumber: "#ccd1d7",
      lineNumberActive: "#9ca5b2",
      cursor: "#f29718",
    },
    // rainbow[0] official #f07171 is 2.80:1; lightness 69.2% -> 67.0%, hue kept, now 3.01:1
    // rainbow[1] official #fa8532 is 2.42:1; lightness 58.8% -> 48.8%, hue kept, now 3.01:1
    // rainbow[2] official #eba400 is 2.08:1; lightness 46.1% -> 38.1%, hue kept, now 3.00:1
    // rainbow[3] official #86b300 is 2.42:1; lightness 35.1% -> 31.1%, hue kept, now 3.04:1
    // rainbow[4] official #22a4e6 is 2.72:1; lightness 51.8% -> 48.3%, hue kept, now 3.02:1
    rainbow: ["#ef6767", "#f36806", "#c28800", "#779f00", "#199bdd", "#a37acc"],
    source:
      "https://github.com/ayu-theme/vscode-ayu/blob/master/ayu-light.json",
  },
  {
    id: "ayu-mirage",
    name: "Mirage",
    family: "ayu",
    dark: true,
    // Roles named after ayu-theme/ayu-colors (themes/mirage.yaml), values from ayu-theme/vscode-ayu (ayu-mirage.json); paper = surface.base, panel = surface.lift (editor), hair = ui.line, hair2 = editor.line, good = vcs.added, warn = accent (as in Ayu's editorWarning), chip = syntax.func, annotation = syntax.special.
    // Derived: Ayu's text, line number, selection, border and delimiter (punctuation.separator) colours are translucent; each is pre-blended on panel (hair on paper).
    ui: {
      paper: "#1f2430",
      panel: "#242936",
      ink: "#cccac2",
      // official #d3e3fc73 (on panel #737d8f) is 3.50:1; lightness 50.6% -> 57.8%, hue kept, now 4.52:1
      ink2: "#88909f",
      // official #d3e3fc3a (on panel #4c5363) is 1.89:1; lightness 34.3% -> 47.1%, hue kept, now 3.01:1
      ink3: "#687288",
      hair: "#171b24",
      hair2: "#1a1f29",
      accent: "#ffcc66",
      bad: "#ff6666",
      good: "#87d96c",
      warn: "#ffcc66",
    },
    syntax: {
      fg: "#cccac2",
      // official #6e7c8f is 3.42:1; lightness 49.6% -> 57.6%, hue kept, now 4.54:1
      comment: "#8591a1",
      keyword: "#ffa659",
      chip: "#ffcd66",
      number: "#dfbfff",
      string: "#d5ff80",
      operator: "#f29e74",
      delimiter: "#999998",
      annotation: "#d9be98",
      invalid: "#ff6666",
    },
    editor: {
      background: "#242936",
      lineHighlight: "#1a1f29",
      selection: "#2b4768",
      lineNumber: "#4b5362",
      lineNumberActive: "#737d8f",
      cursor: "#ffcc66",
    },
    rainbow: ["#f28779", "#ffa659", "#ffcd66", "#d5ff80", "#73d0ff", "#dfbfff"],
    source:
      "https://github.com/ayu-theme/vscode-ayu/blob/master/ayu-mirage.json",
  },
  {
    id: "ayu-dark",
    name: "Dark",
    family: "ayu",
    dark: true,
    // Roles named after ayu-theme/ayu-colors (themes/dark.yaml), values from ayu-theme/vscode-ayu (ayu-dark.json); paper = surface.base, panel = surface.lift (editor), hair = ui.line, hair2 = editor.line, good = vcs.added, warn = accent (as in Ayu's editorWarning), chip = syntax.func, annotation = syntax.special.
    // Derived: Ayu's text, line number, selection, border and delimiter (punctuation.separator) colours are translucent; each is pre-blended on panel (hair on paper).
    ui: {
      paper: "#0d1017",
      panel: "#10141c",
      ink: "#bfbdb6",
      // official #c4d6fe6b (on panel #5c657b) is 3.16:1; lightness 42.2% -> 52.2%, hue kept, now 4.53:1
      ink2: "#737e97",
      // official #c4d6fe36 (on panel #363d4c) is 1.69:1; lightness 25.5% -> 41.0%, hue kept, now 3.01:1
      ink3: "#57627a",
      hair: "#1b1f29",
      hair2: "#161a24",
      accent: "#e6b450",
      bad: "#d95757",
      good: "#70bf56",
      warn: "#e6b450",
    },
    syntax: {
      fg: "#bfbdb6",
      // official #5a6673 is 3.15:1; lightness 40.2% -> 50.2%, hue kept, now 4.51:1
      comment: "#717f8f",
      keyword: "#ff8f40",
      chip: "#ffb454",
      number: "#d2a6ff",
      string: "#aad94c",
      operator: "#f29668",
      delimiter: "#8a8a88",
      annotation: "#e6c08a",
      invalid: "#d95757",
    },
    editor: {
      background: "#10141c",
      lineHighlight: "#161a24",
      selection: "#193155",
      lineNumber: "#41495a",
      lineNumberActive: "#5c657b",
      cursor: "#e6b450",
    },
    rainbow: ["#f07178", "#ff8f40", "#ffb454", "#aad94c", "#59c2ff", "#d2a6ff"],
    source: "https://github.com/ayu-theme/vscode-ayu/blob/master/ayu-dark.json",
  },
];

export const FAMILIES: FamilyDef[] = [
  {
    id: "csi240",
    name: "CSI 240",
    light: ["csi-paper"],
    dark: ["csi-night"],
    blurb: "Hairline ink on warm paper, one orange accent",
  },
  {
    id: "catppuccin",
    name: "Catppuccin",
    light: ["catppuccin-latte"],
    dark: ["catppuccin-mocha", "catppuccin-macchiato", "catppuccin-frappe"],
    blurb: "Soothing pastels",
  },
  {
    id: "dracula",
    name: "Dracula",
    light: ["dracula-alucard"],
    dark: ["dracula"],
    blurb: "Vivid neon on deep purple-grey",
  },
  {
    id: "nord",
    name: "Nord",
    light: [],
    dark: ["nord"],
    blurb: "Arctic, north-bluish calm",
  },
  {
    id: "gruvbox",
    name: "Gruvbox",
    light: ["gruvbox-light"],
    dark: ["gruvbox-dark"],
    blurb: "Retro groove, warm and earthy",
  },
  {
    id: "solarized",
    name: "Solarized",
    light: ["solarized-light"],
    dark: ["solarized-dark"],
    blurb: "Precision colours for machines and people",
  },
  {
    id: "rosepine",
    name: "Rosé Pine",
    light: ["rosepine-dawn"],
    dark: ["rosepine", "rosepine-moon"],
    blurb: "All natural pine, faux fur and a bit of soho vibes",
  },
  {
    id: "tokyonight",
    name: "Tokyo Night",
    light: ["tokyonight-day"],
    dark: ["tokyonight-night", "tokyonight-storm"],
    blurb: "Downtown Tokyo lights at night",
  },
  {
    id: "one",
    name: "One",
    light: ["one-light"],
    dark: ["one-dark"],
    blurb: "Atom's One Dark and One Light",
  },
  {
    id: "everforest",
    name: "Everforest",
    light: ["everforest-light"],
    dark: ["everforest-dark"],
    blurb: "Green, warm and soft on the eyes",
  },
  {
    id: "kanagawa",
    name: "Kanagawa",
    light: ["kanagawa-lotus"],
    dark: ["kanagawa-wave", "kanagawa-dragon"],
    blurb: "Ink and muted colours after Hokusai's Great Wave",
  },
  {
    id: "flexoki",
    name: "Flexoki",
    light: ["flexoki-light"],
    dark: ["flexoki-dark"],
    blurb: "Inky colours on warm paper",
  },
  {
    id: "ayu",
    name: "Ayu",
    light: ["ayu-light"],
    dark: ["ayu-mirage", "ayu-dark"],
    blurb: "Simple and bright, for all-day comfortable work",
  },
];

export const THEME_BY_ID: Record<string, ThemeDef> = Object.fromEntries(
  THEMES.map((t) => [t.id, t]),
);

export const FAMILY_BY_ID: Record<string, FamilyDef> = Object.fromEntries(
  FAMILIES.map((f) => [f.id, f]),
);
