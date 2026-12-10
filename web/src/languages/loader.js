import { AsmLanguage } from "./asm";
import { CmpLanguage } from "./cmp";
import { JackLanguage } from "./jack";
import { HdlLanguage, HdlSnippets } from "./hdl";
import { TstLanguage } from "./tst";
import { VmLanguage } from "./vm";

const LANGUAGES = {
  hdl: HdlLanguage,
  cmp: CmpLanguage,
  tst: TstLanguage,
  vm: VmLanguage,
  asm: AsmLanguage,
  jack: JackLanguage,
};

const SNIPPETS = {
  hdl: HdlSnippets,
};

// Bracket pairs let Monaco match and (when Settings asks) rainbow-colour them.
const BRACKETS = [
  ["{", "}"],
  ["[", "]"],
  ["(", ")"],
];

// Pairs are only registered while rainbow brackets is on: that is what
// switches Monaco's bracket colouring on and off for every open editor.
let bracketsOn = false;
const config = () => ({
  brackets: bracketsOn ? BRACKETS : [],
  autoClosingPairs: [],
  surroundingPairs: [],
});

export async function setBracketPairs(enabled) {
  if (enabled === bracketsOn) return;
  bracketsOn = enabled;
  await import("../shell/monacoSetup");
  const { loader } = await import("@monaco-editor/react");
  const { languages } = await loader.init();
  for (const id of Object.keys(LANGUAGES)) {
    languages.setLanguageConfiguration(id, config());
  }
}

let lock = false;
export async function registerLanguages() {
  if (lock) return;
  lock = true;
  // Point the loader at the bundled Monaco (and load the editor reset
  // styles) before the first init, so the CDN copy is never fetched.
  await import("../shell/monacoSetup");
  const { loader } = await import("@monaco-editor/react");
  const { languages } = await loader.init();
  for (const [id, language] of Object.entries(LANGUAGES)) {
    languages.register({ id });
    languages.setMonarchTokensProvider(id, language);
    languages.setLanguageConfiguration(id, config());

    if (SNIPPETS[id]) {
      languages.registerCompletionItemProvider(id, SNIPPETS[id]);
    }
  }
  lock = false;
}

export async function reloadHdlLanguage() {
  await import("../shell/monacoSetup");
  const { loader } = await import("@monaco-editor/react");
  const { languages } = await loader.init();
  languages.setMonarchTokensProvider("hdl", HdlLanguage);
}