import MonacoEditor, { type OnMount } from "@monaco-editor/react";
import { CompilationError, Span } from "@nand2tetris/simulator/languages/base";
import { Action } from "@nand2tetris/simulator/types";
import * as monacoT from "monaco-editor";
import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { AppContext } from "../App.context";
import {
  defineMonacoTheme,
  fontFor,
  monacoThemeName,
} from "../appearance/apply";
import { attachRainbowIndent } from "../appearance/rainbow";
import "./monacoSetup";
import { Decoration, HighlightType } from "./editor";

function setBracketColors(
  ed: monacoT.editor.IStandaloneCodeEditor,
  enabled: boolean,
) {
  ed.getModel()?.updateOptions({
    bracketColorizationOptions: {
      enabled,
      independentColorPoolPerBracketType: false,
    },
  });
}

const isRangeVisible = (
  editor: monacoT.editor.IStandaloneCodeEditor | undefined,
  range: monacoT.Range,
) => {
  for (const visibleRange of editor?.getVisibleRanges() ?? []) {
    if (visibleRange.containsRange(range)) {
      return true;
    }
  }
  return false;
};

export const makeDecorations = (
  monaco: typeof monacoT | null,
  editor: monacoT.editor.IStandaloneCodeEditor | undefined,
  highlight: Span | undefined,
  additionalDecorations: Decoration[],
  decorations: string[],
  type: HighlightType = "highlight",
  alwaysCenter = true,
): string[] => {
  if (!(editor && highlight)) return decorations;
  const model = editor.getModel();
  if (!model) return decorations;
  const start = model.getPositionAt(highlight.start);
  const end = model.getPositionAt(highlight.end);
  const range = monaco?.Range.fromPositions(start, end);
  const nextDecoration: monacoT.editor.IModelDeltaDecoration[] = [];
  if (range) {
    nextDecoration.push({
      range,
      options: {
        inlineClassName: type == "error" ? "error-highlight" : "highlight",
      },
    });
    if (highlight.start != highlight.end) {
      if (alwaysCenter || !isRangeVisible(editor, range)) {
        editor.revealRangeInCenter(range);
      }
    }
  }
  for (const decoration of additionalDecorations) {
    const range = monaco?.Range.fromPositions(
      model.getPositionAt(decoration.span.start),
      // editor.getSc
      model.getPositionAt(decoration.span.end),
    );
    if (range) {
      nextDecoration.push({
        range,
        options: { inlineClassName: decoration.cssClass },
      });
    }
  }
  return editor.deltaDecorations(decorations, nextDecoration);
};

