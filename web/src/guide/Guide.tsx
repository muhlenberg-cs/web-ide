// Muhlenberg fork: the user guide as a dialog, one page per tool.
import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { type KeyboardEvent, useContext, useEffect, useRef } from "react";
import { AppContext } from "../App.context";
import { Icon } from "../pico/icon";
import Markdown from "../shell/markdown";
import "./guide.scss";
import { GUIDE_TOPICS, type GuideTopic } from "./topics";

const titles = (): Record<GuideTopic, string> => ({
  chip: t`Hardware Simulator`,
  cpu: t`CPU Emulator`,
  asm: t`Assembler`,
  vm: t`VM Emulator`,
  compiler: t`Jack Compiler`,
  bitmap: t`Bitmap Editor`,
  files: t`Files and storage`,
});

export const Guide = () => {
  const { guide } = useContext(AppContext);
  const dialog = useRef<HTMLDialogElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});
  const names = titles();

  // A modal dialog: focus stays inside, Escape and the backdrop close it.
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (guide.isOpen && !el.open) {
      el.showModal();
      tabs.current[guide.topic]?.focus();
    }
    if (!guide.isOpen && el.open) el.close();
  }, [guide.isOpen]);

  useEffect(() => {
    page.current?.scrollTo({ top: 0 });
  }, [guide.topic]);

  const current = GUIDE_TOPICS.find((topic) => topic.id === guide.topic);

  const onTabKey = (ev: KeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"];
    if (![...keys, "Home", "End"].includes(ev.key)) return;
    ev.preventDefault();
    const i = GUIDE_TOPICS.findIndex((topic) => topic.id === guide.topic);
    const n = GUIDE_TOPICS.length;
    const next =
      ev.key === "Home"
        ? 0
        : ev.key === "End"
          ? n - 1
          : ev.key === "ArrowDown" || ev.key === "ArrowRight"
            ? (i + 1) % n
            : (i - 1 + n) % n;
    const id = GUIDE_TOPICS[next].id;
    guide.show(id);
    tabs.current[id]?.focus();
  };

  return (
    <dialog
      ref={dialog}
      className="guide"
      aria-labelledby="guide-title"
      onClose={() => guide.close()}
      onClick={(ev) => {
        // A click on the backdrop lands on the dialog itself.
        if (ev.target === dialog.current) guide.close();
      }}
    >
      <article className="guide-dialog">
        <header>
          <p id="guide-title">
            <Trans>Guide</Trans>
          </p>
          <a
            className="close"
            href="#root"
            aria-label={t`Close the guide`}
            onClick={(ev) => {
              ev.preventDefault();
              guide.close();
            }}
          />
        </header>
        <div className="guide-body">
          <div
            className="guide-tabs"
            role="tablist"
            aria-orientation="vertical"
            aria-label={t`Guide pages`}
            onKeyDown={onTabKey}
          >
            {GUIDE_TOPICS.map(({ id, icon }) => (
              <button
                key={id}
                ref={(el) => {
                  tabs.current[id] = el;
                }}
                type="button"
                role="tab"
                id={`guide-tab-${id}`}
                aria-selected={id === guide.topic}
                aria-controls="guide-page"
                tabIndex={id === guide.topic ? 0 : -1}
                onClick={() => guide.show(id)}
              >
                <span aria-hidden="true">
                  <Icon name={icon} />
                </span>
                {names[id]}
              </button>
            ))}
          </div>
          <div
            ref={page}
            className="guide-page"
            id="guide-page"
            role="tabpanel"
            aria-labelledby={`guide-tab-${guide.topic}`}
            tabIndex={0}
          >
            <h2>{names[guide.topic]}</h2>
            {current && <Markdown>{current.body}</Markdown>}
            <p className="guide-foot">
              <Trans>
                Adapted from the Nand to Tetris IDE user guides
                (nand2tetris.org). To report a bug in the IDE, use the bug icon
                in the top bar; it opens the IDE's GitHub issues.
              </Trans>
            </p>
          </div>
        </div>
      </article>
    </dialog>
  );
};
