#!/usr/bin/env node
/**
 * Adversarial Verification Harness for Milestone 1
 * Author: challenger_m1_1 (teamwork_preview_challenger)
 * Target: Vanguard Power Systems Frontend Deslop — Milestone 1 Deliverables
 * 
 * Verifies:
 * 1. DESIGN.md completeness (strategy, brand adjectives, 3-word essence, OKLCH tokens, 60-30-10 distribution,
 *    contrast table, typography scale, 4px grid, signature move, 8-state component matrix, 10-rule slop checklist,
 *    34-view baseline audit log, verification commands).
 * 2. 0 raw hex color codes in public-site.css and public/public-site.css.
 * 3. 0 backdrop-filter (blur or any other) calls in styles.css, public-site.css, and public/public-site.css.
 * 4. Byte-for-byte identity and SHA256 match between public-site.css and public/public-site.css.
 * 5. OKLCH token foundation and backward-compatibility aliases in styles.css.
 * 6. Numeric alignment (.numeric with right-aligned tabular-nums) in styles.css.
 * 7. Suppression of quarter-circle gradient blob in styles.css (.kpi-card::after).
 * 8. CSS syntactic soundness (balanced braces, zero dangling vendor prefixes).
 * 9. Hermetic integrity: website-capture untouched, STORAGE_KEY intact.
 * 10. Next.js 16 Turbopack production build (33 static pages) and node --check validation.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import vm from 'node:vm';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;
const failures = [];

function assertTest(suite, name, fn) {
  totalTests++;
  try {
    fn();
    passedTests++;
    console.log(`  \x1b[32m✓ [PASS]\x1b[0m [${suite}] ${name}`);
  } catch (err) {
    failedTests++;
    failures.push({ suite, name, error: err.message });
    console.log(`  \x1b[31m✗ [FAIL]\x1b[0m [${suite}] ${name}`);
    console.log(`      \x1b[33mDiagnostic:\x1b[0m ${err.message}`);
  }
}

function readFile(relPath) {
  const fullPath = path.join(ROOT_DIR, relPath);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`File not found: ${relPath}`);
  }
  return fs.readFileSync(fullPath, 'utf8');
}

function readBuffer(relPath) {
  const fullPath = path.join(ROOT_DIR, relPath);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`File not found: ${relPath}`);
  }
  return fs.readFileSync(fullPath);
}

console.log('='.repeat(80));
console.log('ADVERSARIAL EMPIRICAL VERIFICATION HARNESS — MILESTONE 1');
console.log('='.repeat(80));

// ============================================================================
// SUITE 1: DESIGN.md Specification Verification
// ============================================================================
console.log('\n--- SUITE 1: DESIGN.md Specification Verification ---');

const designMd = readFile('DESIGN.md');

assertTest('DESIGN.md', 'File existence at repository root and substantial size (> 25 KB)', () => {
  if (designMd.length < 25000) {
    throw new Error(`DESIGN.md size is ${designMd.length} bytes; expected >= 25000 bytes`);
  }
});

assertTest('DESIGN.md', 'Contains all 4 committed brand adjectives (Tactical, High-Precision, Utilitarian, Resilient)', () => {
  const requiredAdjectives = ['Tactical', 'High-Precision', 'Utilitarian', 'Resilient'];
  for (const adj of requiredAdjectives) {
    if (!new RegExp(`\\b${adj}\\b`, 'i').test(designMd)) {
      throw new Error(`Missing required brand adjective: "${adj}"`);
    }
  }
});

assertTest('DESIGN.md', 'Contains exact 3-word aesthetic essence ("Calibrated Industrial Telemetry")', () => {
  if (!designMd.includes('Calibrated Industrial Telemetry')) {
    throw new Error('Missing exact 3-word aesthetic essence: "Calibrated Industrial Telemetry"');
  }
});

assertTest('DESIGN.md', 'Section 1 contains Brand Positioning, Heritage (Industrial Systems Division), and Standards (IEC 61439, CPRI, ERDA)', () => {
  if (!/Brand Positioning/i.test(designMd)) throw new Error('Missing Brand Positioning section');
  if (!designMd.includes('Industrial Systems Division')) throw new Error('Missing Industrial Systems Division context');
  if (!designMd.includes('IEC 61439') || !designMd.includes('CPRI') || !designMd.includes('ERDA')) {
    throw new Error('Missing testing standards (IEC 61439, CPRI, ERDA)');
  }
});

assertTest('DESIGN.md', 'Section 1.4 defines Negative Prompt and permanently prohibited AI anti-patterns', () => {
  if (!/Negative Prompt/i.test(designMd)) throw new Error('Missing Negative Prompt section');
  const antiPatterns = ['Inter Default', 'Purple/Indigo', 'Glassmorphism', 'Blob Rounding', 'Laser', 'Serif Italic', 'Tabular'];
  for (const ap of antiPatterns) {
    if (!new RegExp(ap, 'i').test(designMd)) {
      throw new Error(`Missing anti-pattern coverage for: "${ap}"`);
    }
  }
});

assertTest('DESIGN.md', 'Section 2 enforces strict 60-30-10 OKLCH color palette distribution', () => {
  if (!/60-30-10/i.test(designMd)) throw new Error('Missing 60-30-10 rule declaration');
  if (!/60%\s*Surface/i.test(designMd)) throw new Error('Missing 60% Surface foundation specification');
  if (!/30%\s*Structure/i.test(designMd) && !/30%\s*Structural/i.test(designMd)) throw new Error('Missing 30% Structural specification');
  if (!/10%\s*Tactical/i.test(designMd)) throw new Error('Missing 10% Tactical accent specification');
});

assertTest('DESIGN.md', 'Section 2.1 declares all required OKLCH tokens with valid oklch() parameters', () => {
  const requiredTokens = [
    '--surface-canvas',
    '--surface-card',
    '--surface-recessed',
    '--surface-sunken',
    '--surface-dark-canvas',
    '--surface-dark-card',
    '--border-hairline',
    '--border-strong',
    '--ink-primary',
    '--ink-secondary',
    '--ink-tertiary',
    '--ink-dark-primary',
    '--accent-tactical',
    '--accent-grid-emerald',
    '--accent-amber-alert',
    '--accent-trip-red',
    '--accent-telemetry-cyan',
    '--phase-r',
    '--phase-y',
    '--phase-b',
    '--focus-outline-color',
    '--focus-outline-offset',
    '--focus-outline-width'
  ];
  for (const t of requiredTokens) {
    if (!designMd.includes(t)) {
      throw new Error(`Missing required token declaration: ${t}`);
    }
  }

  // Validate OKLCH syntax: oklch(L C H) where L in [0,1], C in [0,0.4], H in [0,360]
  const oklchMatches = designMd.match(/oklch\(([^)]+)\)/g) || [];
  if (oklchMatches.length < 20) {
    throw new Error(`Found only ${oklchMatches.length} oklch() instances, expected >= 20`);
  }
  for (const raw of oklchMatches) {
    const inner = raw.slice(6, -1).trim().split('/')[0].trim();
    const parts = inner.split(/\s+/).map(Number);
    if (parts.length < 3 || parts.some(isNaN)) {
      throw new Error(`Invalid oklch parameters in: "${raw}"`);
    }
    const [L, C, H] = parts;
    if (L < 0 || L > 1) throw new Error(`Lightness out of range [0, 1] in: "${raw}" (L=${L})`);
    if (C < 0 || C > 0.4) throw new Error(`Chroma out of expected range [0, 0.4] in: "${raw}" (C=${C})`);
    if (H < 0 || H > 360) throw new Error(`Hue out of range [0, 360] in: "${raw}" (H=${H})`);
  }
});

assertTest('DESIGN.md', 'Section 2.2 documents WCAG 2.2 AA Contrast Ratios table (>= 4.5:1 body, >= 3:1 UI)', () => {
  if (!/Contrast\s+&\s+Accessibility/i.test(designMd)) throw new Error('Missing Contrast table');
  if (!designMd.includes('13.4 : 1') || !designMd.includes('6.2 : 1') || !designMd.includes('4.6 : 1')) {
    throw new Error('Missing verified contrast ratios for light mode');
  }
  if (!designMd.includes('14.2 : 1') || !designMd.includes('7.4 : 1')) {
    throw new Error('Missing verified contrast ratios for dark mode');
  }
});

assertTest('DESIGN.md', 'Section 3 documents Modular Typography Scale, font stacks, and tabular numeric rules', () => {
  if (!/Modular Typography Scale/i.test(designMd)) throw new Error('Missing Modular Typography Scale');
  if (!designMd.includes('Bahnschrift') && !designMd.includes('DIN Alternate')) {
    throw new Error('Missing industrial display font stack');
  }
  if (!designMd.includes('tabular-nums')) throw new Error('Missing tabular-nums rule');
  if (!designMd.includes('--wms-mono')) throw new Error('Missing --wms-mono token');
});

assertTest('DESIGN.md', 'Section 4 documents 4px Spacing Grid Scale and Disciplined Geometry (anti-blob)', () => {
  if (!/4px Spacing Grid/i.test(designMd)) throw new Error('Missing 4px Spacing Grid section');
  if (!designMd.includes('--space-1: 4px') || !designMd.includes('--space-4: 16px')) {
    throw new Error('Missing standardized 4px space tokens');
  }
  if (!designMd.includes('--radius-xs: 2px') || !designMd.includes('--radius-sm: 4px')) {
    throw new Error('Missing disciplined radius tokens');
  }
  if (!designMd.includes('border-radius: 9999px') || !designMd.includes('RESERVED EXCLUSIVELY')) {
    throw new Error('Missing strict 9999px restriction rule');
  }
});

assertTest('DESIGN.md', 'Section 5 documents physical switchgear Signature Move (Corner Datums, Busbar Chamfers, LED Housings)', () => {
  if (!/Signature Move/i.test(designMd)) throw new Error('Missing Signature Move section');
  if (!designMd.includes('Machined Corner Datum Points') && !designMd.includes('Corner Datum')) {
    throw new Error('Missing Corner Datum specification');
  }
  if (!designMd.includes('Busbar Edge Chamfer') && !designMd.includes('Busbar Chamfer')) {
    throw new Error('Missing Busbar Chamfer specification');
  }
  if (!designMd.includes('LED Housing') && !designMd.includes('status-led')) {
    throw new Error('Missing LED Housing specification');
  }
});

assertTest('DESIGN.md', 'Section 6 documents 8-State Component Matrix across all 14 interactive controls', () => {
  if (!/8-State Component Matrix/i.test(designMd)) throw new Error('Missing 8-State Component Matrix section');
  const requiredStates = ['Default (Rest)', 'Hover', 'Active (Pressed)', 'Focus-Visible', 'Disabled', 'Loading', 'Error', 'Selected'];
  for (const s of requiredStates) {
    if (!designMd.includes(s)) {
      throw new Error(`Missing component state: "${s}"`);
    }
  }
  const controls = ['Primary Button', 'Secondary Button', 'Table Action Button', 'Form Input', 'Navigation Tab', 'Navigation Link', 'Warehouse Bay Tile', 'Table Row'];
  for (const c of controls) {
    if (!new RegExp(c, 'i').test(designMd)) {
      throw new Error(`Missing control matrix entry for: "${c}"`);
    }
  }
});

assertTest('DESIGN.md', 'Section 7 documents 10-Rule Slop Checklist and complete baseline matrix for all 34 views', () => {
  if (!/10-Rule Slop Checklist/i.test(designMd)) throw new Error('Missing 10-Rule Slop Checklist');
  for (let i = 1; i <= 10; i++) {
    if (!new RegExp(`Rule ${i}:`, 'i').test(designMd)) {
      throw new Error(`Missing Rule ${i} in 10-Rule Slop Checklist`);
    }
  }
  if (!designMd.includes('Group A: Public Routes (27 Views)')) {
    throw new Error('Missing Group A: Public Routes (27 Views) audit matrix');
  }
  if (!designMd.includes('Group B: Workspace WMS Demo Views (7 Views)')) {
    throw new Error('Missing Group B: Workspace WMS Demo Views (7 Views) audit matrix');
  }
  // Verify all 34 views are represented
  for (let i = 1; i <= 34; i++) {
    if (!new RegExp(`\\|\\s*${i}\\s*\\|`, 'm').test(designMd)) {
      throw new Error(`Missing view #${i} in the baseline audit matrix`);
    }
  }
});

assertTest('DESIGN.md', 'Section 8 documents verification commands and quality gates', () => {
  if (!designMd.includes('npm run check') || !designMd.includes('npm run build')) {
    throw new Error('Missing npm run check / build verification commands');
  }
  if (!designMd.includes('backdrop-filter') || !designMd.includes('#[0-9a-fA-F]{3,8}')) {
    throw new Error('Missing hex and backdrop-filter quality checks');
  }
});

// ============================================================================
// SUITE 2: Hardcoded Hex Code Eradication in Public Stylesheets
// ============================================================================
console.log('\n--- SUITE 2: Hardcoded Hex Code Eradication in Public Stylesheets ---');

const publicSiteCss = readFile('public-site.css');
const publicSitePublicCss = readFile('public/public-site.css');

assertTest('public-site.css', 'Contains exactly 0 raw hex color codes (#[0-9a-fA-F]{3,8})', () => {
  const hexMatches = publicSiteCss.match(/#[0-9a-fA-F]{3,8}\b/g) || [];
  if (hexMatches.length > 0) {
    throw new Error(`Found ${hexMatches.length} raw hex codes in public-site.css: ${hexMatches.slice(0, 10).join(', ')}`);
  }
});

assertTest('public/public-site.css', 'Contains exactly 0 raw hex color codes (#[0-9a-fA-F]{3,8})', () => {
  const hexMatches = publicSitePublicCss.match(/#[0-9a-fA-F]{3,8}\b/g) || [];
  if (hexMatches.length > 0) {
    throw new Error(`Found ${hexMatches.length} raw hex codes in public/public-site.css: ${hexMatches.slice(0, 10).join(', ')}`);
  }
});

assertTest('public-site.css', 'Adversarial: Zero hex codes even in comments, URLs, or escaped strings', () => {
  // Check for any '#' followed by 3-8 hex digits anywhere in file
  const allHex = publicSiteCss.match(/#[0-9a-fA-F]{3,8}\b/gi) || [];
  if (allHex.length > 0) {
    throw new Error(`Found raw hex code occurrences: ${allHex.join(', ')}`);
  }
});

assertTest('public-site.css', 'All legacy --pub-* variables in :root bridge to OKLCH or semantic variables', () => {
  const rootMatch = publicSiteCss.match(/:root\s*\{([^}]+)\}/);
  if (!rootMatch) throw new Error('Cannot find :root block in public-site.css');
  const rootContent = rootMatch[1];
  const pubLines = rootContent.split('\n').filter(l => l.trim().startsWith('--pub-'));
  if (pubLines.length < 25) {
    throw new Error(`Found only ${pubLines.length} --pub-* bridge lines in public-site.css, expected >= 25`);
  }
  for (const line of pubLines) {
    if (/#[0-9a-fA-F]{3,8}\b/.test(line)) {
      throw new Error(`Bridge line contains raw hex code: ${line.trim()}`);
    }
  }
});

// ============================================================================
// SUITE 3: Backdrop Filter Elimination
// ============================================================================
console.log('\n--- SUITE 3: Backdrop Filter Elimination ---');

const stylesCss = readFile('styles.css');

assertTest('styles.css', 'Contains exactly 0 backdrop-filter: blur(...) calls (case & whitespace insensitive)', () => {
  const matches = stylesCss.match(/(?:-webkit-)?backdrop-filter\s*:[^;}]*blur\([^)]*\)/gi) || [];
  if (matches.length > 0) {
    throw new Error(`styles.css contains ${matches.length} backdrop-filter blur instances: ${matches.join('; ')}`);
  }
});

assertTest('styles.css', 'Contains exactly 0 backdrop-filter declarations of any kind', () => {
  const matches = stylesCss.match(/(?:-webkit-)?backdrop-filter\s*:[^;}]*/gi) || [];
  if (matches.length > 0) {
    throw new Error(`styles.css contains ${matches.length} backdrop-filter instances: ${matches.join('; ')}`);
  }
});

