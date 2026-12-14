// Keeps component styles on the foundation scales (src/components/pui/lib/pui-foundation.css).
//   node scripts/check-tokens.mjs [--summary]
// A line may opt out with a reason: /* token-ok: <why> */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOTS = ["src/components/pui", "src/demos"];
const FOUNDATION = "pui-foundation.css";

const RULES = {
  "private-ease": {
    fix: "use --pui-ease-enter, -exit, -in-out, -spring, -smooth or -standard",
    test: (decl) => /^--(?!pui-)[\w-]*ease[\w-]*$/.test(decl.prop),
  },
  "private-duration": {
    fix: "use a --pui-duration-* token instead of a private time alias",
    test: (decl) => decl.prop.startsWith("--") && !decl.prop.startsWith("--pui-") && /^\d*\.?\d+m?s$/.test(decl.value),
  },
  "raw-duration": {
    fix: "use --pui-duration-instant (100), -fast (150), -standard (200), -spring (250), -considered (300) or -slow (450)",
    test: (decl) => /^(transition|animation)(-duration|-delay)?$/.test(decl.prop)
      && !(decl.prop.startsWith("animation") && /\b(infinite|alternate)\b/.test(decl.value))
      // A time multiplied inside calc() is a stagger step (per item), not a duration on the scale.
      && [...decl.value.replace(/\*\s*\d*\.?\d+m?s\b|\d*\.?\d+m?s\s*\*/g, "").matchAll(/(?<![\w.-])(\d*\.?\d+)(ms|s)\b/g)].some(([, n, unit]) => {
        const ms = unit === "s" ? n * 1000 : +n;
        return ms > 0 && ms <= 500;
      }),
  },
  "motion-calc": {
    fix: "duration tokens already scale with --pui-motion-distance; use the token alone",
    test: (decl) => /var\(--pui-duration-[a-z]+\)\s*\*\s*var\(--pui-motion-distance\)/.test(decl.value),
  },
  "raw-pill": {
    fix: "use var(--pui-radius-pill)",
    test: (decl) => /radius$/.test(decl.prop) && /\b9999px\b/.test(decl.value),
  },
  "fixed-line-height": {
    fix: "use unitless --pui-leading-* or document fixed geometry with token-ok",
    test: (decl) => (decl.prop === "line-height" && /^[\d.]+(?:px|rem)$/.test(decl.value))
      || (decl.prop === "font" && /\/\s*[\d.]+(?:px|rem)\b/.test(decl.value)),
  },
  "font-weight": {
    fix: "use 400 for copy, 500 for labels, 600 for headings and actions, or 700 for bold emphasis",
    test: (decl) => /^(font|font-weight)$/.test(decl.prop) && /^(?![4-7]00\b)\d{3}\b/.test(decl.value),
  },
  "raw-font-size": {
    fix: "use a --pui-text-* step (2xs 11, xs 12, sm 13, base 14, md 15, lg 16, xl 20, 2xl 24, 3xl 28, 4xl 34, 5xl 40)",
    test: (decl) => (decl.prop === "font-size" && /\d(\.\d+)?px/.test(decl.value))
      || (decl.prop === "font" && /(^|\s)\d+(\.\d+)?px(?=[\s/])/.test(decl.value)),
  },
  "raw-color": {
    fix: "use a --pui-* color, tone or series token, or color-mix() of them",
    // Masks only read alpha, so their colors carry no design.
    test: (decl) => !/^(-webkit-)?mask/.test(decl.prop) && /#[0-9a-f]{3,8}\b|\brgba?\(|\bhsla?\(/i.test(decl.value),
  },
  "layout-transition": {
    fix: "animate transform, opacity, clip-path or grid-template-rows instead of a property that relayouts every frame",
    test: (decl) => /^transition(-property)?$/.test(decl.prop)
      && /(^|[\s,])(width|height|top|left|right|bottom|inset|margin[\w-]*|padding[\w-]*|max-height|max-width|min-height|min-width|flex-basis|gap)(?=[\s,]|$)/.test(decl.value),
  },
  "will-change": {
    fix: "promote layers only while they animate (set will-change from the state that animates, not the resting rule)",
    test: (decl) => decl.prop === "will-change" && decl.value !== "auto",
  },
};

const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (path.endsWith(".css") && !path.endsWith(FOUNDATION)) files.push(path);
  }
};
ROOTS.forEach(walk);

/** Declarations with their line, skipping comments and the opt-out marker. */
function declarations(css) {
  const out = [];
  const stripped = css.replace(/\/\*[\s\S]*?\*\//g, (comment) => (comment.includes("token-ok:") ? comment : comment.replace(/[^\n]/g, " ")));
  const re = /([{;]\s*)(--[\w-]+|[a-z-]+)\s*:\s*([^;{}]*)/g;
  for (const match of stripped.matchAll(re)) {
    const start = match.index + match[1].length;
    const line = stripped.slice(0, start).split("\n").length;
    const value = match[3].trim();
    const lines = css.split("\n").slice(line - 1, line - 1 + value.split("\n").length);
    if (lines.some((l) => l.includes("token-ok:"))) continue;
    out.push({ prop: match[2], value: value.replace(/\/\*[\s\S]*?\*\//g, "").trim(), line });
  }
  return out;
}

const found = Object.fromEntries(Object.keys(RULES).map((rule) => [rule, []]));
for (const file of files) {
  for (const decl of declarations(readFileSync(file, "utf8"))) {
    for (const [rule, { test }] of Object.entries(RULES)) {
      if (test(decl)) found[rule].push(`${relative(".", file)}:${decl.line}  ${decl.prop}: ${decl.value.replace(/\s+/g, " ").slice(0, 90)}`);
    }
  }
}

const total = Object.values(found).reduce((sum, list) => sum + list.length, 0);
if (process.argv.includes("--summary")) {
  for (const [rule, list] of Object.entries(found)) console.log(`${String(list.length).padStart(5)}  ${rule}`);
} else {
  for (const [rule, list] of Object.entries(found)) {
    if (!list.length) continue;
    console.log(`\n${rule} (${list.length}): ${RULES[rule].fix}`);
    for (const item of list) console.log("  " + item);
  }
}
console.log(`\n${files.length} stylesheets, ${total} findings`);
process.exit(total ? 1 : 0);
