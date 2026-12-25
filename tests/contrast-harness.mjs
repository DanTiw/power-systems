import fs from "node:fs";

// Standard OKLCH to sRGB conversion formulas (CSS Color Module Level 4)
function oklchToLinearSrgb(L, C, hDeg) {
  const hRad = (hDeg * Math.PI) / 180;
  const a = C * Math.cos(hRad);
  const b = C * Math.sin(hRad);

  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.2914855480 * b;

  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;

  const rLin = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const gLin = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const bLin = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;

  return { rLin, gLin, bLin };
}

function linearToSrgbGamma(c) {
  const clamped = Math.max(0, Math.min(1, c));
  if (clamped <= 0.0031308) {
    return 12.92 * clamped;
  } else {
    return 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
  }
}

function oklchToRgb(L, C, h) {
  const { rLin, gLin, bLin } = oklchToLinearSrgb(L, C, h);
  const inGamut = rLin >= -0.001 && rLin <= 1.001 &&
                  gLin >= -0.001 && gLin <= 1.001 &&
                  bLin >= -0.001 && bLin <= 1.001;

  const r8 = Math.round(linearToSrgbGamma(rLin) * 255);
  const g8 = Math.round(linearToSrgbGamma(gLin) * 255);
  const b8 = Math.round(linearToSrgbGamma(bLin) * 255);

  return {
    rLin: Math.max(0, Math.min(1, rLin)),
    gLin: Math.max(0, Math.min(1, gLin)),
    bLin: Math.max(0, Math.min(1, bLin)),
    r8, g8, b8,
    hex: `#${r8.toString(16).padStart(2, "0")}${g8.toString(16).padStart(2, "0")}${b8.toString(16).padStart(2, "0")}`,
    inGamut,
    rawLin: { rLin, gLin, bLin }
  };
}

function relativeLuminance(rLin, gLin, bLin) {
  return 0.2126 * rLin + 0.7152 * gLin + 0.0722 * bLin;
}

function contrastRatio(lum1, lum2) {
  const l1 = Math.max(lum1, lum2);
  const l2 = Math.min(lum1, lum2);
  return (l1 + 0.05) / (l2 + 0.05);
}

// Parse tokens from public-site.css
const css = fs.readFileSync("public-site.css", "utf8");
const rawTokens = {};
const varAliases = {};

// Pass 1: oklch tokens
const oklchRegex = /--([a-zA-Z0-9_-]+)\s*:\s*oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?\s*\);?/g;
let match;
while ((match = oklchRegex.exec(css)) !== null) {
  const name = match[1];
  const L = parseFloat(match[2]);
  const C = parseFloat(match[3]);
  const h = parseFloat(match[4]);
  const alpha = match[5] ? parseFloat(match[5]) : 1;
  const rgb = oklchToRgb(L, C, h);
  const lum = relativeLuminance(rgb.rLin, rgb.gLin, rgb.bLin);
  rawTokens[name] = { L, C, h, alpha, rgb, lum };
}

// Pass 2: var() aliases
const aliasRegex = /--([a-zA-Z0-9_-]+)\s*:\s*var\(--([a-zA-Z0-9_-]+)\);?/g;
while ((match = aliasRegex.exec(css)) !== null) {
  varAliases[match[1]] = match[2];
}

const tokens = { ...rawTokens };
for (const [alias, target] of Object.entries(varAliases)) {
  if (tokens[target]) {
    tokens[alias] = tokens[target];
  }
}

console.log(`Parsed ${Object.keys(rawTokens).length} OKLCH tokens and ${Object.keys(varAliases).length} aliases from public-site.css.\n`);


// Gamut Check
console.log("=== 1. GAMUT VALIDATION (sRGB) ===");
let gamutIssues = 0;
for (const [name, data] of Object.entries(tokens)) {
  if (!data.rgb.inGamut) {
    gamutIssues++;
    console.log(`⚠️ OUT-OF-GAMUT: --${name} (${data.L} ${data.C} ${data.h}) => Raw Linear: R=${data.rgb.rawLin.rLin.toFixed(3)}, G=${data.rgb.rawLin.gLin.toFixed(3)}, B=${data.rgb.rawLin.bLin.toFixed(3)}`);
  }
}
if (gamutIssues === 0) {
  console.log("✓ All OKLCH tokens fit inside standard sRGB gamut.");
}