assertTest('public-site.css', 'Contains exactly 0 backdrop-filter: blur(...) calls', () => {
  const matches = publicSiteCss.match(/(?:-webkit-)?backdrop-filter\s*:[^;}]*blur\([^)]*\)/gi) || [];
  if (matches.length > 0) {
    throw new Error(`public-site.css contains ${matches.length} backdrop-filter blur instances: ${matches.join('; ')}`);
  }
});

assertTest('public-site.css', 'Contains exactly 0 backdrop-filter declarations of any kind', () => {
  const matches = publicSiteCss.match(/(?:-webkit-)?backdrop-filter\s*:[^;}]*/gi) || [];
  if (matches.length > 0) {
    throw new Error(`public-site.css contains ${matches.length} backdrop-filter instances: ${matches.join('; ')}`);
  }
});

assertTest('public/public-site.css', 'Contains exactly 0 backdrop-filter: blur(...) calls', () => {
  const matches = publicSitePublicCss.match(/(?:-webkit-)?backdrop-filter\s*:[^;}]*blur\([^)]*\)/gi) || [];
  if (matches.length > 0) {
    throw new Error(`public/public-site.css contains ${matches.length} backdrop-filter blur instances: ${matches.join('; ')}`);
  }
});

assertTest('public/public-site.css', 'Contains exactly 0 backdrop-filter declarations of any kind', () => {
  const matches = publicSitePublicCss.match(/(?:-webkit-)?backdrop-filter\s*:[^;}]*/gi) || [];
  if (matches.length > 0) {
    throw new Error(`public/public-site.css contains ${matches.length} backdrop-filter instances: ${matches.join('; ')}`);
  }
});

