// The Appearance part of the Settings dialog: theme family and mode, accent,
// corners, code font and size, ligatures, rainbow indentation and brackets, with a
// live preview. Rendered as <dt>/<dd> pairs inside the settings <dl>.
import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import {
  type CSSProperties,
  Fragment,
  type ReactNode,
  useContext,
} from "react";
import { AppContext, type Theme } from "../App.context";
import {
  CORNER_VARS,
  deriveAccent,
  fontFor,
  PASTELS,
  resolveTheme,
} from "./apply";
import { FONTS } from "./fonts";
import { indentBands } from "./rainbow";
import { FAMILIES, FAMILY_BY_ID, THEME_BY_ID } from "./themes";
import {
  type AccentId,
  type Corners,
  DEFAULT_APPEARANCE,
  type ThemeDef,
} from "./types";
import "./appearance-settings.scss";

const ACCENT_LABELS: Record<AccentId, () => string> = {
  theme: () => t`Theme`,
  rose: () => t`Rose`,
  peach: () => t`Peach`,
  butter: () => t`Butter`,
  mint: () => t`Mint`,
  sky: () => t`Sky`,
  lavender: () => t`Lavender`,
};

const CORNER_LABELS: Record<Corners, () => string> = {
  square: () => t`Square`,
  soft: () => t`Soft`,
  round: () => t`Round`,
  rounder: () => t`Rounder`,
};

/** The panel radius each choice gives; "soft" is the shipped 4px dialogs. */
function boxRadius(c: Corners): string {
  return c === "soft" ? "4px" : CORNER_VARS[c]["--corner-box"];
}

type Tok = [cls: string, text: string];

// A short Jack routine: nested blocks show the rainbow off; HDL rarely nests.
const SAMPLE: Tok[][] = [
  [["comment", "// Sum the first n numbers"]],
  [
    ["keyword", "class"],
    ["fg", " Sum {"],
  ],
  [
    ["fg", "    "],
    ["keyword", "function int"],
    ["fg", " upTo(n) {"],
  ],
  [
    ["fg", "        "],
    ["keyword", "var int"],
    ["fg", " i, total;"],
  ],
  [
    ["fg", "        "],
    ["keyword", "while"],
    ["fg", " (i < n) {"],
  ],
  [
    ["fg", "            "],
    ["keyword", "let"],
    ["fg", " i = i + "],
    ["number", "1"],
    ["fg", ";"],
  ],
  [
    ["fg", "            "],
    ["keyword", "let"],
    ["fg", " total = total + i;"],
  ],
  [["fg", "        }"]],
  [
    ["fg", "        "],
    ["keyword", "do"],
    ["fg", " Output.printString("],
    ["string", '"done"'],
    ["fg", ");"],
  ],
  [
    ["fg", "        "],
    ["keyword", "return"],
    ["fg", " total;"],
  ],
  [["fg", "    }"]],
  [["fg", "}"]],
];

function Swatch({ theme }: { theme: ThemeDef }) {
  const s = theme.syntax;
  return (
    <span
      className="theme-swatch"
      aria-hidden="true"
      style={{
        background: theme.editor.background,
        borderColor: theme.ui.hair,
      }}
    >
      {[s.keyword, s.string, s.number, s.comment, theme.ui.accent].map(
        (c, i) => (
          <i key={i} style={{ background: c }} />
        ),
      )}
    </span>
  );
}

