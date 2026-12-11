import { Timer } from "@nand2tetris/simulator/timer.js";
import { ChangeEvent, ReactNode, useEffect, useRef } from "react";
import { useStateInitializer } from "./react.js";
import { useTimer } from "./timer.js";

interface RunbarTooltipOverrides {
  step: string;
  run: string;
  pause: string;
  reset: string;
}

export type RunSpeed = 0 | 1 | 2 | 3 | 4;

const SPEED_NAMES: Record<RunSpeed, string> = {
  0: "Slowest",
  1: "Slow",
  2: "Normal",
  3: "Fast",
  4: "Fastest",
};

const formatCount = (n: number) => n.toLocaleString("en-US");

export const Runbar = (props: {
  runner: Timer;
  speed?: RunSpeed;
  disabled?: boolean;
  prefix?: ReactNode;
  children?: ReactNode;
  overrideTooltips?: Partial<RunbarTooltipOverrides>;
  onSpeedChange?: (speed: RunSpeed) => void;
  outputLineCount?: number;
}) => {
  const runner = useTimer(props.runner);
  const [speedValue, setSpeed] = useStateInitializer(props.speed ?? 2);

  const speedValues: Record<RunSpeed, [number, number]> = {
    0: [1000, 1],
    1: [500, 1],
    2: [16, 1],
    3: [16, 16666],
    4: [16, 16666 * 30],
  };

  useEffect(() => {
    updateSpeed();
  }, [speedValue]);

  const updateSpeed = () => {
    const [speed, steps] = speedValues[speedValue];
    runner.dispatch({ action: "setSpeed", payload: speed });
    runner.dispatch({ action: "setSteps", payload: steps });
  };

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const speed = Number(e.target.value) as RunSpeed;
    setSpeed(speed);
    props.onSpeedChange?.(speed);
  };

  const toggleRef = useRef<HTMLButtonElement>(null);

  const onKeyPress = (event: KeyboardEvent) => {
    toggleRef.current?.blur();
  };

  useEffect(() => {
    window.addEventListener("keydown", onKeyPress);
    window.addEventListener("keyup", onKeyPress);

    return () => {
      window.removeEventListener("keydown", onKeyPress);
      window.removeEventListener("keyup", onKeyPress);
    };
  });

  const running = runner.state.running;
  const stepTooltip = props.overrideTooltips?.step ?? `Step`;
  const runTooltip = running
    ? (props.overrideTooltips?.pause ?? `Pause`)
    : (props.overrideTooltips?.run ?? `Run`);
  const resetTooltip = props.overrideTooltips?.reset ?? `Reset`;

  return (
    <div className="runbar" data-running={running || undefined}>
      <fieldset role="group" className="runbar-controls">
        {props.prefix}
        <button
          className="flex-0"
          disabled={props.disabled}
          onClick={() => runner.actions.frame()}
          aria-label={stepTooltip}
          data-tooltip={stepTooltip}
          data-placement="bottom"
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            arrow_forward
          </span>
        </button>
        <button
          className={
            running ? "flex-0 runbar-run is-running" : "flex-0 runbar-run"
          }
          ref={toggleRef}
          disabled={props.disabled}
          onClick={() =>
            running ? runner.actions.stop() : runner.actions.start()
          }
          aria-label={runTooltip}
          data-tooltip={runTooltip}
          data-placement="bottom"
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            {running ? "pause" : "fast_forward"}
          </span>
        </button>
        <button
          className="flex-0"
          onClick={() => {
            if (running) {
              runner.actions.stop();
            }
            runner.actions.reset();
          }}
          aria-label={resetTooltip}
          data-tooltip={resetTooltip}
          data-placement="bottom"
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            first_page
          </span>
        </button>
      </fieldset>
      <div className="runbar-stats">
        <span className="runbar-stat" data-testid="test-step-count">
          <span className="runbar-stat-label">Steps</span>{" "}
          <span className="runbar-stat-value">
            {formatCount(runner.state.stepsTaken)}
          </span>
        </span>
        {props.outputLineCount !== undefined && (
          <span className="runbar-stat" data-testid="test-output-count">
            <span className="runbar-stat-label">Outputs</span>{" "}
            <span className="runbar-stat-value">
              {formatCount(props.outputLineCount)}
            </span>
          </span>
        )}
      </div>
      <label className="runbar-speed">
        <span className="runbar-speed-label">Speed</span>
        <input
          type="range"
          min={0}
          max={4}
          step={1}
          value={speedValue}
          disabled={running}
          onChange={onChange}
          aria-label="Run speed"
          aria-valuetext={SPEED_NAMES[speedValue]}
        />
        <span className="runbar-speed-value" aria-hidden="true">
          {SPEED_NAMES[speedValue]}
        </span>
      </label>
      {props.children}
    </div>
  );
};
