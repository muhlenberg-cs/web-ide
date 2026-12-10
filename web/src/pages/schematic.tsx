// Muhlenberg fork: the CSI 240 schematic viewer, embedded in the Hardware
// Simulator. The viewer lives at /csi240/schematic/ on the same site and runs
// in an iframe; the two talk with postMessage (protocol in the viewer's
// viewer.js, "Embed mode"). The IDE stays in charge of the HDL, the input pins
// and the clock; the viewer draws the circuit and mirrors them.

import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import type { ChipSim } from "@nand2tetris/components/stores/chip.store.js";
import { HIGH, LOW } from "@nand2tetris/simulator/chip/chip.js";
import { Clock } from "@nand2tetris/simulator/chip/clock.js";
import { useContext, useEffect, useRef, useState } from "react";
import { AppContext } from "../App.context";
import { themeVars } from "../appearance/apply";

/** Where the viewer lives. In development the IDE runs on localhost, so it
 * borrows the published viewer; the built IDE uses the copy on its own site. */
export const SCHEMATIC_URL = import.meta.env.DEV
  ? "https://muhlenberg-cs.github.io/csi240/schematic/"
  : `${window.location.origin}/csi240/schematic/`;
const SCHEMATIC_ORIGIN = new URL(SCHEMATIC_URL).origin;
const EMBED_SRC = `${SCHEMATIC_URL}?embed=1&v=13`;

type ClockAction = "tick" | "tock" | "step" | "reset";

/** Whether the IDE clock has moved since its last reset. */
function clockMoved(): boolean {
  let moved = false;
  Clock.subscribe(({ level, ticks }) => {
    moved = level === HIGH || ticks > 0;
  }).unsubscribe();
  return moved;
}

type ViewerMessage =
  | { type: "csi240:ready" }
  | { type: "csi240:goto"; line: number }
  | { type: "csi240:open"; chip: string }
  | { type: "csi240:input"; name: string; value: number }
  | { type: "csi240:clock"; action: ClockAction };

/** The part calls in a chip's PARTS section, ignoring comments. Stubs and
 * BUILTIN chips have none, so the viewer uses its own built-in version. */
