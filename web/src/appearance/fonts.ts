// Code fonts for the editor font setting. Files are self-hosted under
// web/public/fonts/<id>/ and declared in public/fonts/fonts.css (JetBrains Mono
// 400 is the existing public/jet_brains_mono.ttf declared in root.css).

import type { FontDef } from "./types";

/** Today's default editor stack; every font falls back to it. */
export const SYSTEM_MONO = `"SF Mono", ui-monospace, "JetBrains Mono", source-code-pro, Menlo, Monaco,
      Consolas, "Roboto Mono", "Ubuntu Monospace", "Noto Mono", "Oxygen Mono",
      "Liberation Mono", monospace, "Apple Color Emoji", "Segoe UI Emoji",
      "Segoe UI Symbol", "Noto Color Emoji"`;

const withFallback = (name: string) => `"${name}", ${SYSTEM_MONO}`;

export const FONTS: FontDef[] = [
  {
    id: "system",
    name: "System",
    family: SYSTEM_MONO,
    ligatures: false,
    note: "Your system's monospace",
    license: "N/A",
  },
  {
    id: "jetbrains-mono",
    name: "JetBrains Mono",
    family: withFallback("JetBrains Mono"),
    ligatures: true,
    note: "Tall, clear letterforms",
    license: "OFL-1.1",
  },
  {
    id: "fira-code",
    name: "Fira Code",
    family: withFallback("Fira Code"),
    ligatures: true,
    note: "Ligatures",
    license: "OFL-1.1",
  },
  {
    id: "ibm-plex-mono",
    name: "IBM Plex Mono",
    family: withFallback("IBM Plex Mono"),
    ligatures: false,
    note: "Crisp and friendly",
    license: "OFL-1.1",
  },
  {
    id: "source-code-pro",
    name: "Source Code Pro",
    family: withFallback("Source Code Pro"),
    ligatures: false,
    note: "Light and open",
    license: "OFL-1.1",
  },
  {
    id: "cascadia-code",
    name: "Cascadia Code",
    family: withFallback("Cascadia Code"),
    ligatures: true,
    note: "Ligatures",
    license: "OFL-1.1",
  },
  {
    id: "victor-mono",
    name: "Victor Mono",
    family: withFallback("Victor Mono"),
    ligatures: true,
    note: "Ligatures, cursive italics",
    license: "OFL-1.1",
  },
  {
    id: "atkinson-mono",
    name: "Atkinson Hyperlegible Mono",
    family: withFallback("Atkinson Hyperlegible Mono"),
    ligatures: false,
    note: "Made for legibility",
    license: "OFL-1.1",
  },
  {
    id: "commit-mono",
    name: "Commit Mono",
    family: withFallback("Commit Mono"),
    ligatures: false,
    note: "Neutral and calm",
    license: "OFL-1.1",
  },
];

export const FONT_BY_ID: Record<string, FontDef> = Object.fromEntries(
  FONTS.map((font) => [font.id, font]),
);
