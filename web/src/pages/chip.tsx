import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import {
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import "./chip.scss";

import { isErr, Ok } from "@davidsouther/jiffies/result.ts";
import { makeVisualizationsWithId } from "@nand2tetris/components/chips/visualizations.js";
import { Clockface } from "@nand2tetris/components/clockface.js";
import {
  FullPinout,
  PinContext,
  PinResetDispatcher,
} from "@nand2tetris/components/pinout.js";
import { useStateInitializer } from "@nand2tetris/components/react.js";
import { BaseContext } from "@nand2tetris/components/stores/base.context.js";
import { hasBuiltinChip } from "@nand2tetris/simulator/chip/builtins/index.js";
import { Clock } from "@nand2tetris/simulator/chip/clock.js";
import { HDL } from "@nand2tetris/simulator/languages/hdl.js";
import { Timer } from "@nand2tetris/simulator/timer.js";
import { AppContext } from "../App.context";
import { registerCustomChip, resetCustomChips } from "../languages/hdl";
import { reloadHdlLanguage } from "../languages/loader";
import { PageContext } from "../Page.context";
import { Icon } from "../pico/icon";
import { Editor } from "../shell/editor";
import { Accordian, Panel } from "../shell/panel";
import { TestPanel } from "../shell/test_panel";
import { zip } from "../shell/zip";
import { SchematicView, schematicLink, schematicSource } from "./schematic";

const CHIP_VIEW_KEY = "/chip-view";

interface CompileInput {
  hdl: string;
  tst: string;
  cmp: string;
  tstDir: string;
}

export const Chip = () => {
  const { setStatus, localFsRoot } = useContext(BaseContext);
  const { stores, setTool } = useContext(PageContext);
  const { tracking, filePicker } = useContext(AppContext);
  const { state, actions, dispatch } = stores.chip;

  const [hdl, setHdl] = useStateInitializer(state.files.hdl);
  const [tst, setTst] = useStateInitializer(state.files.tst);
  const [cmp, setCmp] = useStateInitializer(state.files.cmp);
  const [out, setOut] = useStateInitializer(state.files.out);
  const [tstDir, setTstDir] = useStateInitializer(state.dir);
  const [tstPath, setTstPath] = useState<string>();

  useEffect(() => {
    if (tstPath) {
      setTstDir(tstPath?.split("/").slice(0, -1).join("/"));
    }
  }, [tstPath]);

  useEffect(() => {
    if (!tstDir) return;
    // Guard against race conditions when changing project
    let active = true;

    const scanAndRegister = async () => {
      const files = await actions.getProjectFiles();
      let changed = resetCustomChips();

      for (const file of files) {
        const chipNameFromPath = file.name
          .split("/")
          .pop()
          ?.replace(".hdl", "");

        if (chipNameFromPath && hasBuiltinChip(chipNameFromPath)) {
          continue;
        }

        const content = await file.content;
        const parsed = HDL.parse(content);
        if (isErr(parsed)) {
          continue;
        }

        const hdl = Ok(parsed);
        const chipName = hdl.name.value;

        if (hasBuiltinChip(chipName)) {
          continue;
        }

        const ins = hdl.ins.map(({ pin }: { pin: string }) => pin.toString());
        const outs = hdl.outs.map(({ pin }: { pin: string }) => pin.toString());

        const pins = [...ins, ...outs];
        const signature = `${chipName}(${pins.map((p) => `${p}= `).join(", ")});`;

        if (registerCustomChip(chipName, signature)) {
          changed = true;
        }
      }

      if (changed && active) {
        reloadHdlLanguage();
      }
    };

    scanAndRegister();

    // Cleanup function
    return () => {
      active = false;
    };
  }, [tstDir, actions]);

  useEffect(() => {
    setTool("chip");
  }, [setTool]);

  useEffect(() => {
    tracking.trackPage("/chip");
  }, [tracking]);

  useEffect(() => {
    tracking.trackEvent("action", "setProject", state.controls.project);
    tracking.trackEvent("action", "setChip", state.controls.chipName);
  }, []);

  const doEval = useCallback(() => {
    actions.eval();
    tracking.trackEvent("action", "eval");
  }, [actions, tracking]);

  const compile = useRef<(files?: Partial<CompileInput>) => void>(
    () => undefined,
  );
  compile.current = async (files: Partial<CompileInput> = {}) => {
    const hdlToCompile = state.controls.usingBuiltin
      ? files.hdl
      : (files.hdl ?? hdl);
    await actions.updateFiles({
      hdl: hdlToCompile,
      tst: files.tst ?? tst,
      cmp: files.cmp ?? cmp,
      tstPath: files.tstDir ?? tstDir,
    });
  };

  useEffect(() => {
    compile.current({ tst, cmp, tstDir });
    actions.reset();
  }, [tst, cmp, tstDir]);

  const runner = useRef<Timer | undefined>(undefined);
  useEffect(() => {
    runner.current = new (class ChipTimer extends Timer {
      async reset(): Promise<void> {
        await compile.current();
        await actions.reset();
      }

      override finishFrame(): void {
        super.finishFrame();
        dispatch.current({ action: "updateTestStep" });
      }

      async tick(): Promise<boolean> {
        return await actions.stepTest();
      }

      toggle(): void {
        dispatch.current({ action: "updateTestStep" });
      }
    })();

    return () => {
      runner.current?.stop();
    };
  }, [compile, actions, dispatch]);

  const clockActions = useMemo(
    () => ({
      toggle() {
        actions.clock();
        tracking.trackEvent("action", "toggleClock");
      },
      reset() {
        tracking.trackEvent("action", "resetClock");
        actions.reset();
      },
    }),
    [actions],
  );

  const toggleUseBuiltin = () => {
    actions.toggleBuiltin();
    pinResetDispatcher.reset();
  };

  const loadFile = async () => {
    const path = await filePicker.select({ suffix: "hdl" });
    actions.loadChip(path.path);
  };

  const downloadRef = useRef<HTMLAnchorElement>(null);

  const downloadProject = async () => {
    if (!downloadRef.current) {
      return;
    }

    const files = await actions.getProjectFiles();
    const url = await zip(files);
    downloadRef.current.href = url;
    downloadRef.current.download = `${state.controls.project}`;
    downloadRef.current.click();

    URL.revokeObjectURL(url);
  };

  // Muhlenberg fork: the schematic viewer, as a tab beside the pins and in
  // its own browser tab. It draws this chip plus any of the student's own
  // chips it uses from the same folder.
  const [chipView, setChipView] = useState<"pins" | "schematic">(() =>
    localStorage.getItem(CHIP_VIEW_KEY) === "schematic" ? "schematic" : "pins",
  );
  const [schematicOpened, setSchematicOpened] = useState(
    chipView === "schematic",
  );
  const showView = (view: "pins" | "schematic") => {
    setChipView(view);
    if (view === "schematic") setSchematicOpened(true);
    try {
      localStorage.setItem(CHIP_VIEW_KEY, view);
    } catch {
      // Not fatal: the choice just isn't remembered.
    }
  };
  const [gotoLine, setGotoLine] = useState<number>();
  useEffect(() => {
    setGotoLine(undefined);
  }, [state.controls.project, state.controls.chipName]);
  // Clear first so a second click on the same part highlights it again.
  const gotoFromDrawing = (line: number) => {
    setGotoLine(undefined);
    requestAnimationFrame(() => setGotoLine(line));
  };

  const [projectFiles, setProjectFiles] = useState<
    { name: string; content: string }[]
  >([]);
  useEffect(() => {
    if (!schematicOpened) return;
    let active = true;
    (async () => {
      const files = await actions.getProjectFiles();
      const read = await Promise.all(
        files.map(async (file) => ({
          name: file.name,
          content: await file.content,
        })),
      );
      if (active) setProjectFiles(read);
    })();
    return () => {
      active = false;
    };
    // Re-read when the folder or the chip changes; edits to the open chip
    // come from the editor itself.
  }, [
    schematicOpened,
    state.controls.project,
    state.controls.chipName,
    tstDir,
  ]);

  const drawable =
    state.controls.chipName != "" && !state.controls.usingBuiltin;
  const viewerSource = useMemo(
    () =>
      drawable
        ? schematicSource(state.controls.chipName, hdl, projectFiles)
        : undefined,
    [drawable, state.controls.chipName, hdl, projectFiles],
  );

  const openSchematic = async () => {
    // Open the tab inside the click so popup blockers allow it, then fill it.
    const win = window.open("", "_blank");
    const files = await actions.getProjectFiles();
    const read = await Promise.all(
      files.map(async (file) => ({
        name: file.name,
        content: await file.content,
      })),
    );
    const url = schematicLink(
      schematicSource(state.controls.chipName, hdl, read),
    );
    if (win) {
      win.opener = null;
      win.location.href = url;
    } else {
      window.location.href = url;
    }
  };

  // Open one of the student's chips from the folder the drawing came from.
  const openChipByName = (name: string) => {
    if (!state.dir) return;
    if (!projectFiles.some((file) => file.name === `${name}.hdl`)) return;
    actions.loadChip(`${state.dir}/${name}.hdl`);
  };

  const setInputFromDrawing = (name: string, value: number) => {
    const pin = state.sim.chip[0]?.ins.get(name);
    if (!pin || state.sim.invalid) return;
    if (pin.busVoltage === value) return;
    pin.busVoltage = value;
    actions.eval();
  };

  const clockFromDrawing = (action: "tick" | "tock" | "step" | "reset") => {
    if (state.sim.invalid || !state.sim.clocked) return;
    const clock = Clock.get();
    if (action === "reset") {
      clockActions.reset();
    } else if (action === "tick") {
      if (clock.isLow) clockActions.toggle();
    } else if (action === "tock") {
      if (clock.isHigh) clockActions.toggle();
    } else {
      if (clock.isLow) clockActions.toggle();
      clockActions.toggle();
    }
  };

  const selectors = (
    <>
      <fieldset
        role="group"
        data-tooltip={t`Open an HDL file using this menu`}
        data-placement="bottom"
      >
        <select
          value={state.controls.project}
          onChange={({ target: { value } }) => {
            actions.setProject(value);
          }}
          data-testid="project-picker"
        >
          {state.controls.projects.map((project) => (
            <option key={project} value={project}>
              {`Project ${project.replace(/^0/, "")}`}
            </option>
          ))}
        </select>
        <select
          value={state.controls.chipName}
          onChange={({ target: { value } }) => {
            if (value != "") {
              let path = `/${state.controls.project}/${value}.hdl`;
              if (!localFsRoot) {
                path = `/projects${path}`;
              }
              actions.loadChip(path);
            }
          }}
          data-testid="chip-picker"
        >
          {state.controls.chipName == "" && <option></option>}
          {state.controls.chips.map((chip) => (
            <option key={chip} value={chip}>
              {chip}
            </option>
          ))}
        </select>
      </fieldset>
    </>
  );
  const hdlPanel = (
    <Panel
      className="_hdl_panel"
      isEditorPanel={true}
      header={
        <>
          <div tabIndex={0}>HDL</div>
          <label
            style={{
              visibility: hasBuiltinChip(state.controls.chipName)
                ? "visible"
                : "hidden",
            }}
          >
            <input
              type="checkbox"
              role="switch"
              checked={state.controls.usingBuiltin}
              onChange={toggleUseBuiltin}
            />
            <Trans>Builtin</Trans>
          </label>
          <div style={{ width: "30px" }}></div>
          <div className="flex-4">{selectors}</div>
          <fieldset role="group">
            <button
              data-tooltip={t`Open an HDL file directly`}
              data-placement="bottom"
              onClick={loadFile}
            >
              <Icon name="folder_open" />
            </button>
            <a ref={downloadRef} style={{ display: "none" }} />
            <button
              onClick={downloadProject}
              data-tooltip={t`Download .hdl files`}
              data-placement="left"
            >
              <Icon name="download" />
            </button>
            <button
              className="schematic-button"
              aria-label={t`Open the schematic viewer in a new tab`}
              onClick={openSchematic}
              disabled={state.controls.chipName == ""}
              data-tooltip={t`Open the schematic viewer in a new tab`}
              data-placement="left"
            >
              <Icon name="open_in_new" />
            </button>
          </fieldset>
        </>
      }
    >
      <Editor
        className="flex-1"
        value={hdl}
        error={state.controls.error}
        highlight={gotoLine}
        onChange={async (source) => {
          setGotoLine(undefined);
          setHdl(source);
          if (!state.controls.usingBuiltin) {
            actions.saveChip(source);
          }
          compile.current(state.controls.usingBuiltin ? {} : { hdl: source });
        }}
        grammar={HDL.parser}
        language={"hdl"}
        path={`${state.controls.project}/${state.controls.chipName}.hdl`}
        disabled={state.controls.usingBuiltin || state.controls.chipName == ""}
      />
    </Panel>
  );

  const [inputValid, setInputValid] = useState(true);

  const showCannotTestError = () => {
    setStatus(t`Cannot test a chip that has syntax errors`);
  };

  const evalIfCan = () => {
    if (state.sim.invalid) {
      showCannotTestError();
      return;
    }
    doEval();
  };

  const chipButtons = (
    <fieldset role="group">
      <button
        onClick={evalIfCan}
        onKeyDown={evalIfCan}
        disabled={!state.sim.pending || !inputValid}
      >
        <Trans>Eval</Trans>
      </button>
      <button
        onClick={() => {
          if (state.sim.invalid) {
            showCannotTestError();
            return;
          }
          clockActions.reset();
        }}
        style={{ maxWidth: "initial" }}
        disabled={!state.sim.clocked}
      >
        <Trans>Reset</Trans>
      </button>
      <button
        onClick={() => {
          if (state.sim.invalid) {
            showCannotTestError();
            return;
          }
          clockActions.toggle();
        }}
        style={{ minWidth: "7em", textAlign: "start" }}
        disabled={!state.sim.clocked}
      >
        <Trans>Clock</Trans>:{"\u00a0"}
        <Clockface />
      </button>
    </fieldset>
  );

  const visualizations: [string, ReactNode][] = makeVisualizationsWithId(
    {
      parts: state.sim.chip,
    },
    () => {
      dispatch.current({ action: "updateChip" });
    },
    state.controls.visualizationParameters,
  );

  const pinResetDispatcher = new PinResetDispatcher();

  const pinsPanel = (
    <Panel
      className="_parts_panel"
      header={
        <>
          <div>
            <Trans>Chip</Trans> {state.controls.chipName}
          </div>
          <fieldset
            role="radiogroup"
            className="chip-view-switch"
            aria-label={t`Show the chip as`}
          >
            <label>
              <input
                type="radio"
                name="chip-view"
                checked={chipView === "pins"}
                onChange={() => showView("pins")}
              />
              <Trans>Pins</Trans>
            </label>
            <label>
              <input
                type="radio"
                name="chip-view"
                checked={chipView === "schematic"}
                onChange={() => showView("schematic")}
              />
              <span aria-hidden="true">
                <Icon name="schema" />
              </span>
              <Trans>Schematic</Trans>
            </label>
          </fieldset>
          {chipButtons}
        </>
      }
    >
      {schematicOpened && (
        <div className="schematic-slot" hidden={chipView !== "schematic"}>
          <SchematicView
            source={viewerSource}
            chipName={state.controls.chipName}
            emptyReason={
              state.controls.chipName == ""
                ? t`Choose a chip to draw it.`
                : state.controls.usingBuiltin
                  ? t`The builtin version has no parts to draw. Turn off Builtin to see your own circuit.`
                  : undefined
            }
            sim={state.sim}
            onGoto={gotoFromDrawing}
            onOpenChip={openChipByName}
            onInput={setInputFromDrawing}
            onClock={clockFromDrawing}
          />
        </div>
      )}
      {chipView === "schematic" ? null : state.sim.invalid ? (
        <Trans>Syntax errors in the HDL code or test</Trans>
      ) : (
        state.controls.chipName != "" && (
          <>
            <PinContext.Provider value={pinResetDispatcher}>
              <FullPinout
                sim={state.sim}
                toggle={actions.toggle}
                setInputValid={setInputValid}
                hideInternal={state.controls.usingBuiltin}
              />
            </PinContext.Provider>
            {visualizations.length > 0 && (
              <Accordian summary={<Trans>Visualization</Trans>} open={true}>
                <main>{visualizations.map(([_, v]) => v)}</main>
              </Accordian>
            )}
          </>
        )
      )}
    </Panel>
  );

  const testPanel = (
    <TestPanel
      runner={runner}
      disabled={state.sim.invalid}
      prefix={
        state.controls.tests.length > 1 ? (
          <select
            value={state.controls.testName}
            onChange={({ target: { value } }) => {
              actions.loadTest(value);
            }}
            data-testid="test-picker"
          >
            {state.controls.tests.map((test) => (
              <option key={test} value={test}>
                {test}
              </option>
            ))}
          </select>
        ) : (
          <></>
        )
      }
      tst={[tst, setTst, state.controls.span]}
      cmp={[cmp, setCmp]}
      out={[out, setOut]}
      setPath={setTstPath}
      speed={state.config.speed}
      onSpeedChange={(speed) => {
        dispatch.current({ action: "updateConfig", payload: { speed } });
      }}
    />
  );

  return (
    <>
      <div
        className={`Page ChipPage grid ${chipView === "schematic" ? "show-schematic" : ""}`}
      >
        {hdlPanel}
        {pinsPanel}
        {testPanel}
      </div>
    </>
  );
};

export default Chip;