// Contrast Pair Verification
console.log("\n=== 2. WCAG CONTRAST PAIR EMPIRICAL VERIFICATION ===");
const pairs = [
  // Pair, fgToken, bgToken, claimedRatio, minRequired, standard
  { name: "Primary Ink on Surface Card", fg: "ink-primary", bg: "surface-card", claimed: 13.4, min: 7.0, std: "AAA (>=7:1)" },
  { name: "Primary Ink on Surface Canvas", fg: "ink-primary", bg: "surface-canvas", claimed: 13.4, min: 7.0, std: "AAA (>=7:1)" },
  { name: "Secondary Ink on Surface Card", fg: "ink-secondary", bg: "surface-card", claimed: 6.2, min: 4.5, std: "AA (>=4.5:1)" },
  { name: "Secondary Ink on Surface Recessed", fg: "ink-secondary", bg: "surface-recessed", claimed: 6.2, min: 4.5, std: "AA (>=4.5:1)" },
  { name: "Tertiary Ink on Surface Card", fg: "ink-tertiary", bg: "surface-card", claimed: 4.6, min: 4.5, std: "AA (>=4.5:1)" },
  { name: "Tertiary Ink on Surface Canvas", fg: "ink-tertiary", bg: "surface-canvas", claimed: 4.6, min: 4.5, std: "AA (>=4.5:1)" },
  { name: "Dark Primary Ink on Dark Card", fg: "ink-dark-primary", bg: "surface-dark-card", claimed: 14.2, min: 7.0, std: "AAA (>=7:1)" },
  { name: "Dark Primary Ink on Dark Canvas", fg: "ink-dark-primary", bg: "surface-dark-canvas", claimed: 14.2, min: 7.0, std: "AAA (>=7:1)" },
  { name: "Dark Secondary Ink on Dark Card", fg: "ink-dark-secondary", bg: "surface-dark-card", claimed: 7.4, min: 4.5, std: "AA (>=4.5:1)" },
  { name: "Dark Tertiary Ink on Dark Card", fg: "ink-dark-tertiary", bg: "surface-dark-card", claimed: 4.7, min: 4.5, std: "AA (>=4.5:1)" },
  { name: "Dark Tertiary Ink on Dark Canvas", fg: "ink-dark-tertiary", bg: "surface-dark-canvas", claimed: 4.7, min: 4.5, std: "AA (>=4.5:1)" },
  { name: "Focus Outline on Surface Canvas (Light)", fg: "focus-outline-color", bg: "surface-canvas", claimed: 3.2, min: 3.0, std: "AA Non-Text (>=3:1)" },
  { name: "Focus Outline on Surface Dark Canvas (Dark)", fg: "focus-outline-color", bg: "surface-dark-canvas", claimed: 3.2, min: 3.0, std: "AA Non-Text (>=3:1)" },
  { name: "Focus Outline on Surface Dark Card", fg: "focus-outline-color", bg: "surface-dark-card", claimed: 3.2, min: 3.0, std: "AA Non-Text (>=3:1)" },
  { name: "Tactical Accent vs White (Card)", fg: "accent-tactical", bg: "surface-card", claimed: 3.8, min: 3.0, std: "AA Non-Text/Large (>=3:1)" },
  { name: "Tactical Accent vs Dark Obsidian (Canvas)", fg: "accent-tactical", bg: "surface-dark-canvas", claimed: 3.8, min: 3.0, std: "AA Non-Text/Large (>=3:1)" },
  // Status pill combos
  { name: "Grid Emerald Text on Grid Soft", fg: "accent-grid-text", bg: "accent-grid-soft", claimed: 4.5, min: 4.5, std: "AA (>=4.5:1)" },
  { name: "Alert Amber Text on Amber Soft", fg: "accent-amber-text", bg: "accent-amber-soft", claimed: 4.5, min: 4.5, std: "AA (>=4.5:1)" },
  { name: "Trip Red Text on Trip Soft", fg: "accent-trip-text", bg: "accent-trip-soft", claimed: 4.5, min: 4.5, std: "AA (>=4.5:1)" },
  // Phase indicators
  { name: "Phase R on Dark Canvas", fg: "phase-r", bg: "surface-dark-canvas", claimed: 3.0, min: 3.0, std: "AA Non-Text (>=3:1)" },
  { name: "Phase Y on Dark Canvas", fg: "phase-y", bg: "surface-dark-canvas", claimed: 3.0, min: 3.0, std: "AA Non-Text (>=3:1)" },
  { name: "Phase B on Dark Canvas", fg: "phase-b", bg: "surface-dark-canvas", claimed: 3.0, min: 3.0, std: "AA Non-Text (>=3:1)" }
];