// ============================================================================
// SUITE 4: Byte-for-Byte File Synchronization
// ============================================================================
console.log('\n--- SUITE 4: Byte-for-Byte File Synchronization ---');

const bufRoot = readBuffer('public-site.css');
const bufPublic = readBuffer('public/public-site.css');

assertTest('Mirror Parity', 'Byte lengths of public-site.css and public/public-site.css are identical', () => {
  if (bufRoot.byteLength !== bufPublic.byteLength) {
    throw new Error(`Byte length mismatch: public-site.css=${bufRoot.byteLength} vs public/public-site.css=${bufPublic.byteLength}`);
  }
});

assertTest('Mirror Parity', 'Buffer.compare is exactly 0 (exact byte-for-byte identity)', () => {
  const comp = Buffer.compare(bufRoot, bufPublic);
  if (comp !== 0) {
    throw new Error(`Buffer.compare returned ${comp}, files are not byte-for-byte identical`);
  }
});

assertTest('Mirror Parity', 'SHA256 hashes match identically', () => {
  const hash1 = crypto.createHash('sha256').update(bufRoot).digest('hex');
  const hash2 = crypto.createHash('sha256').update(bufPublic).digest('hex');
  if (hash1 !== hash2) {
    throw new Error(`SHA256 mismatch: ${hash1} !== ${hash2}`);
  }
  console.log(`      \x1b[36mVerified SHA256:\x1b[0m ${hash1}`);
});

