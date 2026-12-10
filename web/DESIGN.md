---
name: CSI 240 nand2tetris IDE
description: The nand2tetris Web IDE drawn on the CSI 240 drafting sheet, with warm paper, hairline ink and one signal orange.
colors:
  paper: "#f4f0e6"
  panel: "#fbf8f1"
  ink: "#23211d"
  ink-2: "#6a6458"
  ink-3: "#a59e90"
  hair: "#d6cfbf"
  hair-2: "#e6e0d2"
  accent: "#e8551b"
  accent-ink: "#b43d0c"
  accent-soft: "#fbe2d4"
  accent-btn: "#c2440f"
  accent-btn-hover: "#9e3609"
  bad: "#c3352b"
  bad-soft: "#f8dcd8"
  bad-strong: "#f1b9b2"
  good: "#2e7a4d"
  good-soft: "#dcefe3"
  good-strong: "#b5dcc3"
  warn-soft: "#f5e7c2"
  paper-dark: "#161511"
  panel-dark: "#1d1c17"
  ink-dark: "#ece6d7"
  ink-2-dark: "#aaa293"
  ink-3-dark: "#6f695d"
  hair-dark: "#3a372f"
  hair-2-dark: "#2a2822"
  accent-dark: "#ff7a3c"
  accent-ink-dark: "#ff9a66"
  accent-soft-dark: "#3b2216"
  accent-btn-dark: "#e8551b"
  accent-btn-hover-dark: "#ff7a3c"
  bad-dark: "#ff6a5a"
  bad-soft-dark: "#3d1a17"
  bad-strong-dark: "#6b2620"
  good-dark: "#6cc38f"
  good-soft-dark: "#17301f"
  good-strong-dark: "#24502f"
  warn-soft-dark: "#3a3016"
typography:
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, Inter, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 600
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, Inter, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    fontFeature: "\"tnum\" 1"
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, Inter, system-ui, Segoe UI, Roboto, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 400
  mono:
    fontFamily: "SF Mono, ui-monospace, JetBrains Mono, Menlo, Consolas, monospace"
    fontSize: "14px"
    fontWeight: 400
rounded:
  none: "0px"
  control: "3px"
  dialog: "4px"
components:
  button-default:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
  button-default-hover:
    backgroundColor: "{colors.hair-2}"
    textColor: "{colors.ink}"
  pin-bit-0:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink-2}"
    typography: "{typography.mono}"
    rounded: "{rounded.control}"
  pin-bit-1:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.control}"
  header-bar:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: "44px"
  tool-icon:
    textColor: "{colors.ink-2}"
    width: "36px"
    height: "44px"
  tool-icon-active:
    textColor: "{colors.ink}"
  panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.none}"
  panel-header:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    height: "38px"
  status-line:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    height: "28px"
  input-field:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
---

# Design System: CSI 240 nand2tetris IDE

## Overview

**Creative North Star: "The Drafting Sheet"**

The IDE is one sheet of the same drafting paper the CSI 240 schematic viewer is drawn on. Editor, pins and tests are regions of that sheet separated by 1px ink rules, not floating cards on a dark chrome. The chrome is quiet ink on warm paper, so the student's code, pin values and failing rows carry the screen. Dark mode is the same sheet at night: near-black paper, pale ink, a brighter orange.

Density is an operating tool's: thin bars (44px header, 38px panel headers, 28px status line), system sans for chrome, a real monospace for code and values, tabular figures everywhere. Colour does almost no decorating. One signal orange marks what is live; red and green speak only for test results and diffs. The whole world lives in one theme file, `src/pico/muhlenberg.scss`, which maps Pico v1 and app variables onto the palette and restyles chrome. Upstream components stay untouched so upstream fixes keep merging. The only markup changes are the header brand and breadcrumb (`src/shell/header.tsx`) and the schematic hand-off button on the chip page (`src/pages/chip.tsx`).

This world is shared with the CSI 240 schematic viewer (`muhlenberg-cs.github.io/csi240/schematic`, `public/csi240/schematic/style.css` in the course site repo). The two files use the same variable names and nearly the same values. When they disagree, this file records the IDE's shipped values.

**Key Characteristics:**
- Warm paper ground, lighter panel paper, near-black warm ink with two quieter inks.
- Hairline 1px rules divide regions. Panels are square and unshadowed.
- One signal orange, for live state only.
- Light and dark themes are one system with paired tokens, switched by `data-theme`.
- System sans for chrome and monospace for code, values, file names and the brand mark.

## Colors

Warm, low-chroma paper and ink, with one saturated orange and muted result colours.

### Primary
- **Signal Orange** (`accent`, `accent-dark`): the live line. Underline of the current tool, top rule of the selected tab, the border of a lit pin and the current setting, the focus outline, the active field border, the caret, and the progress fill.
- **Orange Ink** (`accent-ink`, `accent-ink-dark`): orange as text. Value text of a lit pin or current item, links (Pico `--primary`), the active accordion summary, and the "CSI 240" brand mark.
- **Orange Fill** (`accent-btn`, `accent-btn-hover`): the only filled orange. Checked switches, the active range thumb, and native `accent-color` for checkboxes and radios.
- **Lit Ground** (`accent-soft`, `accent-soft-dark`): the pale ground behind a high pin, the current step (the highlighted span in the editor and test script), the current setting in a button group, `<mark>`, and the selected editor suggestion.

