// Reads and writes the student's appearance choices (localStorage
// "/appearance"). The light/dark/system mode stays under the upstream
// "/theme" key, unchanged.

import { FONT_BY_ID } from "./fonts";
import { FAMILY_BY_ID } from "./themes";
import {
  type AccentId,
  type Appearance,
  type Corners,
  DEFAULT_APPEARANCE,
} from "./types";

export const APPEARANCE_KEY = "/appearance";

const ACCENTS: AccentId[] = [
  "theme",
  "rose",
  "peach",
  "butter",
  "mint",
  "sky",
  "lavender",
];

export const CORNERS: Corners[] = ["square", "soft", "round", "rounder"];

export function sanitizeAppearance(raw: unknown): Appearance {
  const a = { ...DEFAULT_APPEARANCE };
  if (!raw || typeof raw !== "object") return a;
  const r = raw as Record<string, unknown>;
  const family =
    typeof r.family === "string" && FAMILY_BY_ID[r.family]
      ? FAMILY_BY_ID[r.family]
      : undefined;
  if (family) {
    a.family = family.id;
    if (
      typeof r.lightVariant === "string" &&
      family.light.includes(r.lightVariant)
    )
      a.lightVariant = r.lightVariant;
    if (
      typeof r.darkVariant === "string" &&
      family.dark.includes(r.darkVariant)
    )
      a.darkVariant = r.darkVariant;
  }
  if (ACCENTS.includes(r.accent as AccentId)) a.accent = r.accent as AccentId;
  if (typeof r.font === "string" && FONT_BY_ID[r.font]) a.font = r.font;
  if (typeof r.fontSize === "number" && Number.isFinite(r.fontSize))
    a.fontSize = Math.min(20, Math.max(12, Math.round(r.fontSize)));
  if (CORNERS.includes(r.corners as Corners)) a.corners = r.corners as Corners;
  for (const k of ["ligatures", "rainbowIndent", "rainbowBrackets"] as const) {
    if (typeof r[k] === "boolean") a[k] = r[k] as boolean;
  }
  return a;
}

export function readAppearance(): Appearance {
  try {
    return sanitizeAppearance(
      JSON.parse(localStorage.getItem(APPEARANCE_KEY) ?? "null"),
    );
  } catch {
    return { ...DEFAULT_APPEARANCE };
  }
}

export function writeAppearance(a: Appearance): void {
  try {
    localStorage.setItem(APPEARANCE_KEY, JSON.stringify(a));
  } catch {
    // Storage full or blocked: the choice still applies for this visit.
  }
}