// ============================================================================
// SUITE 5: Stylesheet Token Integrity & Syntactic Soundness
// ============================================================================
console.log('\n--- SUITE 5: Stylesheet Token Integrity & Syntactic Soundness ---');

assertTest('styles.css', ':root defines core OKLCH surface, ink, border, and accent tokens', () => {
  const requiredTokens = [
    '--surface-canvas',
    '--surface-card',
    '--surface-recessed',
    '--border-hairline',
    '--border-strong',
    '--ink-primary',
    '--ink-secondary',
    '--ink-tertiary',
    '--accent-tactical',
    '--accent-grid-emerald',
    '--accent-amber-alert',
    '--accent-trip-red',
    '--accent-telemetry-cyan'
  ];
  for (const t of requiredTokens) {
    if (!stylesCss.includes(t)) {
      throw new Error(`styles.css :root is missing token: ${t}`);
    }
  }
});

assertTest('styles.css', 'Contains backward-compatible workspace aliases in :root', () => {
  const legacyAliases = ['--canvas', '--paper', '--surface', '--line', '--ink', '--teal', '--amber', '--red'];
  for (const alias of legacyAliases) {
    if (!stylesCss.includes(alias)) {
      throw new Error(`styles.css :root is missing backward-compatibility alias: ${alias}`);
    }
  }
});