### Secondary
- **Fail Red** (`bad`, `bad-soft`, `bad-strong`): error status text, invalid borders, failing diff rows (soft) and failing cells (strong), compiler errors.
- **Warning Wash** (`warn-soft`): warning status ground only.

### Tertiary
- **Pass Green** (`good`, `good-soft`, `good-strong`): success status text, valid borders, passing diff rows and cells, strings in the editor.

### Neutral
- **Drafting Paper** (`paper`, `paper-dark`): the page ground and every bar: header, panel headers and footers, summaries, status line.
- **Panel Paper** (`panel`, `panel-dark`): the working regions: panels, editor, inputs, default buttons, dialogs, dropdowns.
- **Ink** (`ink`, `ink-dark`): all primary text, headings, keywords in the editor, tooltip ground.
- **Quiet Ink** (`ink-2`, `ink-2-dark`): secondary text: breadcrumb, idle tool icons, table headers, status line, placeholders, numbers and operators in code.
- **Faint Ink** (`ink-3`, `ink-3-dark`): breadcrumb slashes, hover borders, disabled text. Never body text.
- **Hairline** (`hair`, `hair-dark`): every structural rule and control border, the header tool divider, scrollbar thumbs.
- **Fine Hairline** (`hair-2`, `hair-2-dark`): inner rules (table cells, pinout cells, definition rows), the hover ground for buttons, code background.