export const MONACO_LIGHT_THEME = "csi-paper";
export const MONACO_DARK_THEME = "csi-night";
export const Monaco = ({
  value,
  onChange,
  onCursorPositionChange,
  language,
  path,
  error,
  disabled = false,
  highlight: currentHighlight,
  highlightType = "highlight",
  customDecorations: currentCustomDecorations = [],
  dynamicHeight = false,
  alwaysRecenter = true,
  lineNumberTransform,
}: {
  value: string;
  onChange: Action<string>;
  onCursorPositionChange?: (index: number) => void;
  language: string;
  path: string;
  error?: CompilationError;
  disabled?: boolean;
  highlight?: Span | number;
  highlightType?: HighlightType;
  customDecorations?: Decoration[];
  dynamicHeight?: boolean;
  alwaysRecenter?: boolean;
  lineNumberTransform?: (n: number) => string;
}) => {
  const { resolvedTheme, appearance } = useContext(AppContext);
  const appearanceRef = useRef(appearance);
  appearanceRef.current = appearance;
  const monaco = useRef<typeof monacoT | undefined>(undefined);
  const [height, setHeight] = useState(0);
  const [editorReady, setEditorReady] = useState(false);

  const editor = useRef<monacoT.editor.IStandaloneCodeEditor | undefined>(
    undefined,
  );
  const decorations = useRef<string[]>([]);
  const highlight = useRef<Span | number | undefined>(undefined);
  const customDecorations = useRef<Decoration[]>([]);

  const codeTheme = useCallback(
    () => monacoThemeName(resolvedTheme, appearance.accent),
    [resolvedTheme, appearance.accent],
  );

  const doDecorations = useCallback(() => {
    let newHighlight: Span | undefined;
    if (typeof highlight.current == "number") {
      const lineCount = editor.current?.getModel()?.getLineCount() ?? 0;
      if (highlight.current <= lineCount) {
        const start =
          editor.current
            ?.getModel()
            ?.getOffsetAt({ lineNumber: highlight.current, column: 0 }) ?? 0;
        const end =
          highlight.current == lineCount
            ? (editor.current?.getModel()?.getValueLength() ?? 0)
            : (editor.current?.getModel()?.getOffsetAt({
                lineNumber: highlight.current + 1,
                column: 0,
              }) ?? 1) - 1;
        newHighlight = { start: start, end: end, line: highlight.current };
      }
    } else {
      newHighlight = highlight.current;
    }
    decorations.current = makeDecorations(
      monaco.current || null,
      editor.current,
      // I'm not sure why this makes things work, but it is load bearing.
      // Removing the empty span will cause the initial first-statement
      // highlight in the test view to not show. Setting it to [0, 1] will
      // cause a 1-character highlight in the editor view, so don't do that
      // either.
      newHighlight ?? { start: 0, end: 0, line: 0 },
      customDecorations.current,
      decorations.current,
      highlightType,
      alwaysRecenter,
    );
  }, [decorations, monaco, editor, highlight, highlightType]);

  const calculateHeight = () => {
    if (dynamicHeight) {
      const contentHeight = editor.current?.getContentHeight();
      if (contentHeight) {
        setHeight(contentHeight);
      }
    }
  };

  // Mark and center highlighted spans
  useEffect(() => {
    highlight.current = currentHighlight;
    doDecorations();
  }, [currentHighlight]);

  useEffect(() => {
    customDecorations.current = currentCustomDecorations;
    doDecorations();
  }, [currentCustomDecorations]);

  // Set options when mounting
  const onMount: OnMount = useCallback(
    (ed, mon) => {
      monaco.current = mon;
      editor.current = ed;
      editor.current?.updateOptions({
        fontFamily: fontFor(appearanceRef.current).family,
        fontSize: appearanceRef.current.fontSize,
        minimap: {
          enabled: false,
        },
        theme: codeTheme(),
        scrollBeyondLastLine: false,
        readOnly: disabled,
        lineNumbers: lineNumberTransform ?? "on",
        renderValidationDecorations: "on",
        folding: false,
        quickSuggestions: {
          other: "inline",
        },
      });

      document.fonts.ready.then(() => {
        monaco.current?.editor.remeasureFonts();
      });

      doDecorations();
      calculateHeight();
      editor.current?.onDidChangeCursorPosition((e) => {
        const index = editor.current?.getModel()?.getOffsetAt(e.position);
        if (index !== undefined) {
          onCursorPositionChange?.(index);
        }
      });
      const model = editor.current?.getModel();
      model?.setEOL(monacoT.editor.EndOfLineSequence.LF);
      setEditorReady(true);
    },
    [codeTheme],
  );

  useEffect(() => {
    if (editor.current === undefined) return;
    editor.current.updateOptions({ lineNumbers: lineNumberTransform ?? "on" });
  }, [lineNumberTransform]);

  // Set themes
  useEffect(() => {
    if (editor.current === undefined) return;
    if (monaco.current) {
      defineMonacoTheme(monaco.current, resolvedTheme, appearance.accent);
    }
    editor.current.updateOptions({ theme: codeTheme() });
  }, [editor, codeTheme, editorReady]);

  // Code font, size, ligatures and rainbow brackets from Settings.
  useEffect(() => {
    const ed = editor.current;
    if (ed === undefined) return;
    const font = fontFor(appearance);
    ed.updateOptions({
      fontFamily: font.family,
      fontSize: appearance.fontSize,
      fontLigatures: appearance.ligatures && font.ligatures,
      bracketPairColorization: { enabled: appearance.rainbowBrackets },
      matchBrackets: appearance.rainbowBrackets ? "always" : "never",
    });
    setBracketColors(ed, appearance.rainbowBrackets);
    // Re-measure once the face has loaded, or the cursor drifts.
    const first = font.family.split(",")[0].trim();
    let cancelled = false;
    document.fonts
      ?.load(`${appearance.fontSize}px ${first}`)
      .then(() => {
        if (cancelled) return;
        monaco.current?.editor.remeasureFonts();
        calculateHeight();
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [
    editorReady,
    appearance.font,
    appearance.fontSize,
    appearance.ligatures,
    appearance.rainbowBrackets,
  ]);

  // Bracket colouring is also a per-model option; keep it in step on swaps.
  useEffect(() => {
    const ed = editor.current;
    if (!ed) return;
    const sub = ed.onDidChangeModel(() =>
      setBracketColors(ed, appearanceRef.current.rainbowBrackets),
    );
    return () => sub.dispose();
  }, [editorReady]);

  // Rainbow indentation bands.
  useEffect(() => {
    if (!editorReady || !editor.current || !appearance.rainbowIndent) return;
    return attachRainbowIndent(editor.current);
  }, [editorReady, appearance.rainbowIndent]);

  // Prevent editing disabled editors
  useEffect(() => {
    if (editor.current === undefined) return;
    editor.current.updateOptions({
      readOnly: disabled,
      renderValidationDecorations: "on",
    });
  }, [editor, disabled]);

  // Add error markers on parse failure
  useEffect(() => {
    if (!editor.current) return;
    if (!monaco.current) return;
    const model = editor.current.getModel();
    if (model === null) return;
    if (error === undefined || error.span === undefined) {
      monaco.current.editor.setModelMarkers(model, language, []);
      return;
    }

    const startPos = model.getPositionAt(error.span.start);
    const endPos = model.getPositionAt(error.span.end);

    monaco.current.editor.setModelMarkers(model, language, [
      {
        message: error.message,
        startColumn: startPos.column,
        startLineNumber: startPos.lineNumber,
        endColumn: endPos.column,
        endLineNumber: endPos.lineNumber,
        severity: 8, // monacoT.MarkerSeverity.Error,
      },
    ]);
  }, [error, language, editorReady]);

  const onValueChange = (v = "") => {
    calculateHeight();
    onChange(v);
  };

  return (
    <MonacoEditor
      options={{
        readOnly: disabled,
        bracketPairColorization: { enabled: appearance.rainbowBrackets },
        matchBrackets: appearance.rainbowBrackets ? "always" : "never",
      }}
      theme={codeTheme()}
      beforeMount={(mon) => {
        defineMonacoTheme(mon, resolvedTheme, appearance.accent);
      }}
      value={value}
      language={language}
      path={path}
      onChange={onValueChange}
      onMount={onMount}
      height={dynamicHeight ? height : undefined}
    />
  );
};

export default Monaco;
