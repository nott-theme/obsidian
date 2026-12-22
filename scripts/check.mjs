// Checks that every colour in the theme comes from the palette, and that text on each ground
// it stands on reaches WCAG AA.   node scripts/check.mjs [path to palette.json]
import { readFileSync } from "node:fs";

const HUB = "https://raw.githubusercontent.com/nott-theme/nott/main/palette/palette.json";
const source = process.argv[2];
const palette = source ? JSON.parse(readFileSync(source, "utf8")) : await (await fetch(HUB)).json();
const css = readFileSync(new URL("../theme.css", import.meta.url), "utf8");
const snippet = readFileSync(new URL("../snippets/nott-rokkr.css", import.meta.url), "utf8");
const problems = [];

const long = (hex) => (hex.length === 4 ? "#" + [...hex.slice(1)].map((c) => c + c).join("") : hex).toLowerCase();
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(long(hex).slice(i, i + 2), 16));
const block = (text, selector) => text.slice(text.indexOf(selector + " {")).split("}")[0];
const read = (text) => Object.fromEntries([...text.matchAll(/--nott-([\w-]+): (#[0-9a-f]{3,6});/gi)].map((m) => [m[1], long(m[2])]));

const nott = read(block(css, ".theme-dark"));
const themes = {
  nott,
  rokkr: { ...nott, ...read(block(css, ".theme-dark.nott-rokkr")) },
  dagr: read(block(css, ".theme-light")),
};

for (const [variant, tokens] of Object.entries(themes)) {
  for (const [name, value] of Object.entries(palette.variants[variant].colors)) {
    if (name === "focus") continue; // the same value as fg2
    if (tokens[name] !== long(value)) problems.push(`${variant}: --nott-${name} is ${tokens[name]}, the palette says ${value}`);
  }
}
for (const [name, value] of Object.entries(read(snippet))) {
  if (value !== themes.rokkr[name]) problems.push(`snippet: --nott-${name} is ${value}, the theme says ${themes.rokkr[name]}`);
}
const known = new Set(["#ffffff", ...Object.values(palette.variants).flatMap((v) => Object.values(v.colors).map(long))]);
for (const [, hex] of css.replace(/url\("[^"]*"\)/g, "").matchAll(/(#[0-9a-f]{3}(?:[0-9a-f]{3})?)\b/gi)) {
  if (!known.has(long(hex))) problems.push(`${hex} is not a colour of the palette`);
}
for (const [, hex] of css.matchAll(/%23([0-9a-f]{6})/gi)) {
  if (!known.has("#" + hex.toLowerCase())) problems.push(`#${hex} in a picture is not a colour of the palette`);
}
for (const [variant, scope] of [["nott", ".theme-dark"], ["dagr", ".theme-light"]]) {
  for (const [, name, value] of block(css, scope).matchAll(/--nott-(\w+)-rgb: ([\d, ]+);/g)) {
    if (rgb(themes[variant][name]).join(", ") !== value) problems.push(`${variant}: --nott-${name}-rgb does not match its colour`);
  }
}

const luminance = (hex) => {
  const [r, g, b] = rgb(hex).map((v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const accents = ["rose", "red", "orange", "yellow", "emerald", "cyan", "blue", "violet"];
const status = ["success-text", "warning-text", "danger-text"];
for (const [variant, t] of Object.entries(themes)) {
  const code = variant === "dagr" ? "base" : "night"; // where a code block stands
  const float = variant === "dagr" ? "base" : "raised"; // where a menu stands
  const pairs = [
    ...["night", "base", "raised", "selection", "line"].map((g) => ["fg", g]),
    ...["night", "base", "raised", "line"].map((g) => ["fg2", g]),
    ...["night", "base", "raised"].map((g) => ["comment", g]),
    ...["base", code, float].flatMap((g) => [...accents, ...status].map((a) => [a, g])),
    ["violet", "night"],
    ["blue", "night"],
  ];
  let lowest = [99];
  for (const [text, ground] of pairs) {
    const ratio = contrast(t[text], t[ground]);
    if (ratio < lowest[0]) lowest = [ratio, text, ground];
    if (ratio < 4.5) problems.push(`${variant}: ${text} on ${ground} is ${ratio.toFixed(2)}:1`);
  }
  if (contrast("#ffffff", t["core-fill"]) < 4.5) problems.push(`${variant}: white on core-fill`);
  console.log(`${variant.padEnd(6)} lowest text contrast ${(Math.floor(lowest[0] * 100) / 100).toFixed(2)}:1 (${lowest[1]} on ${lowest[2]})`);
}
for (const pen of ["yellow", "red", "orange", "emerald", "blue", "violet"]) {
  if (contrast(nott[pen], nott.base) < 4.5) problems.push(`highlighter ${pen}`);
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("Every colour is from the palette, every text reaches AA.");