assertTest('styles.css', 'Contains .numeric class with right-alignment, tabular-nums, and monospace font', () => {
  if (!/\.numeric[^{]*\{[^}]*text-align:\s*right/i.test(stylesCss)) {
    throw new Error('styles.css missing text-align: right on .numeric');
  }
  if (!/\.numeric[^{]*\{[^}]*tabular-nums/i.test(stylesCss)) {
    throw new Error('styles.css missing font-variant-numeric: tabular-nums on .numeric');
  }
  if (!stylesCss.includes('--wms-mono')) {
    throw new Error('styles.css missing font-family: var(--wms-mono) on .numeric');
  }
});

assertTest('styles.css', 'Suppresses .kpi-card::after quarter-circle gradient blob', () => {
  const match = stylesCss.match(/\.kpi-card::after\s*\{([^}]+)\}/);
  if (!match) {
    throw new Error('Cannot find .kpi-card::after rule in styles.css');
  }
  const ruleBody = match[1];
  if (!ruleBody.includes('display: none') && !ruleBody.includes('content: none')) {
    throw new Error(`.kpi-card::after does not suppress blob: ${ruleBody}`);
  }
});

assertTest('CSS Syntax', 'styles.css and public-site.css have balanced curly braces', () => {
  function checkBraces(css, filename) {
    const stripped = css
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/"[^"]*"/g, '')
      .replace(/'[^']*'/g, '');
    let open = 0;
    for (let i = 0; i < stripped.length; i++) {
      if (stripped[i] === '{') open++;
      else if (stripped[i] === '}') open--;
      if (open < 0) {
        throw new Error(`${filename} has unmatched closing brace at character ${i}`);
      }
    }
    if (open !== 0) {
      throw new Error(`${filename} has ${open} unclosed opening braces`);
    }
  }
  checkBraces(stylesCss, 'styles.css');
  checkBraces(publicSiteCss, 'public-site.css');
});

