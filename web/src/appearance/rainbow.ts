// Rainbow indentation: a pastel band per indent level, drawn as Monaco
// decorations in their own collection so they never touch the editor's
// highlight and error decorations.
import type * as monacoT from "monaco-editor";

/** Bands for one line's leading whitespace, as [startCol, endCol, level]. */
export function indentBands(
  line: string,
  tabSize: number,
): [number, number, number][] {
  const bands: [number, number, number][] = [];
  let col = 1; // 1-based column of the next character
  let level = 0;
  let i = 0;
  while (i < line.length) {
    if (line[i] === "\t") {
      bands.push([col, col + 1, level++]);
      col += 1;
      i += 1;
      continue;
    }
    if (line[i] !== " ") break;
    let n = 0;
    while (n < tabSize && line[i + n] === " ") n++;
    if (n < tabSize) break; // a partial unit is not a level
    bands.push([col, col + n, level++]);
    col += n;
    i += n;
  }
  return bands;
}

export function rainbowDecorations(
  model: monacoT.editor.ITextModel,
): monacoT.editor.IModelDeltaDecoration[] {
  const tabSize =
    model.getOptions().indentSize || model.getOptions().tabSize || 4;
  const out: monacoT.editor.IModelDeltaDecoration[] = [];
  const count = model.getLineCount();
  for (let ln = 1; ln <= count; ln++) {
    const text = model.getLineContent(ln);
    // Blank lines carry no band; it keeps empty lines calm.
    if (text.trim() === "") continue;
    for (const [start, end, level] of indentBands(text, tabSize)) {
      out.push({
        range: {
          startLineNumber: ln,
          startColumn: start,
          endLineNumber: ln,
          endColumn: end,
        },
        options: { inlineClassName: `ri ri-${level % 6}` },
      });
    }
  }
  return out;
}

/**
 * Keep rainbow bands in step with the editor's content while `enabled`.
 * Returns a disposer.
 */
export function attachRainbowIndent(
  editor: monacoT.editor.IStandaloneCodeEditor,
): () => void {
  const collection = editor.createDecorationsCollection();
  let frame = 0;
  const update = () => {
    frame = 0;
    const model = editor.getModel();
    collection.set(model ? rainbowDecorations(model) : []);
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  update();
  const subs = [
    editor.onDidChangeModelContent(schedule),
    editor.onDidChangeModel(schedule),
    editor.onDidChangeModelOptions(schedule),
  ];
  return () => {
    if (frame) cancelAnimationFrame(frame);
    for (const s of subs) s.dispose();
    collection.clear();
  };
}
