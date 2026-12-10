import { indentBands } from "./rainbow";

describe("indentBands", () => {
  it("bands each full unit of spaces", () => {
    expect(indentBands("        x", 4)).toEqual([
      [1, 5, 0],
      [5, 9, 1],
    ]);
  });
  it("treats each tab as one level", () => {
    expect(indentBands("\t\tx", 4)).toEqual([
      [1, 2, 0],
      [2, 3, 1],
    ]);
  });
  it("ignores a partial unit and stops at text", () => {
    expect(indentBands("      x", 4)).toEqual([[1, 5, 0]]);
    expect(indentBands("x    ", 4)).toEqual([]);
  });
  it("handles mixed tab then spaces", () => {
    expect(indentBands("\t    y", 4)).toEqual([
      [1, 2, 0],
      [2, 6, 1],
    ]);
  });
});