function Preview({ theme }: { theme: ThemeDef }) {
  const { appearance } = useContext(AppContext);
  const font = fontFor(appearance);
  const s = theme.syntax;
  const color: Record<string, string> = {
    fg: s.fg,
    keyword: s.keyword,
    number: s.number,
    string: s.string,
    comment: s.comment,
  };
  const style: CSSProperties = {
    background: theme.editor.background,
    color: s.fg,
    borderColor: theme.ui.hair,
    fontFamily: font.family,
    fontSize: `${appearance.fontSize}px`,
    fontVariantLigatures:
      appearance.ligatures && font.ligatures ? "normal" : "none",
  };
  let depth = 0;
  return (
    <pre className="appearance-preview" style={style} aria-label={t`Preview`}>
      {SAMPLE.map((line, ln) => {
        const text = line.map(([, x]) => x).join("");
        const bands = appearance.rainbowIndent ? indentBands(text, 4) : [];
        return (
          <div key={ln}>
            {line.map(([cls, x], i) => {
              const parts: ReactNode[] = [];
              // Leading spaces become rainbow bands when that is on.
              if (i === 0 && bands.length && /^ +$/.test(x)) {
                for (const [a, b, lvl] of bands) {
                  parts.push(
                    <span
                      key={`b${a}`}
                      style={{
                        background: `color-mix(in srgb, ${theme.rainbow[lvl % 6]} ${
                          theme.dark ? "24%" : "38%"
                        }, transparent)`,
                      }}
                    >
                      {" ".repeat(b - a)}
                    </span>,
                  );
                }
                return <Fragment key={i}>{parts}</Fragment>;
              }
              if (cls === "fg" && appearance.rainbowBrackets) {
                return (
                  <span key={i}>
                    {[...x].map((ch, j) => {
                      if ("({[".includes(ch)) {
                        const c = theme.rainbow[depth++ % 6];
                        return (
                          <span key={j} style={{ color: c }}>
                            {ch}
                          </span>
                        );
                      }
                      if (")}]".includes(ch)) {
                        const c = theme.rainbow[--depth % 6];
                        return (
                          <span key={j} style={{ color: c }}>
                            {ch}
                          </span>
                        );
                      }
                      return ch;
                    })}
                  </span>
                );
              }
              return (
                <span
                  key={i}
                  style={{
                    color: color[cls],
                    fontWeight:
                      cls === "keyword" && s.keywordBold ? 700 : undefined,
                    fontStyle:
                      cls === "comment" && s.commentItalic
                        ? "italic"
                        : undefined,
                  }}
                >
                  {x}
                </span>
              );
            })}
          </div>
        );
      })}
    </pre>
  );
}

