// Prüft patterns.json so streng wie die Erweiterung (gleiche Regeln wie src/pattern-feed.js in csgoprem).
//   node tools/check.js [patterns.json]
"use strict";
const fs = require("fs");
const MAX = 1000;
const file = process.argv[2] || "patterns.json";
const errors = [];
let json;
try { json = JSON.parse(fs.readFileSync(file, "utf8")); } catch (e) { console.error(`${file}: kein gültiges JSON: ${e.message}`); process.exit(1); }
if (!json || !Array.isArray(json.skins)) { console.error('"skins" fehlt oder ist keine Liste'); process.exit(1); }

function numbers(value, where) {
  const toks = Array.isArray(value) ? value.map(String) : String(value == null ? "" : value).split(/\r?\n/)
    .filter((l) => !/^\s*(#|\/\/)/.test(l)).join(" ").split(/[\s,;]+/);
  const out = new Set();
  for (const raw of toks) {
    const tok = raw.trim();
    if (!tok) continue;
    const m = tok.match(/^(\d{1,4})(?:\s*-\s*(\d{1,4}))?$/);
    if (!m) { errors.push(`${where}: "${tok}" ist keine Pattern-Nummer`); continue; }
    const a = +m[1], b = m[2] != null ? +m[2] : a;
    if (Math.max(a, b) > MAX) { errors.push(`${where}: ${Math.max(a, b)} liegt über ${MAX}`); continue; }
    for (let n = Math.min(a, b); n <= Math.max(a, b); n++) out.add(n);
  }
  return out;
}

const seen = new Set();
let tiers = 0, patterns = 0;
json.skins.forEach((s, i) => {
  const name = s && typeof s.name === "string" ? s.name.replace(/\s+/g, " ").trim() : "";
  const where = name || `Skin ${i + 1}`;
  if (!name.includes("|")) errors.push(`${where}: Name muss "Waffe | Skin" sein`);
  if (seen.has(name.toLowerCase())) errors.push(`${where}: steht doppelt in der Datei`);
  seen.add(name.toLowerCase());
  if (!Array.isArray(s.tiers) || !s.tiers.length) { errors.push(`${where}: "tiers" fehlt`); return; }
  for (const t of s.tiers) {
    const label = String((t && t.label) || "").trim();
    if (!label || label.length > 40) errors.push(`${where}: Stufe ohne gültigen Namen`);
    const n = numbers(t && t.patterns, `${where} / ${label}`);
    if (!n.size) errors.push(`${where} / ${label}: keine Patterns`);
    tiers++; patterns += n.size;
  }
});

if (errors.length) { console.error(errors.map((e) => "✗ " + e).join("\n")); process.exit(1); }
console.log(`✓ ${file}: ${json.skins.length} Skins, ${tiers} Stufen, ${patterns} Patterns`);