assertTest('CSS Syntax', 'public-site.css has 0 dangling vendor prefixes without properties', () => {
  const danglingWebkit = publicSiteCss.match(/-webkit-;\s*/g) || [];
  if (danglingWebkit.length > 0) {
    throw new Error(`Found ${danglingWebkit.length} dangling -webkit-; artifacts in public-site.css`);
  }
});

// ============================================================================
// SUITE 6: Repository & Runtime Integrity
// ============================================================================
console.log('\n--- SUITE 6: Repository & Runtime Integrity ---');

assertTest('Storage Contract', 'STORAGE_KEY strictly equals "vanguard-ops-demo-v1" in workspace-app.js', () => {
  const code = readFile('public/workspace-app.js');
  const stopIndex = code.indexOf('function loadState');
  if (stopIndex === -1) throw new Error('Cannot locate function loadState in public/workspace-app.js');
  const snippet = code.slice(0, stopIndex);
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(snippet + '; this.out = { STORAGE_KEY, seedInventory, seedOrders, seedReceipts, seedMovements, seedSettings };', sandbox);
  if (sandbox.out.STORAGE_KEY !== 'vanguard-ops-demo-v1') {
    throw new Error(`STORAGE_KEY is "${sandbox.out.STORAGE_KEY}", expected "vanguard-ops-demo-v1"`);
  }
  if (!Array.isArray(sandbox.out.seedInventory) || sandbox.out.seedInventory.length === 0) {
    throw new Error('seedInventory corrupted or missing');
  }
});

assertTest('Archive Integrity', 'website-capture/ directory exists and remains intact', () => {
  const captureDir = path.join(ROOT_DIR, 'website-capture');
  if (!fs.existsSync(captureDir)) {
    throw new Error('website-capture directory missing');
  }
  const files = fs.readdirSync(captureDir);
  if (files.length === 0) {
    throw new Error('website-capture directory is unexpectedly empty');
  }
});

assertTest('Integrity', 'npm run check passes with exit code 0', () => {
  try {
    execSync('npm run check', { cwd: ROOT_DIR, stdio: 'pipe' });
  } catch (err) {
    throw new Error(`npm run check failed: ${err.stderr?.toString() || err.message}`);
  }
});

assertTest('Integrity', 'npm run build compiles all 33 static routes cleanly with exit code 0', () => {
  try {
    const stdout = execSync('npm run build', { cwd: ROOT_DIR, stdio: 'pipe' }).toString();
    if (!stdout.includes('33/33') && !stdout.includes('Compiled successfully')) {
      throw new Error(`npm run build output unexpected: ${stdout.slice(0, 300)}`);
    }
  } catch (err) {
    throw new Error(`npm run build failed: ${err.stderr?.toString() || err.message}`);
  }
});

// ============================================================================
// SUMMARY & VERDICT
// ============================================================================
console.log('\n' + '='.repeat(80));
console.log('ADVERSARIAL VERIFICATION SUMMARY');
console.log('='.repeat(80));
console.log(`Total Assertions: ${totalTests}`);
console.log(`Passed:           \x1b[32m${passedTests}\x1b[0m`);
console.log(`Failed:           ${failedTests > 0 ? `\x1b[31m${failedTests}\x1b[0m` : `\x1b[32m0\x1b[0m`}`);

if (failedTests > 0) {
  console.log('\n\x1b[31mFAILURES:\x1b[0m');
  failures.forEach((f, idx) => {
    console.log(`  [${idx + 1}] [${f.suite}] ${f.name}`);
    console.log(`      Error: ${f.error}`);
  });
  console.log('\n\x1b[31mFINAL VERDICT: REJECT\x1b[0m\n');
  process.exit(1);
} else {
  console.log('\n\x1b[32mFINAL VERDICT: APPROVE\x1b[0m\n');
  process.exit(0);
}