function partsOf(source: string): string[] {
  const body =
    source.replace(/\/\/.*$|\/\*[\s\S]*?\*\//gm, "").split(/PARTS\s*:/)[1] ??
    "";
  return [...body.matchAll(/([A-Za-z_]\w*)\s*\(/g)].map((match) => match[1]);
}

/**
 * The text the viewer draws: the main chip first (so line numbers match the
 * editor), then every chip the student wrote in the same folder that it uses,
 * directly or through another of their chips.
 */
export function schematicSource(
  main: string,
  hdl: string,
  files: { name: string; content: string }[],
): string {
  const sources = new Map<string, string>();
  for (const file of files) {
    const name =
      file.name
        .split("/")
        .pop()
        ?.replace(/\.hdl$/, "") ?? "";
    sources.set(name, file.content);
  }
  sources.set(main, hdl);
  const used = new Set<string>([main]);
  const queue = [main];
  while (queue.length) {
    for (const name of partsOf(sources.get(queue.shift() ?? "") ?? "")) {
      if (
        !used.has(name) &&
        sources.has(name) &&
        partsOf(sources.get(name) ?? "").length
      ) {
        used.add(name);
        queue.push(name);
      }
    }
  }
  // Keep the main chip's leading lines so line numbers match the editor.
  const all = [...used].map((name, i) => {
    const text = sources.get(name) ?? "";
    return i === 0 ? text.trimEnd() : text.trim();
  });
  return `${all.join("\n\n")}\n`;
}

/** The same text as a #hdl= link for the viewer in its own tab. */
export function schematicLink(source: string): string {
  const bytes = new TextEncoder().encode(source);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  const encoded = btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
  return `${SCHEMATIC_URL}#hdl=${encoded}`;
}

export const SchematicView = (props: {
  /** Full source for the viewer, or undefined when there is nothing to draw. */
  source: string | undefined;
  chipName: string;
  /** Why there is nothing to draw, shown instead of the drawing. */
  emptyReason?: string;
  sim: ChipSim;
  onGoto: (line: number) => void;
  onOpenChip: (chip: string) => void;
  onInput: (name: string, value: number) => void;
  onClock: (action: ClockAction) => void;
}) => {
  const { appearance, resolvedTheme } = useContext(AppContext);
  const frame = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  // Latest props for the message handler, which is installed once.
  const latest = useRef(props);
  latest.current = props;

  const post = (message: object) => {
    frame.current?.contentWindow?.postMessage(message, SCHEMATIC_ORIGIN);
  };

  const inputValues = (sim: ChipSim) =>
    Object.fromEntries(
      sim.inPins.map(({ pin }) => [pin.name, pin.busVoltage] as const),
    );

  const themeMessage = () => ({
    type: "csi240:theme",
    dark: resolvedTheme.dark,
    vars: themeVars(resolvedTheme, appearance),
  });
  const latestTheme = useRef(themeMessage);
  latestTheme.current = themeMessage;

  useEffect(() => {
    const onMessage = (ev: MessageEvent) => {
      if (ev.source !== frame.current?.contentWindow) return;
      if (ev.origin !== SCHEMATIC_ORIGIN) return;
      const msg = ev.data as ViewerMessage;
      if (typeof msg?.type !== "string") return;
      const p = latest.current;
      switch (msg.type) {
        case "csi240:ready":
          setReady(true);
          setFailed(false);
          post(latestTheme.current());
          if (p.source) {
            post({ type: "csi240:source", hdl: p.source, chip: p.chipName });
            post({ type: "csi240:inputs", values: inputValues(p.sim) });
            // A fresh drawing starts at time 0; bring the IDE back there too
            // so the two clocks and the saved values agree.
            if (clockMoved()) p.onClock("reset");
          }
          break;
        case "csi240:goto":
          if (Number.isInteger(msg.line)) p.onGoto(msg.line);
          break;
        case "csi240:open":
          if (typeof msg.chip === "string") p.onOpenChip(msg.chip);
          break;
        case "csi240:input":
          if (typeof msg.name === "string" && Number.isFinite(msg.value)) {
            p.onInput(msg.name, msg.value);
          }
          break;
        case "csi240:clock":
          if (["tick", "tock", "step", "reset"].includes(msg.action)) {
            p.onClock(msg.action);
          }
          break;
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  // If the viewer never says hello (offline, blocked), say so.
  useEffect(() => {
    if (ready) return;
    const timer = setTimeout(() => setFailed(true), 10000);
    return () => clearTimeout(timer);
  }, [ready]);

  useEffect(() => {
    if (ready) post(themeMessage());
  }, [ready, appearance, resolvedTheme]);

  // Send the source a moment after typing stops, then the pins on top of it.
  useEffect(() => {
    if (!ready || !props.source) return;
    const timer = setTimeout(() => {
      post({ type: "csi240:source", hdl: props.source, chip: props.chipName });
      if (!latest.current.sim.pending) {
        post({
          type: "csi240:inputs",
          values: inputValues(latest.current.sim),
        });
      }
      if (clockMoved()) latest.current.onClock("reset");
    }, 300);
    return () => clearTimeout(timer);
  }, [ready, props.source, props.chipName]);

  useEffect(() => {
    // Inputs the IDE has not evaluated yet wait for Eval, as in the Pins tab.
    if (ready && props.source && !props.sim.pending) {
      post({ type: "csi240:inputs", values: inputValues(props.sim) });
    }
  }, [ready, props.sim]);

  // Every clock move, from the Clock button, the test runner or the drawing.
  useEffect(() => {
    if (!ready) return;
    let first = true;
    const subscription = Clock.subscribe(({ level, ticks }) => {
      if (first) {
        first = false; // the current state on subscribing, not a move
        return;
      }
      const action =
        ticks === 0 && level === LOW
          ? "reset"
          : level === HIGH
            ? "tick"
            : "tock";
      // The test runner sets inputs and ticks within one frame, before React
      // re-renders, so send the live input values ahead of the clock move.
      const chip = latest.current.sim.chip[0];
      if (chip && action !== "reset") {
        const values = Object.fromEntries(
          [...chip.ins.entries()].map((pin) => [pin.name, pin.busVoltage]),
        );
        post({ type: "csi240:inputs", values });
      }
      post({ type: "csi240:clock", action });
    });
    return () => subscription.unsubscribe();
  }, [ready]);

  return (
    <div className="schematic-view">
      <iframe
        ref={frame}
        src={EMBED_SRC}
        title={t`Circuit drawing of ${props.chipName}`}
        hidden={!!props.emptyReason}
      />
      {props.emptyReason && (
        <p className="schematic-note">{props.emptyReason}</p>
      )}
      {!props.emptyReason && failed && !ready && (
        <p className="schematic-note">
          <Trans>
            The drawing could not load. It needs an internet connection; try
            again when you are online.
          </Trans>
        </p>
      )}
    </div>
  );
};
