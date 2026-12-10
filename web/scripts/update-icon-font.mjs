#!/usr/bin/env node
// Rebuilds the self-hosted Material Symbols icon font subset
// (public/fonts/material-symbols-outlined.woff2) so the IDE never contacts
// Google Fonts at runtime. Run it after using a new icon name:
//
//   node scripts/update-icon-font.mjs        (from web/)
//
// It collects every string literal in web/src and components/src that is a
// Material Symbols icon name (over-inclusive on purpose, so icons chosen in
// code are covered), then downloads Google's subset for just those icons,
// at the axes the theme uses (FILL 0, GRAD 0, wght 350–400, opsz 20–24).
import { readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const web = join(here, "..");
const roots = [join(web, "src"), join(web, "..", "components", "src")];
const out = join(web, "public", "fonts", "material-symbols-outlined.woff2");
const listOut = join(web, "public", "fonts", "material-symbols-outlined.txt");
const CODEPOINTS =
  "https://raw.githubusercontent.com/google/material-design-icons/master/variablefont/MaterialSymbolsOutlined%5BFILL%2CGRAD%2Copsz%2Cwght%5D.codepoints";
const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";

async function* files(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* files(p);
    else if (/\.(tsx?|jsx?)$/.test(e.name) && !e.name.includes(".test."))
      yield p;
  }
}

const known = new Set(
  (await (await fetch(CODEPOINTS)).text())
    .split("\n")
    .map((l) => l.split(" ")[0])
    .filter(Boolean),
);
const used = new Set();
const literal = /["'`>]\s*([a-z][a-z0-9_]{1,40})\s*["'`<]/g;
for (const root of roots) {
  for await (const f of files(root)) {
    for (const [, name] of (await readFile(f, "utf8")).matchAll(literal)) {
      if (known.has(name)) used.add(name);
    }
  }
}
const names = [...used].sort();
const css = await (
  await fetch(
    `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..24,350..400,0,0&icon_names=${names.join(",")}&display=block`,
    { headers: { "User-Agent": UA } },
  )
).text();
const url = css.match(/url\((https:[^)]+)\)/)?.[1];
if (!url) throw new Error(`No font URL in Google Fonts response:\n${css}`);
const font = Buffer.from(await (await fetch(url, { headers: { "User-Agent": UA } })).arrayBuffer());
if (font.subarray(0, 4).toString() !== "wOF2") throw new Error("Not a woff2 file");
await writeFile(out, font);
await writeFile(listOut, `${names.join("\n")}\n`);
console.log(`${names.length} icons, ${font.length} bytes -> ${out}`);