export function AppearanceSettings() {
  const {
    theme: mode,
    setTheme,
    appearance,
    setAppearance,
    resolvedTheme,
    systemDark,
  } = useContext(AppContext);
  const family = FAMILY_BY_ID[appearance.family] ?? FAMILY_BY_ID.csi240;
  const font = fontFor(appearance);

  const modes: [Theme, () => string][] = [
    ["light", () => t`Light`],
    ["dark", () => t`Dark`],
    ["system", () => t`System`],
  ];

  const onlyOne =
    family.light.length === 0
      ? t`${family.name} only comes in dark.`
      : family.dark.length === 0
        ? t`${family.name} only comes in light.`
        : "";

  const variants = resolvedTheme.dark ? family.dark : family.light;
  const variantKey = resolvedTheme.dark ? "darkVariant" : "lightVariant";

  return (
    <>
      <dt>
        <Trans>Mode</Trans>
      </dt>
      <dd>
        <fieldset role="group">
          {modes.map(([value, label]) => (
            <label key={value} role="button" aria-current={mode === value}>
              <input
                type="radio"
                name="theme"
                value={value}
                checked={mode === value}
                onChange={() => setTheme(value)}
              />
              {label()}
            </label>
          ))}
        </fieldset>
        {onlyOne && <small className="appearance-note">{onlyOne}</small>}
      </dd>

      <dt id="appearance-theme-label">
        <Trans>Theme</Trans>
      </dt>
      <dd>
        <div
          className="theme-grid"
          role="radiogroup"
          aria-labelledby="appearance-theme-label"
        >
          {FAMILIES.map((f) => {
            const shown = resolveTheme(
              { ...appearance, family: f.id },
              mode,
              systemDark,
            );
            const selected = f.id === family.id;
            return (
              <label
                key={f.id}
                className="theme-card"
                data-selected={selected}
                title={f.blurb}
              >
                <input
                  type="radio"
                  name="appearance-family"
                  value={f.id}
                  checked={selected}
                  onChange={() => setAppearance({ family: f.id })}
                />
                <Swatch theme={shown} />
                <span className="theme-name">{f.name}</span>
              </label>
            );
          })}
        </div>
        {variants.length > 1 && (
          <label className="variant-select">
            <span>
              <Trans>Flavour</Trans>
            </span>
            <select
              value={resolvedTheme.id}
              onChange={(e) => setAppearance({ [variantKey]: e.target.value })}
            >
              {variants.map((id) => (
                <option key={id} value={id}>
                  {THEME_BY_ID[id]?.name ?? id}
                </option>
              ))}
            </select>
          </label>
        )}
      </dd>

      <dt id="appearance-accent-label">
        <Trans>Accent</Trans>
      </dt>
      <dd>
        <div
          className="accent-row"
          role="radiogroup"
          aria-labelledby="appearance-accent-label"
        >
          {(Object.keys(ACCENT_LABELS) as AccentId[]).map((id) => {
            const fill =
              id === "theme"
                ? deriveAccent(resolvedTheme, "theme").accent
                : PASTELS[id];
            return (
              <label
                key={id}
                className="accent-chip"
                data-selected={appearance.accent === id}
              >
                <input
                  type="radio"
                  name="appearance-accent"
                  value={id}
                  checked={appearance.accent === id}
                  onChange={() => setAppearance({ accent: id })}
                />
                <i style={{ background: fill }} aria-hidden="true" />
                <span>{ACCENT_LABELS[id]()}</span>
              </label>
            );
          })}
        </div>
      </dd>

      <dt id="appearance-corners-label">
        <Trans>Corners</Trans>
      </dt>
      <dd>
        <div
          className="corner-row"
          role="radiogroup"
          aria-labelledby="appearance-corners-label"
        >
          {(Object.keys(CORNER_LABELS) as Corners[]).map((id) => (
            <label
              key={id}
              className="corner-choice"
              data-selected={appearance.corners === id}
            >
              <input
                type="radio"
                name="appearance-corners"
                value={id}
                checked={appearance.corners === id}
                onChange={() => setAppearance({ corners: id })}
              />
              <i
                className="corner-shape"
                style={{ borderTopLeftRadius: boxRadius(id) }}
                aria-hidden="true"
              />
              <span>{CORNER_LABELS[id]()}</span>
            </label>
          ))}
        </div>
      </dd>

      <dt>
        <label htmlFor="appearance-font">
          <Trans>Code font</Trans>
        </label>
      </dt>
      <dd>
        <div className="font-row">
          <select
            id="appearance-font"
            value={appearance.font}
            onChange={(e) => setAppearance({ font: e.target.value })}
          >
            {FONTS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
                {f.note ? ` · ${f.note}` : ""}
              </option>
            ))}
          </select>
          <label className="size-field">
            <span>
              <Trans>Size</Trans>
            </span>
            <select
              value={appearance.fontSize}
              onChange={(e) =>
                setAppearance({ fontSize: Number(e.target.value) })
              }
            >
              {[12, 13, 14, 15, 16, 17, 18, 20].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label>
          <input
            type="checkbox"
            role="switch"
            checked={appearance.ligatures && font.ligatures}
            disabled={!font.ligatures}
            onChange={(e) => setAppearance({ ligatures: e.target.checked })}
          />
          <Trans>Ligatures</Trans>
          {!font.ligatures && (
            <small className="appearance-note">
              {" "}
              <Trans>(this font has none)</Trans>
            </small>
          )}
        </label>
      </dd>

      <dt>
        <Trans>Rainbow</Trans>
      </dt>
      <dd>
        <label>
          <input
            type="checkbox"
            role="switch"
            checked={appearance.rainbowIndent}
            onChange={(e) => setAppearance({ rainbowIndent: e.target.checked })}
          />
          <Trans>Rainbow indentation</Trans>
        </label>
        <label>
          <input
            type="checkbox"
            role="switch"
            checked={appearance.rainbowBrackets}
            onChange={(e) =>
              setAppearance({ rainbowBrackets: e.target.checked })
            }
          />
          <Trans>Rainbow brackets</Trans>
        </label>
      </dd>

      <dt>
        <Trans>Preview</Trans>
      </dt>
      <dd>
        <Preview theme={resolvedTheme} />
        <button
          type="button"
          className="secondary outline appearance-reset"
          onClick={() => {
            setAppearance({ ...DEFAULT_APPEARANCE });
          }}
        >
          <Trans>Reset to CSI 240 defaults</Trans>
        </button>
      </dd>
    </>
  );
}
