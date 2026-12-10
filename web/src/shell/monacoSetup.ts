// Use the bundled monaco-editor instead of @monaco-editor/react's default
// jsdelivr CDN copy. The bundle is same-origin and precached by the service
// worker, so the editor works offline, and the app no longer loads Monaco twice.
import { loader } from "@monaco-editor/react";
import * as monaco from "monaco-editor";
import EditorWorker from "monaco-editor/editor/editor.worker.js?worker";
import "./monacoReset.scss";

// The app only uses Monarch languages, which need the generic editor worker.
self.MonacoEnvironment = {
  getWorker: () => new EditorWorker(),
};

loader.config({ monaco });

// Muhlenberg CSI 240 editor themes: ink on paper, one orange accent, matching
// src/pico/muhlenberg.scss. Monaco needs literal hex values. Called from the
// editor's beforeMount with the instance that actually renders the editor.
export function defineCsiThemes(mon: typeof monaco) {
  mon.editor.defineTheme("csi-paper", {
    base: "vs",
    inherit: true,
    rules: [
      { token: "", foreground: "23211d" },
      { token: "comment", foreground: "6a6458", fontStyle: "italic" },
      { token: "keyword", foreground: "23211d", fontStyle: "bold" },
      { token: "keyword.chip", foreground: "23211d", fontStyle: "bold" },
      { token: "number", foreground: "6a6458" },
      { token: "constant", foreground: "6a6458" },
      { token: "string", foreground: "2e7a4d" },
      { token: "identifier", foreground: "23211d" },
      { token: "operator", foreground: "6a6458" },
      { token: "delimiter", foreground: "6a6458" },
      { token: "annotation", foreground: "6a6458", fontStyle: "italic" },
    ],
    colors: {
      "editor.background": "#fbf8f1",
      "editor.foreground": "#23211d",
      "editorLineNumber.foreground": "#b3ac9d",
      "editorLineNumber.activeForeground": "#6a6458",
      "editor.lineHighlightBackground": "#f4f0e6",
      "editor.lineHighlightBorder": "#00000000",
      "editor.selectionBackground": "#f6c9b3",
      "editor.inactiveSelectionBackground": "#efe2d6",
      "editorCursor.foreground": "#e8551b",
      "editorIndentGuide.background1": "#e6e0d2",
      "editorWhitespace.foreground": "#d6cfbf",
      "editorGutter.background": "#fbf8f1",
      "editorWidget.background": "#fbf8f1",
      "editorWidget.border": "#d6cfbf",
      "editorSuggestWidget.background": "#fbf8f1",
      "editorSuggestWidget.border": "#d6cfbf",
      "editorSuggestWidget.selectedBackground": "#fbe2d4",
      "scrollbarSlider.background": "#d6cfbf80",
      "scrollbarSlider.hoverBackground": "#a59e90a0",
    },
  });

  mon.editor.defineTheme("csi-night", {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "", foreground: "ece6d7" },
      { token: "comment", foreground: "9a9384", fontStyle: "italic" },
      { token: "keyword", foreground: "ece6d7", fontStyle: "bold" },
      { token: "keyword.chip", foreground: "ece6d7", fontStyle: "bold" },
      { token: "number", foreground: "aaa293" },
      { token: "constant", foreground: "aaa293" },
      { token: "string", foreground: "8fd1a8" },
      { token: "identifier", foreground: "ece6d7" },
      { token: "operator", foreground: "aaa293" },
      { token: "delimiter", foreground: "aaa293" },
      { token: "annotation", foreground: "aaa293", fontStyle: "italic" },
    ],
    colors: {
      "editor.background": "#1d1c17",
      "editor.foreground": "#ece6d7",
      "editorLineNumber.foreground": "#5c574c",
      "editorLineNumber.activeForeground": "#aaa293",
      "editor.lineHighlightBackground": "#24231d",
      "editor.lineHighlightBorder": "#00000000",
      "editor.selectionBackground": "#5a3220",
      "editor.inactiveSelectionBackground": "#3b2a20",
      "editorCursor.foreground": "#ff7a3c",
      "editorIndentGuide.background1": "#2a2822",
      "editorWhitespace.foreground": "#3a372f",
      "editorGutter.background": "#1d1c17",
      "editorWidget.background": "#1d1c17",
      "editorWidget.border": "#3a372f",
      "editorSuggestWidget.background": "#1d1c17",
      "editorSuggestWidget.border": "#3a372f",
      "editorSuggestWidget.selectedBackground": "#3b2216",
      "scrollbarSlider.background": "#3a372f80",
      "scrollbarSlider.hoverBackground": "#6f695da0",
    },
  });
}
