import { describe, expect, it } from "vitest";
import { sanitizeAppearance } from "./store";
import { DEFAULT_APPEARANCE } from "./types";

describe("sanitizeAppearance", () => {
  it("defaults corners to soft for older stored choices", () => {
    const old = {
      family: "catppuccin",
      accent: "mint",
      font: "system",
      fontSize: 15,
      ligatures: false,
      rainbowIndent: true,
      rainbowBrackets: false,
    };
    const a = sanitizeAppearance(old);
    expect(a.corners).toBe("soft");
    expect(a.family).toBe("catppuccin");
    expect(sanitizeAppearance(null)).toEqual(DEFAULT_APPEARANCE);
  });

  it("keeps each known corners value", () => {
    for (const corners of ["square", "soft", "round", "rounder"]) {
      expect(sanitizeAppearance({ corners }).corners).toBe(corners);
    }
  });

  it("drops an unknown corners value", () => {
    for (const corners of ["pill", "", 7, null, true, "Round"]) {
      expect(sanitizeAppearance({ corners }).corners).toBe("soft");
    }
  });
});
