---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: []
---

# Surface: the whole IDE shell and its six tool pages

Mode: Operate. Students write HDL, assembly, VM and Jack, run tests, and read pin tables and diffs. Reskin only; behaviour and components stay upstream's.

## Direction contract

THESIS: The IDE becomes a sheet of the same drafting paper the CSI 240 schematic viewer is drawn on. Refuses the category default of a navy IDE chrome with saturated cyan buttons and boxed cards: panels are regions of one sheet divided by hairlines, not floating cards.

OWN-WORLD: Warm paper ground (#f4f0e6), lighter panel paper (#fbf8f1), ink #23211d with two quieter inks, hairline rules #d6cfbf. One signal-orange accent (#e8551b, ink #b43d0c) reserved for live state: a high pin, the current step, the primary action, focus. Dark mode is the same sheet at night (#161511 ground, #ff7a3c accent). System sans for chrome, a real mono for code and values. Square corners, 1px rules, no shadows except menus.

STORY: A student opens a tool, sees their file, the chip's pins and the test script at once, runs it, and sees which value is high and which row failed, without the chrome competing. From the chip page they can send the HDL to the schematic viewer.

FIRST VIEWPORT: Thin header bar: "CSI 240" mark, "nand2tetris IDE / tool / file" breadcrumb, tool switcher icons in quiet ink with the current tool underlined in orange. Below, three hairline-divided regions (editor, pins, tests) filling the screen; the status line is a thin footer rule.

FORM: Pinned whole by the user. seed: none (pinned). World: "Match the schematic viewer (Recommended): warm paper, thin ink rules, one orange accent, and a matching dark mode". First surface: "Mostly a reskin (Recommended): New colors, type, header, and layout polish, mostly in stylesheets. Upstream fixes merge cleanly."

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
