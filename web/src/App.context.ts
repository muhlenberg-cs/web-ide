import { FileSystem } from "@davidsouther/jiffies/fs.ts";
import { useDialog } from "@nand2tetris/components/dialog.js";
import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { resolveTheme, writeBootCache } from "./appearance/apply";
import { readAppearance, writeAppearance } from "./appearance/store";
import { THEME_BY_ID } from "./appearance/themes";
import { type Appearance, DEFAULT_APPEARANCE } from "./appearance/types";
import type { GuideTopic } from "./guide/topics";
import { useFilePicker } from "./shell/file_select";
import { useTracking } from "./tracking";

export type Theme = "light" | "dark" | "system";

const THEME_KEY = "/theme";

const isTheme = (v: unknown): v is Theme =>
  v === "light" || v === "dark" || v === "system";

function readStoredTheme(): Theme {
  const stored = localStorage.getItem(THEME_KEY);
  return isTheme(stored) ? stored : "system";
}

function writeStoredTheme(theme: Theme): void {
  localStorage.setItem(THEME_KEY, theme);
}

export function useMonaco() {
  const canUseMonaco = true;
  const monacoParam = new URLSearchParams(window.location.search).get("monaco");
  const [wantsMonaco, setWantsMonaco] = useState(
    canUseMonaco && monacoParam !== "0",
  );
  const toggleMonaco = useCallback(
    (pleaseUseMonaco: boolean) => {
      if (canUseMonaco && pleaseUseMonaco) {
        setWantsMonaco(true);
      } else {
        setWantsMonaco(false);
      }
    },
    [canUseMonaco],
  );

  return {
    canUse: canUseMonaco,
    wants: wantsMonaco,
    toggle: toggleMonaco,
  };
}

const DARK_QUERY = "(prefers-color-scheme: dark)";

function useSystemDark(): boolean {
  const [dark, setDark] = useState(
    () => window.matchMedia?.(DARK_QUERY).matches ?? false,
  );
  useEffect(() => {
    const mq = window.matchMedia?.(DARK_QUERY);
    if (!mq) return;
    const onChange = () => setDark(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return dark;
}

/** The guide dialog (Muhlenberg fork): open on a page, switch pages, close. */
function useGuide() {
  const [isOpen, setOpen] = useState(false);
  const [topic, setTopic] = useState<GuideTopic>("chip");
  return {
    isOpen,
    topic,
    open(page: GuideTopic) {
      setTopic(page);
      setOpen(true);
    },
    show(page: GuideTopic) {
      setTopic(page);
    },
    close() {
      setOpen(false);
    },
  };
}

export function useAppContext(_fs: FileSystem = new FileSystem()) {
  const [theme, setTheme] = useState<Theme>(readStoredTheme);
  const [appearance, setAppearanceState] = useState<Appearance>(readAppearance);
  const systemDark = useSystemDark();

  useEffect(() => {
    writeStoredTheme(theme);
  }, [theme]);

  useEffect(() => {
    writeAppearance(appearance);
    writeBootCache(appearance, theme);
  }, [appearance, theme]);

  const setAppearance = useCallback(
    (patch: Partial<Appearance>) =>
      setAppearanceState((prev) => ({ ...prev, ...patch })),
    [],
  );

  const resolvedTheme = useMemo(
    () => resolveTheme(appearance, theme, systemDark),
    [appearance, theme, systemDark],
  );

  return {
    monaco: useMonaco(),
    settings: useDialog(),
    guide: useGuide(),
    filePicker: useFilePicker(),
    tracking: useTracking(),
    theme,
    setTheme,
    appearance,
    setAppearance,
    resolvedTheme,
    systemDark,
  };
}

export const AppContext = createContext<ReturnType<typeof useAppContext>>({
  monaco: {
    canUse: true,
    wants: true,
    toggle() {
      return undefined;
    },
  },
  filePicker: {
    close() {
      return undefined;
    },
    open() {
      return undefined;
    },
    select(options: FilePickerOptions) {
      return Promise.reject("");
    },
    isOpen: false,
    suffix: undefined,
  } as ReturnType<typeof useFilePicker>,
  settings: {
    close() {
      return undefined;
    },
    open() {
      return undefined;
    },
    isOpen: false,
  },
  guide: {
    isOpen: false,
    topic: "chip",
    open() {
      return undefined;
    },
    show() {
      return undefined;
    },
    close() {
      return undefined;
    },
  },
  tracking: {
    canTrack: false,
    haveAsked: false,
    accept() {
      return undefined;
    },
    reject() {
      return undefined;
    },
    trackEvent() {
      return undefined;
    },
    trackPage() {
      return undefined;
    },
  },
  theme: "system",
  setTheme() {
    return undefined;
  },
  appearance: DEFAULT_APPEARANCE,
  setAppearance() {
    return undefined;
  },
  resolvedTheme: THEME_BY_ID["csi-paper"],
  systemDark: false,
});