### Named Rules
**The Live Wire Rule.** The accent means live (orange by default; a student may swap it for a pastel or another theme's own accent, and the rule holds for whatever it is): a high pin, the current step, the current tool, tab or setting, and focus. Each piece of live state gets one orange treatment: a line in `accent`, text in `accent-ink`, a fill in `accent-btn`, or a ground in `accent-soft`. The "CSI 240" brand mark is the single standing use, shared with the schematic viewer as the family signature. Anything else that is not live stays in ink.

**The Paired Sheet Rule.** Every colour exists twice, as a light value on `html:root[data-theme="light"]` (and `:not([data-theme])`) and a dark value on `html:root[data-theme="dark"]`. A new colour is not done until it has both, and Pico variables are mapped in a block that names both selectors so they beat Pico's own theme blocks.

**The Results Only Rule.** Red and green belong to test outcomes, diffs, validation and status. They never decorate chrome.

**The Student's Sheet Rule.** Everything above is the default sheet. In Settings → Appearance a student may choose another theme family (Catppuccin, Dracula, Nord, Gruvbox, Solarized, Rosé Pine, Tokyo Night, One, Everforest and more, each from its official palette), an accent, a code font and size, ligatures, and rainbow indentation and brackets. These are personal choices, not new house styles: themes live as data in `src/appearance/themes.ts` and are applied by overriding the base variables above (`--paper` … `--good`), so every rule here (one accent for live state, results-only red and green, typed-is-mono) still holds in every theme. Derived tones and contrast floors are checked by `src/appearance/*.test.ts`.

## Typography

**Chrome Font:** system sans (-apple-system, SF Pro Text, Inter, Segoe UI, Roboto)
**Code and Value Font:** SF Mono (with ui-monospace, JetBrains Mono, Menlo, Consolas) by default. Students may pick another self-hosted code font in Settings: JetBrains Mono, Fira Code, IBM Plex Mono, Source Code Pro, Cascadia Code, Victor Mono, Atkinson Hyperlegible Mono or Commit Mono (all OFL, under `public/fonts/`, loaded only when chosen).

**Character:** the system face keeps the chrome native and quiet. The monospace marks anything a student typed or the machine computed: code, pin values, file names, the brand mark. Tabular figures are on for the whole body, so counters and tables don't jitter.

### Hierarchy
- **Title** (600, 0.9rem): panel headers and accordion summaries. In the header only the "nand2tetris IDE" name steps up to 650 at body size; the tool crumb stays regular quiet ink.
- **Body** (400, 15px): all chrome text and controls. Buttons are 500.
- **Label** (400, 0.85–0.88rem, in quiet ink): tabs (0.88rem), status line and schematic button label (0.85rem), file crumb in mono (0.85rem).
- **Mono** (400, 14px): Monaco editors, pin values, value chips, kbd (0.8em). Keywords are bold ink and comments are italic.

Single page headings on sheet pages (the converter) set at 1.15rem/650. There is no display size: this is an operating tool.

### Named Rules
**The Typed Is Mono Rule.** If the student wrote it or the simulator computed it (code, bits, file names, values), set it in the monospace. Chrome labels stay in the system sans.

## Layout

The screen is a full-bleed grid of regions on one sheet: header bar, then editor, pins and tests regions, then a status rule. Regions meet at 1px `hair` rules on their right and bottom edges. Bars are fixed and thin: header 44px (padding 0 0.75rem 0 1rem), panel headers 38px, panel footers with 0.35rem 0.6rem padding, status line 28px (padding 0.3rem 1rem). Recurring gaps are 0.6rem (brand items, crumb slashes) and 1rem (outer horizontal padding, definition rows). Reading pages such as About cap at 70ch.

At 720px and below, the header drops the breadcrumb and brand name and keeps the "CSI 240" mark. The tool icons become a horizontally scrolling strip of 32px cells, and the main region may shrink to zero min-width.

## Elevation & Depth

The sheet is flat. Depth comes from the paper/panel tonal step and hairline rules, not shadows. Panels, the header, tabs and buttons have no shadow, and Pico's focus box-shadows are turned off in favour of a 2px orange outline.

### Shadow Vocabulary
- **Floating layer** (`--shadow`, see sidecar): dropdowns, dialogs and Pico cards that float above the sheet. Never on regions of the sheet itself.

### Named Rules
**The Floating Only Rule.** A shadow means the surface is lifted off the sheet (a menu, a dialog). If it is part of the sheet, it is ruled, not shadowed.

## Shapes

Regions are square (0px). Controls (buttons, inputs, selects, pin chips) keep Pico's slightly softened 3px corner, and dialogs 4px. The direction contract asked for square corners. The build squares regions and keeps 3px on controls, and this file records the build. Borders are always 1px, except the 2px orange underline/top rule of the current tool or tab and the 2px focus outline.

## Components

### Buttons
Quiet paper keys. No button in the shipped app is filled orange.
- **Shape:** softened corners (3px).
- **Default:** panel paper, hairline border, ink text, weight 500. Hover, active and focus move to the fine-hairline ground with a faint-ink border (0.12s ease-out).
- **Secondary / outline:** transparent with quiet-ink text.
- **Disabled:** 45% opacity.
- **Icons:** upstream's Material Symbols Outlined at 19px, kept as upstream ships them.

### Pins (signature)
The pinout table is the heart of the Hardware Simulator. Cells use fine hairlines. A bit at 0 is quiet: panel paper, hairline border, quiet ink. A bit at 1 lights up with a lit-orange ground, signal-orange border and orange-ink text at weight 650. The bus value chip beside a multi-bit pin is a quiet fine-hairline chip in mono. In a button group, the current setting (theme, screen scale) takes the same lit treatment.

### Header and tool switcher
- **Brand:** the "CSI 240" mark (mono, 0.75rem, 600, tracked 0.04em, orange ink) links to the course site. Then "nand2tetris IDE" (650, ink), then crumbs in quiet ink after faint "/" separators, with the open file in mono ink.
- **Tool icons:** 36×44px cells in quiet ink, Material Symbols at 21px and weight 350. Hover goes to ink. The current tool is ink with a 2px signal-orange bottom rule. A 1×20px hairline divider separates tools from the help/settings group.

### Panels
Regions of the sheet: panel paper, square, no shadow, hairline right and bottom edges. Headers and footers sit on drafting paper behind a hairline, with titles at 0.9rem/600.

### Tabs
Labels in quiet ink at 0.88rem. The selected tab turns ink with a 2px signal-orange top rule (inset). Bitmap editor tabs follow the same pattern.

### Inputs / Fields
Panel-paper ground, hairline border, 3px corners, no box-shadow. The active border is signal orange and the focus ring a 2px, 28% orange wash. Invalid and valid borders use the result colours, and disabled fields sit on fine hairline at 60% opacity.

### Status line
A 28px drafting-paper footer behind a hairline, label size in quiet ink. Success turns pass green and error turns fail red.

### Editor (Monaco)
Two themes in `src/shell/monacoSetup.ts`, `csi-paper` and `csi-night`. The editor sits on panel paper, the current line on drafting paper, and the caret is signal orange. Selection is an orange wash, the current step's span and the selected suggestion use lit ground. Keywords are bold ink, numbers and operators quiet ink, strings green, comments italic.

### Schematic hand-off
On the chip page, a default button labelled "Schematic" with a schematic icon and a 15px external-link icon in quiet ink. It sends the HDL to the viewer and stays a quiet key, not orange.

## Do's and Don'ts

### Do:
- **Do** keep every visual change in `src/pico/muhlenberg.scss` (and editor colours in `monacoSetup.ts`), mapping Pico and app variables rather than editing upstream components, so upstream merges stay clean.
- **Do** define each new colour for both `data-theme="light"` and `data-theme="dark"`, and check both.
- **Do** spend orange only on live state: lit pin, current step, current tool, tab or setting, focus.
- **Do** divide regions with 1px `hair` rules and keep panels square and unshadowed.
- **Do** set code, values and file names in the monospace with tabular figures.
- **Do** keep the variable names shared with the schematic viewer (`--paper`, `--ink`, `--hair`, `--accent`…) so the family stays in step.

### Don't:
- **Don't** bring back the upstream navy chrome, cyan buttons or boxed, shadowed cards.
- **Don't** use orange for decoration, headings, idle icons or categories.
- **Don't** use red or green outside test results, diffs, validation and status.
- **Don't** put shadows on regions of the sheet. Shadows are only for floating menus and dialogs.
- **Don't** use `ink-3` for text anyone needs to read; it is for separators, hover borders and disabled states.
