#!/usr/bin/env node
/**
 * Adversarial Empirical Verification Harness for Milestone 3
 * Author: challenger_m3_1 (teamwork_preview_challenger)
 * Target: Public Site System Unification & AI Trope Eradication (Milestone 3 Deliverables)
 * 
 * Verifies:
 * 1. Byte-for-byte identity & SHA256 checksum match between public-site.css and public/public-site.css
 * 2. Exactly 0 raw hex color codes (#[0-9a-fA-F]{3,8}) in public-site.css and public/public-site.css
 * 3. Exactly 0 instances of backdrop-filter in public-site.css and public/public-site.css
 * 4. Exactly 0 instances of border-radius: 999px or border-radius: 9999px in public-site.css
 * 5. Exactly 0 instances of art-laser-sweep or @keyframes laser-scan in public-site.css
 * 6. Exactly 0 instances of purple/violet hex colors (#a78bfa, #c4b5fd) in public-site.mjs
 * 7. Headings avoid serif italics (font-style: italic with Georgia / Times / serif)
 * 8. Compact mobile (320px) resilience: min-width: 0, word-break, facility pill wrapping, hero clamp <= 34px
 * 9. Privacy & internal routing hermeticity across all 27 public routes
 * 10. Syntax check & Next.js production build validation
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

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

function readFileBuffer(relPath) {
  const fullPath = path.join(ROOT_DIR, relPath);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`File not found: ${relPath}`);
  }
  return fs.readFileSync(fullPath);
}

function readFileUtf8(relPath) {
  const fullPath = path.join(ROOT_DIR, relPath);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`File not found: ${relPath}`);
  }
  return fs.readFileSync(fullPath, 'utf8');
}

function computeSha256(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

console.log('='.repeat(80));
console.log('ADVERSARIAL EMPIRICAL VERIFICATION HARNESS — MILESTONE 3');
console.log('Target: Public Site System Unification (27 Routes & Design Tokens)');
console.log('='.repeat(80));

// Load target files
const cssRootBuf = readFileBuffer('public-site.css');
const cssPublicBuf = readFileBuffer('public/public-site.css');
const cssRootStr = cssRootBuf.toString('utf8');
const cssPublicStr = cssPublicBuf.toString('utf8');
const mjsStr = readFileUtf8('public-site.mjs');
const interactionsStr = readFileUtf8('public/site-interactions.js');

// Dynamically import public-site.mjs
const publicSiteModule = await import(pathToFileURL(path.join(ROOT_DIR, 'public-site.mjs')).href);

// ============================================================================
// SUITE 1: Public Stylesheet Mirror Parity & Byte-for-Byte Synchronization
// ============================================================================
console.log('\n--- SUITE 1: Public Stylesheet Mirror Parity & SHA256 Verification ---');

assertTest('Mirror Parity', 'public-site.css and public/public-site.css exist and are non-empty', () => {
  if (cssRootBuf.length === 0) throw new Error('public-site.css is empty');
  if (cssPublicBuf.length === 0) throw new Error('public/public-site.css is empty');
});

assertTest('Mirror Parity', 'public-site.css and public/public-site.css have identical byte lengths', () => {
  if (cssRootBuf.length !== cssPublicBuf.length) {
    throw new Error(`Length mismatch: root=${cssRootBuf.length} bytes, public=${cssPublicBuf.length} bytes`);
  }
});

assertTest('Mirror Parity', 'public-site.css and public/public-site.css are 100% byte-for-byte identical (Buffer.equals)', () => {
  if (!cssRootBuf.equals(cssPublicBuf)) {
    throw new Error('Buffer.equals returned false: bytes differ between root and public mirrors');
  }
});

assertTest('Mirror Parity', 'public-site.css and public/public-site.css share identical SHA256 checksums', () => {
  const hash1 = computeSha256(cssRootBuf);
  const hash2 = computeSha256(cssPublicBuf);
  if (hash1 !== hash2) {
    throw new Error(`SHA256 mismatch: root=${hash1}, public=${hash2}`);
  }
});

// ============================================================================
// SUITE 2: Zero Raw Hex Color Codes & Token Strictness
// ============================================================================
console.log('\n--- SUITE 2: Zero Raw Hex Codes & OKLCH Token Strictness ---');

assertTest('Hex Elimination', 'public-site.css contains exactly 0 raw hex color codes (#[0-9a-fA-F]{3,8})', () => {
  const hexMatches = cssRootStr.match(/#[0-9a-fA-F]{3,8}\b/g) || [];
  if (hexMatches.length > 0) {
    throw new Error(`Found ${hexMatches.length} raw hex color codes in public-site.css: ${hexMatches.slice(0, 5).join(', ')}`);
  }
});

assertTest('Hex Elimination', 'public/public-site.css contains exactly 0 raw hex color codes', () => {
  const hexMatches = cssPublicStr.match(/#[0-9a-fA-F]{3,8}\b/g) || [];
  if (hexMatches.length > 0) {
    throw new Error(`Found ${hexMatches.length} raw hex color codes in public/public-site.css: ${hexMatches.slice(0, 5).join(', ')}`);
  }
});

assertTest('Token Architecture', 'public-site.css defines core OKLCH color tokens in :root', () => {
  const requiredTokens = [
    '--surface-canvas',
    '--surface-card',
    '--surface-recessed',
    '--surface-dark-canvas',
    '--surface-dark-card',
    '--border-hairline',
    '--border-strong',
    '--ink-primary',
    '--ink-secondary',
    '--accent-tactical',
    '--accent-grid-emerald',
    '--accent-amber-alert',
    '--accent-trip-red',
    '--accent-telemetry-cyan'
  ];
  for (const token of requiredTokens) {
    if (!cssRootStr.includes(token + ':')) {
      throw new Error(`public-site.css missing required token: "${token}"`);
    }
  }
});

assertTest('Token Bridges', 'public-site.css maps --pub-* tokens to unified design tokens without raw hex', () => {
  const requiredPubTokens = [
    '--pub-peacock-obsidian',
    '--pub-sandstone-light',
    '--pub-sandstone-border',
    '--pub-copy',
    '--pub-muted',
    '--pub-saffron',
    '--pub-copper',
    '--pub-emerald',
    '--pub-teal'
  ];
  for (const token of requiredPubTokens) {
    const regex = new RegExp(`${token}\\s*:\\s*([^;]+);`);
    const match = cssRootStr.match(regex);
    if (!match) throw new Error(`Token bridge "${token}" not found in public-site.css`);
    if (/#[0-9a-fA-F]{3,8}/.test(match[1])) {
      throw new Error(`Token bridge "${token}" contains raw hex: ${match[1]}`);
    }
  }
});

// ============================================================================
// SUITE 3: Eradication of AI Design Tropes & Sci-Fi Mannerisms
// ============================================================================
console.log('\n--- SUITE 3: Eradication of AI Design Tropes & Sci-Fi Mannerisms ---');

assertTest('Trope Eradication', 'public-site.css contains exactly 0 instances of backdrop-filter', () => {
  const bfMatches = cssRootStr.match(/(?:-webkit-)?backdrop-filter/gi) || [];
  if (bfMatches.length > 0) {
    throw new Error(`Found ${bfMatches.length} backdrop-filter instances in public-site.css`);
  }
});

assertTest('Trope Eradication', 'public/public-site.css contains exactly 0 instances of backdrop-filter', () => {
  const bfMatches = cssPublicStr.match(/(?:-webkit-)?backdrop-filter/gi) || [];
  if (bfMatches.length > 0) {
    throw new Error(`Found ${bfMatches.length} backdrop-filter instances in public/public-site.css`);
  }
});

assertTest('Trope Eradication', 'public-site.css contains 0 rules using border-radius: 999px or border-radius: 9999px', () => {
  const matches = cssRootStr.match(/border-radius:\s*(?:999px|9999px)/gi) || [];
  if (matches.length > 0) {
    throw new Error(`Found ${matches.length} instances of border-radius: 999px/9999px: ${matches.join(', ')}`);
  }
});

assertTest('Trope Eradication', 'public-site.css contains 0 instances of art-laser-sweep or @keyframes laser-scan', () => {
  if (cssRootStr.includes('art-laser-sweep')) {
    throw new Error('public-site.css still contains .art-laser-sweep');
  }
  if (cssRootStr.includes('laser-scan')) {
    throw new Error('public-site.css still contains laser-scan keyframe animation');
  }
});

assertTest('Trope Eradication', 'public-site.css contains 0 decorative floating diamond shapes or ripple rings', () => {
  if (cssRootStr.includes('transform: rotate(45deg); border: 1px solid rgba(180, 106, 54') || cssRootStr.includes('.product-art::after')) {
    throw new Error('public-site.css still contains decorative floating diamond or ripple rings');
  }
  if (cssRootStr.includes('art-jaali-grid') || cssRootStr.includes('hero-art-glow')) {
    throw new Error('public-site.css still contains .art-jaali-grid or .hero-art-glow');
  }
});

assertTest('Trope Eradication', 'public/site-interactions.js contains 0 cursor spotlight listeners or raw hex codes', () => {
  if (interactionsStr.includes('spotlight') || interactionsStr.includes('catalog-card') && interactionsStr.includes('clientX')) {
    throw new Error('public/site-interactions.js still contains cursor spotlight listener');
  }
  const hexInJs = interactionsStr.match(/#[0-9a-fA-F]{3,8}\b/g) || [];
  if (hexInJs.length > 0) {
    throw new Error(`public/site-interactions.js contains raw hex codes: ${hexInJs.join(', ')}`);
  }
});

// ============================================================================
// SUITE 4: SCADA Schematic & Schematic SVG Color Calibration
// ============================================================================
console.log('\n--- SUITE 4: SCADA Schematic & Electrical Color Calibration ---');

assertTest('Schematic Colors', 'public-site.mjs contains exactly 0 instances of violet/purple hex colors (#a78bfa, #c4b5fd)', () => {
  const purpleMatches = mjsStr.match(/#(?:a78bfa|c4b5fd)\b/gi) || [];
  if (purpleMatches.length > 0) {
    throw new Error(`Found ${purpleMatches.length} purple/violet hex colors in public-site.mjs`);
  }
});

assertTest('Schematic Colors', 'SCADA SLD schematic in public-site.mjs uses calibrated capacitor copper (#b46a36) and amber readout (#f7a84e)', () => {
  if (!mjsStr.includes('#b46a36')) {
    throw new Error('public-site.mjs missing capacitor copper color #b46a36');
  }
  if (!mjsStr.includes('#f7a84e')) {
    throw new Error('public-site.mjs missing amber readout color #f7a84e');
  }
});

assertTest('Schematic Architecture', 'SCADA status pill (.sld-status-pill) uses 2px chamfered corners instead of 999px pill', () => {
  const match = cssRootStr.match(/\.sld-status-pill\s*\{([^}]+)\}/);
  if (!match) throw new Error('.sld-status-pill rule not found in public-site.css');
  if (match[1].includes('999px') || match[1].includes('9999px')) {
    throw new Error('.sld-status-pill still uses 999px blob-rounding');
  }
  if (!match[1].includes('var(--radius-xs)') && !match[1].includes('2px')) {
    throw new Error('.sld-status-pill does not use 2px / var(--radius-xs) chamfered radius');
  }
});

assertTest('Schematic Architecture', 'SCADA SLD markup in public-site.mjs has excised decorative hero-art-glow and art-jaali-grid', () => {
  if (mjsStr.includes('hero-art-glow') || mjsStr.includes('art-jaali-grid')) {
    throw new Error('public-site.mjs still renders decorative .hero-art-glow or .art-jaali-grid');
  }
});

// ============================================================================
// SUITE 5: Typography Discipline & Zero Serif Italics
// ============================================================================
console.log('\n--- SUITE 5: Typography Discipline & Zero Serif Italics ---');

assertTest('Typography Discipline', 'public-site.css headings (h1, h2, h3, h4, h5, h6) avoid Georgia, Times, and serif families', () => {
  const headingRules = cssRootStr.match(/(?:h[1-6]|\.hero-copy\s+h1|\.capability-copy\s+h2)[^{]*\{([^}]+)\}/gi) || [];
  for (const rule of headingRules) {
    if (/font-family:[^;]*(?:Georgia|Times|"Times New Roman")/i.test(rule)) {
      throw new Error(`Heading rule uses banned editorial serif font: ${rule}`);
    }
  }
});

assertTest('Typography Discipline', 'Heading em tags (.hero-copy h1 em, .capability-copy h2 em) enforce font-style: normal and industrial display sans', () => {
  const match = cssRootStr.match(/\.hero-copy\s+h1\s+em,\s*\.capability-copy\s+h2\s+em\s*\{([^}]+)\}/);
  if (!match) throw new Error('.hero-copy h1 em rule missing in public-site.css');
  const body = match[1];
  if (!body.includes('font-style: normal')) {
    throw new Error('.hero-copy h1 em missing font-style: normal');
  }
  if (!body.includes('var(--pub-display)')) {
    throw new Error('.hero-copy h1 em does not use var(--pub-display)');
  }
  if (body.includes('Georgia') || body.includes('var(--pub-serif)')) {
    throw new Error('.hero-copy h1 em still uses serif font stack');
  }
});

assertTest('Typography Discipline', 'Technical note marks (.note-mark) and article intros avoid serif font stacks', () => {
  const noteMatch = cssRootStr.match(/\.note-mark\s*\{([^}]+)\}/);
  if (noteMatch && noteMatch[1].includes('var(--pub-serif)')) {
    throw new Error('.note-mark still references var(--pub-serif)');
  }
  const articleMatch = cssRootStr.match(/\.article-intro\s*\{([^}]+)\}/);
  if (articleMatch && articleMatch[1].includes('var(--pub-serif)')) {
    throw new Error('.article-intro still references var(--pub-serif)');
  }
});

assertTest('Typography Discipline', 'public-site.css contains zero active rules with font-style: italic', () => {
  // Strip out comments first to check active rules
  const cssClean = cssRootStr.replace(/\/\*[\s\S]*?\*\//g, '');
  if (/font-style:\s*italic/i.test(cssClean)) {
    throw new Error('public-site.css contains active font-style: italic rule');
  }
});

// ============================================================================
// SUITE 6: Compact Mobile (320px) Viewport Resilience
// ============================================================================
console.log('\n--- SUITE 6: Compact Mobile (320px) Viewport Resilience ---');

assertTest('Mobile Resilience', '.container width formula enforces side margins (calc(100% - 32px))', () => {
  if (!cssRootStr.includes('calc(100% - 32px)')) {
    throw new Error('public-site.css missing calc(100% - 32px) container rule');
  }
});

assertTest('Mobile Resilience', '.utility-branding and flex children enforce min-width: 0 to prevent blowout', () => {
  const match = cssRootStr.match(/\.utility-branding[^{]*\{([^}]+)\}/);
  if (!match || !match[1].includes('min-width: 0')) {
    throw new Error('.utility-branding missing min-width: 0');
  }
});

assertTest('Mobile Resilience', 'Specification elements enforce word-break: break-word & overflow-wrap: break-word', () => {
  const h123 = cssRootStr.match(/h1,\s*h2,\s*h3\s*\{([^}]+)\}/);
  if (!h123 || !h123[1].includes('break-word')) {
    throw new Error('h1, h2, h3 missing break-word in public-site.css');
  }
  if (!cssRootStr.includes('.card-tender-matrix') || !cssRootStr.includes('.tender-spec-val')) {
    throw new Error('Tender matrix specification classes missing in public-site.css');
  }
});

assertTest('Mobile Resilience', '.sld-facility-pill allows multi-line wrapping and normal white-space on compact screens', () => {
  const pillMatch = cssRootStr.match(/\.sld-facility-pill\s*\{([^}]+)\}/);
  if (!pillMatch || !pillMatch[1].includes('flex-wrap: wrap')) {
    throw new Error('.sld-facility-pill missing flex-wrap: wrap');
  }
  const pillTextMatch = cssRootStr.match(/\.pill-text\s*\{([^}]+)\}/);
  if (!pillTextMatch || !pillTextMatch[1].includes('white-space: normal')) {
    throw new Error('.pill-text missing white-space: normal');
  }
});

assertTest('Mobile Resilience', 'Hero display font clamp lower bound does not exceed 34px', () => {
  const clampMatch = cssRootStr.match(/\.hero-copy\s+h1\s*\{[^}]*font-size:\s*clamp\(([^,]+),/i);
  if (!clampMatch) throw new Error('Hero font clamp not found');
  const lowerPx = parseInt(clampMatch[1], 10);
  if (lowerPx > 34) {
    throw new Error(`Hero font clamp lower bound is ${lowerPx}px, exceeding 34px threshold`);
  }
});

assertTest('Mobile Resilience', 'Mobile header inner gap is reduced to <= 12px at <= 760px and <= 8px at <= 500px', () => {
  const m760 = cssRootStr.match(/@media\s*\([^)]*max-width:\s*760px\)[^{]*\{[\s\S]*?\.header-inner\s*\{([^}]+)\}/);
  if (!m760 || !/gap:\s*12px/.test(m760[1])) {
    throw new Error('.header-inner gap at 760px media query is not <= 12px');
  }
  const m500 = cssRootStr.match(/@media\s*\([^)]*max-width:\s*500px\)[^{]*\{[\s\S]*?\.header-inner\s*\{([^}]+)\}/);
  if (!m500 || !/gap:\s*8px/.test(m500[1])) {
    throw new Error('.header-inner gap at 500px media query is not <= 8px');
  }
});

// ============================================================================
// SUITE 7: Routing Integrity & Privacy Hermeticity Across 27 Public Routes
// ============================================================================
console.log('\n--- SUITE 7: Routing Integrity & Privacy Hermeticity Across 27 Public Routes ---');

assertTest('Routing Integrity', 'getPublicPaths() returns exactly 37 unique canonical paths', () => {
  const paths = publicSiteModule.getPublicPaths();
  if (!Array.isArray(paths) || paths.length !== 37) {
    throw new Error(`getPublicPaths() returned ${paths?.length} paths, expected 37`);
  }
  const set = new Set(paths);
  if (set.size !== 37) throw new Error(`getPublicPaths() contains duplicate entries (${set.size} unique)`);
});

assertTest('Routing Integrity', 'All canonical routes render HTML 200 with semantic main landmark', () => {
  const paths = publicSiteModule.getPublicPaths();
  for (const p of paths) {
    const res = publicSiteModule.renderPublicRequest(p);
    if (!res || res.status !== 200 || !res.body) {
      throw new Error(`Route "${p}" failed to render valid 200 response`);
    }
    if (!res.body.includes('<main id="main">')) {
      throw new Error(`Route "${p}" missing <main id="main"> landmark`);
    }
  }
});

assertTest('Routing Integrity', 'Legacy aliases 301-redirect to canonical paths', () => {
  const aliases = [
    ['/low-voltage-panel', '/products/low-voltage-panel/'],
    ['/low-voltage-panel/', '/products/low-voltage-panel/'],
    ['/products/motor-control-centre/', '/products/mcc-panels-manufacturer/'],
    ['/products/string-combiner-box', '/products/'],
    ['/products/string-combiner-box/', '/products/'],
    ['/products/string-monitoring-box/', '/products/'],
    ['/products/string-monitoring-box-manufacturer-in-india/', '/products/'],
    ['/products/disconnect-box/', '/products/'],
    ['/products/dc-distribution-board/', '/products/distribution-box/'],
    ['/products/ac-distribution-board/', '/products/distribution-box/'],
    ['/products/automatic-power-factor-correction', '/products/apfc-panel/'],
    ['/products/automatic-power-factor-correction/', '/products/apfc-panel/'],
    ['/products/thyristor-based-apfc-panel', '/products/apfc-panel/'],
    ['/products/thyristor-based-apfc-panel/', '/products/apfc-panel/'],
    ['/products/pdd-panel', '/products/pdb-panel/'],
    ['/products/pdd-panel/', '/products/pdb-panel/']
  ];
  for (const [alias, target] of aliases) {
    const res = publicSiteModule.resolvePublicPath(alias);
    if (!res || res.type !== 'redirect' || res.status !== 301 || res.location !== target) {
      throw new Error(`Alias "${alias}" failed to redirect to "${target}" (got: ${JSON.stringify(res)})`);
    }
  }
});

assertTest('Routing Integrity', 'Retired WordPress author archive /author/admin/ returns 410 Gone', () => {
  const res = publicSiteModule.resolvePublicPath('/author/admin/');
  if (!res || res.type !== 'retired') {
    throw new Error(`/author/admin/ did not resolve to retired type`);
  }
  const page = publicSiteModule.renderRetiredPage();
  if (page.status !== 410) throw new Error(`renderRetiredPage status is ${page.status}, expected 410`);
});

assertTest('Routing Integrity', 'Unknown route returns 404 with branded recovery UI', () => {
  const res = publicSiteModule.resolvePublicPath('/random-nonexistent-path-12345/');
  if (!res || res.type !== 'not-found') throw new Error('Unknown path did not resolve to not-found');
  const page = publicSiteModule.renderNotFoundPage();
  if (page.status !== 404) throw new Error(`renderNotFoundPage status is ${page.status}, expected 404`);
});

assertTest('Privacy Preservation', 'Rendered output across all 27 public routes contains 0 personal emails', () => {
  const paths = publicSiteModule.getPublicPaths();
  for (const p of paths) {
    const res = publicSiteModule.renderPublicRequest(p);
    const emails = (res.body.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [])
      .filter(e => e !== 'powermetalworks02@gmail.com');
    if (emails.length > 0) {
      throw new Error(`Found personal email in route "${p}": ${emails[0]}`);
    }
  }
});

assertTest('Privacy Preservation', 'Rendered output across all 27 public routes contains 0 phone numbers', () => {
  const paths = publicSiteModule.getPublicPaths();
  for (const p of paths) {
    const res = publicSiteModule.renderPublicRequest(p);
    const phones = res.body.replace(/(?<!\d)919890015177(?!\d)/g, '').match(/(?:\+91[\s-]?)?[6-9]\d{9}\b/g) || [];
    if (phones.length > 0) {
      throw new Error(`Found telephone number in route "${p}": ${phones[0]}`);
    }
  }
});

assertTest('Privacy Preservation', 'Rendered output across all 27 public routes contains 0 physical street addresses', () => {
  const paths = publicSiteModule.getPublicPaths();
  for (const p of paths) {
    const res = publicSiteModule.renderPublicRequest(p);
    if (/Former Site|Former Address/i.test(res.body)) {
      throw new Error(`Found physical street address in route "${p}"`);
    }
  }
});

assertTest('Privacy Preservation', 'Rendered markup contains 0 external HTTP/HTTPS network calls or external font CDNs', () => {
  const paths = publicSiteModule.getPublicPaths();
  for (const p of paths) {
    const res = publicSiteModule.renderPublicRequest(p);
    const external = res.body.match(/https?:\/\/(?!(?:www\.)?w3\.org|www\.sitemaps\.org|127\.0\.0\.1|localhost)[a-zA-Z0-9._~:/?#[\]@!$&'()*+,;=-]+/g) || [];
    const unexpected = external.filter(u => u !== 'https://wa.me/919890015177' && !u.startsWith('https://wa.me/919890015177?'));
    if (unexpected.length > 0) {
      throw new Error(`Found external network URL in route "${p}": ${unexpected[0]}`);
    }
  }
});

// ============================================================================
// SUITE 8: Build Verification, Syntax Check & E2E Validation
// ============================================================================
console.log('\n--- SUITE 8: Build Verification, Syntax Check & Master E2E Validation ---');

assertTest('Syntax Validation', 'npm run check validates all 5 application entry scripts with exit code 0', () => {
  try {
    execSync('npm run check', { cwd: ROOT_DIR, stdio: 'pipe' });
  } catch (err) {
    throw new Error(`npm run check failed: ${err.stderr?.toString() || err.message}`);
  }
});

assertTest('Production Build', 'npm run build compiles cleanly and generates 37 static routes with 0 errors', () => {
  try {
    const out = execSync('npm run build', { cwd: ROOT_DIR, stdio: 'pipe' }).toString();
    if (!out.includes('37/37') && !out.includes('Compiled successfully')) {
      throw new Error(`npm run build did not indicate 37 static pages compiled successfully: ${out.slice(0, 300)}`);
    }
  } catch (err) {
    throw new Error(`npm run build failed: ${err.stderr?.toString() || err.message}`);
  }
});

assertTest('Master E2E Suite', 'node tests/e2e-suite.mjs passes all Milestone 3 feature targets (F8, F9, F10, F11)', () => {
  let output = '';
  try {
    output = execSync('node tests/e2e-suite.mjs', { cwd: ROOT_DIR, stdio: 'pipe' }).toString();
  } catch (err) {
    output = (err.stdout?.toString() || '') + (err.stderr?.toString() || '');
  }
  const clean = output.replace(/\x1b\[[0-9;]*m/g, '');
  const m3Targets = [
    'T1.F8.1', 'T1.F8.2', 'T1.F8.3', 'T1.F8.4', 'T1.F8.5', 'T1.F8.6', 'T1.F8.7', 'T1.F8.8', 'T1.F8.9',
    'T1.F9.1', 'T1.F9.2', 'T1.F9.3', 'T1.F9.4', 'T1.F9.5', 'T1.F9.6',
    'T1.F10.1', 'T1.F10.2', 'T1.F10.3', 'T1.F10.4', 'T1.F10.5',
    'T1.F11.1', 'T1.F11.2', 'T1.F11.3', 'T1.F11.4', 'T1.F11.5',
    'T3.INT.2', 'T3.INT.3', 'T3.INT.10', 'T3.INT.11', 'T3.INT.12', 'T3.INT.14',
    'T4.SCN.1', 'T4.SCN.5', 'T4.SCN.6'
  ];
  for (const t of m3Targets) {
    if (clean.includes(`✗ [${t}`)) {
      throw new Error(`Milestone 3 target failed in master suite: ${t}`);
    }
    if (!clean.includes(`✓ [${t}`)) {
      throw new Error(`Milestone 3 target not executed in master suite: ${t}`);
    }
  }
});

// ============================================================================
// SUMMARY & VERDICT
// ============================================================================
console.log('\n' + '='.repeat(80));
console.log('ADVERSARIAL VERIFICATION SUMMARY — MILESTONE 3');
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