let failures = 0;
for (const p of pairs) {
  const fg = tokens[p.fg];
  const bg = tokens[p.bg];
  if (!fg || !bg) {
    console.log(`❌ MISSING TOKEN: ${p.fg} or ${p.bg}`);
    failures++;
    continue;
  }
  const ratio = contrastRatio(fg.lum, bg.lum);
  const pass = ratio >= p.min;
  const statusIcon = pass ? "✓" : "❌";
  if (!pass) failures++;
  console.log(`${statusIcon} ${p.name.padEnd(46)}: ${ratio.toFixed(2)}:1 (Claimed: ${p.claimed}:1, Min: ${p.min}:1, Req: ${p.std}) [FG ${fg.rgb.hex} / BG ${bg.rgb.hex}]`);
}

console.log("\n=== 3. ADVERSARIAL STRESS-TESTING PAIRS ===");
// Let's stress-test additional combinations that might occur in UI
const stressPairs = [
  { name: "Tertiary Ink on Recessed Surface (Light)", fg: "ink-tertiary", bg: "surface-recessed", min: 4.5, std: "AA (>=4.5:1)" },
  { name: "Tertiary Ink on Sunken Surface (Light)", fg: "ink-tertiary", bg: "surface-sunken", min: 4.5, std: "AA (>=4.5:1)" },
  { name: "Secondary Ink on Sunken Surface (Light)", fg: "ink-secondary", bg: "surface-sunken", min: 4.5, std: "AA (>=4.5:1)" },
  { name: "Dark Tertiary Ink on Dark Elevated", fg: "ink-dark-tertiary", bg: "surface-dark-elevated", min: 4.5, std: "AA (>=4.5:1)" },
  { name: "Dark Secondary Ink on Dark Elevated", fg: "ink-dark-secondary", bg: "surface-dark-elevated", min: 4.5, std: "AA (>=4.5:1)" },
  { name: "Focus Outline on Light Card", fg: "focus-outline-color", bg: "surface-card", min: 3.0, std: "AA Non-Text (>=3:1)" },
  { name: "Focus Outline on Light Recessed", fg: "focus-outline-color", bg: "surface-recessed", min: 3.0, std: "AA Non-Text (>=3:1)" },
  { name: "Border Strong on Surface Canvas", fg: "border-strong", bg: "surface-canvas", min: 1.5, std: "Mechanical Seam" },
  { name: "Border Interactive on Surface Canvas", fg: "border-interactive", bg: "surface-canvas", min: 3.0, std: "AA Non-Text (>=3:1)" },
  { name: "Dark Border Interactive on Dark Canvas", fg: "border-dark-interactive", bg: "surface-dark-canvas", min: 3.0, std: "AA Non-Text (>=3:1)" },
  { name: "Tactical Accent Button Text (White #fff)", fgColor: { lum: 1.0, hex: "#ffffff" }, bg: "accent-tactical", min: 4.5, std: "AA text if small, 3:1 if large" },
  { name: "Tactical Accent Button Text (Dark Ink)", fg: "ink-primary", bg: "accent-tactical", min: 4.5, std: "AA text if small, 3:1 if large" }
];

for (const sp of stressPairs) {
  const fg = sp.fgColor || tokens[sp.fg];
  const bg = tokens[sp.bg];
  if (!fg || !bg) {
    console.log(`❌ MISSING TOKEN in stress pair: ${sp.name}`);
    continue;
  }
  const ratio = contrastRatio(fg.lum, bg.lum);
  const pass = ratio >= sp.min;
  const statusIcon = pass ? "✓" : "⚠️";
  console.log(`${statusIcon} [STRESS] ${sp.name.padEnd(46)}: ${ratio.toFixed(2)}:1 (Min: ${sp.min}:1, Req: ${sp.std})`);
}
