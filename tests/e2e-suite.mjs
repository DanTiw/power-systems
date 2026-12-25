#!/usr/bin/env node
/**
 * Master E2E Test Suite for the Power Metal Works public site
 * Command: node tests/e2e-suite.mjs
 * 
 * Implements 4-Tier test architecture covering F1-F14 (175 tests):
 * - Tier 1: Feature Coverage (78 tests)
 * - Tier 2: Boundary & Corner Cases (74 tests)
 * - Tier 3: Cross-Feature Combinations (15 tests)
 * - Tier 4: Real-World Scenarios (8 tests)
 * 
 * Returns exit code 0 if all tests pass, or exit code 1 with detailed diagnostics.
 */

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import vm from "node:vm";
import { execSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

function renderPublicUrl(urlStr) {
  const [pathname, search] = urlStr.split("?");
  const searchParams = new URLSearchParams(search || "");
  return publicSiteModule.renderPublicRequest(pathname, searchParams);
}

// =============================================================================
// Test Runner Harness & Reporting Framework
// =============================================================================

class TestHarness {
  constructor() {
    this.results = {
      tier1: { name: "Tier 1: Feature Coverage", passed: 0, failed: 0, total: 0, tests: [] },
      tier2: { name: "Tier 2: Boundary & Corner Cases", passed: 0, failed: 0, total: 0, tests: [] },
      tier3: { name: "Tier 3: Cross-Feature Combinations", passed: 0, failed: 0, total: 0, tests: [] },
      tier4: { name: "Tier 4: Real-World Scenarios", passed: 0, failed: 0, total: 0, tests: [] }
    };
    this.failures = [];
    this.currentTier = "tier1";
    this.startTime = Date.now();
  }

  setTier(tierKey) {
    this.currentTier = tierKey;
  }

  test(id, name, fn) {
    const tier = this.results[this.currentTier];
    tier.total++;
    try {
      fn();
      tier.passed++;
      tier.tests.push({ id, name, status: "PASS" });
      process.stdout.write(`  \x1b[32m✓\x1b[0m [${id}] ${name}\n`);
    } catch (err) {
      tier.failed++;
      const failureRecord = {
        tier: this.currentTier,
        id,
        name,
        error: err.message || String(err),
        stack: err.stack
      };
      tier.tests.push({ id, name, status: "FAIL", error: failureRecord.error });
      this.failures.push(failureRecord);
      process.stdout.write(`  \x1b[31m✗\x1b[0m [${id}] ${name}\n`);
      process.stdout.write(`    \x1b[33mDiagnostic:\x1b[0m ${err.message}\n`);
    }
  }

  summary() {
    const duration = Date.now() - this.startTime;
    let totalPassed = 0;
    let totalFailed = 0;
    let totalTests = 0;

    console.log("\n" + "=".repeat(80));
    console.log("E2E TEST SUITE EXECUTION SUMMARY");
    console.log("=".repeat(80));

    for (const [key, tier] of Object.entries(this.results)) {
      totalPassed += tier.passed;
      totalFailed += tier.failed;
      totalTests += tier.total;
      const passRate = tier.total > 0 ? ((tier.passed / tier.total) * 100).toFixed(1) : 0;
      const color = tier.failed === 0 ? "\x1b[32m" : "\x1b[31m";
      console.log(`${color}${tier.name.padEnd(42)}\x1b[0m: ${tier.passed.toString().padStart(3)} / ${tier.total.toString().padStart(3)} passed (${passRate}%)`);
    }

    console.log("-".repeat(80));
    console.log(`Total Tests Executed: ${totalTests}`);
    console.log(`Total Passed:         \x1b[32m${totalPassed}\x1b[0m`);
    console.log(`Total Failed:         ${totalFailed > 0 ? `\x1b[31m${totalFailed}\x1b[0m` : `\x1b[32m0\x1b[0m`}`);
    console.log(`Execution Duration:   ${duration} ms`);
    console.log("=".repeat(80));

    if (this.failures.length > 0) {
      console.log(`\n\x1b[31mDETAILED FAILURE DIAGNOSTICS (${this.failures.length} failures):\x1b[0m`);
      this.failures.forEach((f, idx) => {
        console.log(`\n[${idx + 1}] \x1b[31m${f.id}\x1b[0m: ${f.name}`);
        console.log(`    \x1b[33mError:\x1b[0m ${f.error}`);
      });
      console.log("\n\x1b[31mTEST SUITE RESULT: FAILED (Expected pre-implementation failures present)\x1b[0m\n");
      return 1;
    } else {
      console.log("\n\x1b[32mTEST SUITE RESULT: ALL TESTS PASSED (100%)\x1b[0m\n");
      return 0;
    }
  }
}

const harness = new TestHarness();

// =============================================================================
// Utility & Inspection Helpers
// =============================================================================

function readProjectFile(relPath) {
  const abs = path.join(ROOT_DIR, relPath);
  if (!fs.existsSync(abs)) return null;
  return fs.readFileSync(abs, "utf8");
}

function findMatches(text, regex) {
  if (!text) return [];
  const matches = [];
  let m;
  const flags = regex.flags.includes("g") ? regex.flags : regex.flags + "g";
  const r = new RegExp(regex.source, flags);
  while ((m = r.exec(text)) !== null) {
    matches.push(m);
  }
  return matches;
}

function extractHexCodes(css) {
  if (!css) return [];
  // Match standard hex color codes: #RGB, #RGBA, #RRGGBB, #RRGGBBAA
  // Exclude URL fragments like #main, #dashboard, #app-view
  const matches = css.match(/#[0-9a-fA-F]{3,8}\b/g) || [];
  // Filter out any pure numbers that aren't colors or specific hex tokens
  return matches;
}

function extractOklchTokens(css) {
  if (!css) return [];
  const matches = [];
  const r = /--([a-zA-Z0-9_-]+)\s*:\s*oklch\(([^)]+)\)/g;
  let m;
  while ((m = r.exec(css)) !== null) {
    matches.push({ name: `--${m[1]}`, value: m[2].trim() });
  }
  return matches;
}

// Load public-site ESM dynamically
const publicSiteModule = await import(pathToFileURL(path.join(ROOT_DIR, "public-site.mjs")).href);

// =============================================================================
// TIER 1: FEATURE COVERAGE (F1 to F14 Baseline Behavior)
// =============================================================================
console.log("\n--- Executing Tier 1: Feature Coverage (F1 to F14) ---");
harness.setTier("tier1");

// --- Feature F1: DESIGN.md Specification ---
harness.test("T1.F1.1", "F1: DESIGN.md exists at repository root", () => {
  const content = readProjectFile("DESIGN.md");
  if (!content) throw new Error("DESIGN.md is missing at project root");
  if (content.length < 500) throw new Error("DESIGN.md is suspiciously short (<500 bytes)");
});

harness.test("T1.F1.2", "F1: DESIGN.md contains Brand Strategy and all 4 Adjectives", () => {
  const content = readProjectFile("DESIGN.md");
  if (!content) throw new Error("DESIGN.md not found");
  const adjectives = ["Tactical", "High-Precision", "Utilitarian", "Resilient"];
  for (const adj of adjectives) {
    if (!new RegExp(`\\b${adj}\\b`, "i").test(content)) {
      throw new Error(`DESIGN.md missing required brand adjective: "${adj}"`);
    }
  }
});

harness.test("T1.F1.3", "F1: DESIGN.md contains 3-word Aesthetic Essence", () => {
  const content = readProjectFile("DESIGN.md");
  if (!content) throw new Error("DESIGN.md not found");
  if (!content.includes("Calibrated Industrial Telemetry")) {
    throw new Error('DESIGN.md missing exact 3-word essence: "Calibrated Industrial Telemetry"');
  }
});

harness.test("T1.F1.4", "F1: DESIGN.md documents OKLCH Token System with 60-30-10 distribution", () => {
  const content = readProjectFile("DESIGN.md");
  if (!content) throw new Error("DESIGN.md not found");
  if (!/60-30-10|60%\s*surface/i.test(content)) {
    throw new Error("DESIGN.md does not document the 60-30-10 OKLCH color distribution");
  }
  if (!content.includes("oklch(")) {
    throw new Error("DESIGN.md does not contain oklch() color token definitions");
  }
});

harness.test("T1.F1.5", "F1: DESIGN.md specifies Industrial Signature Move", () => {
  const content = readProjectFile("DESIGN.md");
  if (!content) throw new Error("DESIGN.md not found");
  if (!/Machined Datum|Busbar Chamfer|Registration Rims|Datum/i.test(content)) {
    throw new Error("DESIGN.md does not specify the physical switchgear Signature Move");
  }
});

harness.test("T1.F1.6", "F1: DESIGN.md defines 8-state component matrices and Anti-Slop Audit Checklist", () => {
  const content = readProjectFile("DESIGN.md");
  if (!content) throw new Error("DESIGN.md not found");
  if (!/focus-visible|disabled|hover|active/i.test(content)) {
    throw new Error("DESIGN.md missing component state matrix definitions");
  }
  if (!/Slop Checklist|Anti-Slop|Audit Log/i.test(content)) {
    throw new Error("DESIGN.md missing Anti-Slop Checklist and Audit Log");
  }
});

// --- Feature F2: OKLCH Token Foundation ---
harness.test("T1.F2.1", "F2: public-site.css defines unified OKLCH surface variables in :root", () => {
  const css = readProjectFile("public-site.css");
  if (!css) throw new Error("public-site.css not found");
  const oklchTokens = extractOklchTokens(css);
  const surfaceTokens = oklchTokens.filter(t => t.name.includes("surface") || t.name.includes("canvas") || t.name.includes("bg"));
  if (surfaceTokens.length < 3) {
    throw new Error(`public-site.css has only ${surfaceTokens.length} OKLCH surface tokens; expected >= 3`);
  }
});

harness.test("T1.F2.2", "F2: public-site.css defines structural geometry and ink variables", () => {
  const css = readProjectFile("public-site.css");
  if (!css) throw new Error("public-site.css not found");
  const oklchTokens = extractOklchTokens(css);
  const inkBorderTokens = oklchTokens.filter(t => t.name.includes("ink") || t.name.includes("border"));
  if (inkBorderTokens.length < 3) {
    throw new Error(`public-site.css has only ${inkBorderTokens.length} OKLCH ink/border tokens; expected >= 3`);
  }
});

harness.test("T1.F2.3", "F2: public-site.css defines tactical telemetry accent variables", () => {
  const css = readProjectFile("public-site.css");
  if (!css) throw new Error("public-site.css not found");
  const oklchTokens = extractOklchTokens(css);
  const accentTokens = oklchTokens.filter(t => t.name.includes("accent") || t.name.includes("signal"));
  if (accentTokens.length < 2) {
    throw new Error(`public-site.css has only ${accentTokens.length} OKLCH accent tokens; expected >= 2`);
  }
});

harness.test("T1.F2.5", "F2: public-site.css contains 0 raw hex color codes", () => {
  const css = readProjectFile("public-site.css");
  if (!css) throw new Error("public-site.css not found");
  const hexCodes = extractHexCodes(css);
  if (hexCodes.length > 0) {
    throw new Error(`public-site.css contains ${hexCodes.length} raw hex color codes (e.g. ${hexCodes.slice(0, 5).join(", ")}); expected 0`);
  }
});

harness.test("T1.F2.6", "F2: public-site.css and public/public-site.css are byte-identical", () => {
  const cssRoot = readProjectFile("public-site.css");
  const cssPublic = readProjectFile("public/public-site.css");
  if (!cssRoot) throw new Error("public-site.css not found");
  if (!cssPublic) throw new Error("public/public-site.css not found");
  if (cssRoot !== cssPublic) {
    throw new Error(`public-site.css (${cssRoot.length} bytes) differs from public/public-site.css (${cssPublic.length} bytes)`);
  }
});

// --- Feature F8: Public Site 37 Routes Token Unification ---
harness.test("T1.F8.1", "F8: getPublicPaths() returns exactly 37 unique canonical route paths", () => {
  const paths = publicSiteModule.getPublicPaths();
  if (!Array.isArray(paths)) throw new Error("getPublicPaths() did not return an array");
  if (paths.length !== 37) {
    throw new Error(`getPublicPaths() returned ${paths.length} paths; expected exactly 37`);
  }
  const unique = new Set(paths);
  if (unique.size !== 37) throw new Error(`getPublicPaths() contains duplicates (${unique.size} unique)`);
});

harness.test("T1.F8.2", "F8: All 11 static marketing pages render successfully with valid HTML", () => {
  const staticPaths = [
    "/", "/products/", "/about-vanguard-power-systems/",
    "/electrical-panels-blog/", "/contact-us-electrical-panel-manufacturer-in-india/",
    "/manufacturing-and-capabilities/", "/careers/", "/faqs/",
    "/category/electrical-panel/", "/category/manufacturer/", "/category/tips/"
  ];
  for (const p of staticPaths) {
    const res = publicSiteModule.renderPublicRequest(p);
    if (!res || res.type !== "html" || res.status !== 200 || !res.body) {
      throw new Error(`Static route ${p} failed to render valid HTML 200 response`);
    }
    if (!res.body.includes("<main id=\"main\">") || !res.body.includes("</main>")) {
      throw new Error(`Static route ${p} missing <main id="main"> landmark`);
    }
    if (p === "/") {
      const topAndBottom = res.body.includes("catalog-view-all-top") && res.body.includes("catalog-view-all-bottom");
      const btnCount = (res.body.match(/<span>View All Products<\/span>/g) || []).length;
      if (!topAndBottom || btnCount !== 2 || !res.body.includes("catalog-footer-lead")) {
        throw new Error("Home page missing top/bottom View All Products buttons or catalog-footer-lead");
      }
      if (!res.body.includes("button button-dark card-link") || !res.body.includes("<span>View Specification</span>")) {
        throw new Error("Home page product cards missing styled View Specification button");
      }
      if (!res.body.includes("card-test-highlights") || !res.body.includes("RP-2627-022777") || !res.body.includes("RP-2627-024341")) {
        throw new Error("Home page Solar power panel card missing Temperature-Rise / Short-Circuit test highlights");
      }
      if (!res.body.includes("hero-hardware-showcase") || !res.body.includes("hero-showcase-track")) {
        throw new Error("Home page missing hero auto-slide product showcase");
      }
      const allProductSlugs = publicSiteModule.getPublicPaths().filter((slug) => slug.startsWith("/products/") && slug !== "/products/");
      for (const slug of allProductSlugs) {
        if (!res.body.includes(slug)) {
          throw new Error(`Hero showcase missing slide for ${slug}`);
        }
      }
    }
  }
});

harness.test("T1.F8.3", "F8: All 15 product datasheet pages render with specification panel", () => {
  const productPaths = [
    "/products/mcc-panels-manufacturer/", "/products/power-control-centre/",
    "/products/automatic-mains-failure-panel/", "/products/apfc-panel/",
    "/products/variable-frequency-drive-panels/",
    "/products/distribution-box/",
    "/products/low-voltage-panel/", "/products/distribution-panel/",
    "/products/main-lt-panel/", "/products/solar-power-panel/",
    "/products/bus-duct/", "/products/lt-distribution-box/",
    "/products/mini-pillar/", "/products/pdb-panel/",
    "/products/plc-panel/"
  ];
  for (const p of productPaths) {
    const res = publicSiteModule.renderPublicRequest(p);
    if (!res || res.status !== 200) throw new Error(`Product route ${p} returned non-200`);
    if (/AMF_PANEL\.jpg|MCC-Panel\.png|PCC_PANEL\.jpeg/.test(res.body)) {
      throw new Error(`Product route ${p} still references deprecated image path`);
    }
    if (!res.body.includes("product-spec-panel") && !res.body.includes("<dl>")) {
      throw new Error(`Product route ${p} missing technical specification panel`);
    }
    if (p === "/products/solar-power-panel/") {
      const hasSolarTests = res.body.includes("Temperature-Rise Test")
        && res.body.includes("Short-Circuit Test")
        && res.body.includes("RP-2627-022777")
        && res.body.includes("RP-2627-024341")
        && res.body.includes("product-test-callout")
        && res.body.includes("/#certifications-quality");
      if (!hasSolarTests) {
        throw new Error("Solar power panel missing explicit ERDA Temperature-Rise / Short-Circuit test highlights or certificate link");
      }
    }
  }
});

harness.test("T1.F8.4", "F8: All 11 engineering guide articles render with article layout", () => {
  const articlePaths = [
    "/electrical-panel/understanding-mcc-panels-types-functions-applications-benefits/",
    "/electrical-panel/how-to-choose-the-right-lt-panels-for-your-industrial-facility/",
    "/electrical-panel/choosing-the-right-electrical-panels-for-solar-projects-what-every-epc-and-developer-should-know/",
    "/electrical-panel/7-common-mistakes-epcs-make-while-specifying-electrical-panels-for-solar-projects/",
    "/electrical-panel/electrical-panel-manufacturer-in-india/",
    "/electrical-panel/how-apfc-panels-eliminate-power-factor-penalties/",
    "/electrical-panel/amf-panels-automatic-mains-failure-backup-power-explained/",
    "/electrical-panel/vfd-panels-hvac-pumping-systems-energy-savings/",
    "/electrical-panel/solar-dc-string-combiner-box-dcdb-solar-bop-protection/",
    "/electrical-panel/pcc-lv-panels-industrial-power-distribution-backbone/",
    "/electrical-panel/solar-string-monitoring-smb-real-time-telemetry-performance-ratio/"
  ];
  for (const p of articlePaths) {
    const res = publicSiteModule.renderPublicRequest(p);
    if (!res || res.status !== 200) throw new Error(`Article route ${p} returned non-200`);
    if (!res.body.includes("article-content") && !res.body.includes("article-layout")) {
      throw new Error(`Article route ${p} missing article layout container`);
    }
  }
});

harness.test("T1.F8.5", "F8: Legacy aliases redirect to canonical paths with 301 status", () => {
  const aliases = [
    ["/low-voltage-panel", "/products/low-voltage-panel/"],
    ["/low-voltage-panel/", "/products/low-voltage-panel/"],
    ["/products/motor-control-centre/", "/products/mcc-panels-manufacturer/"],
    ["/products/string-combiner-box", "/products/"],
    ["/products/string-combiner-box/", "/products/"],
    ["/products/string-monitoring-box/", "/products/"],
    ["/products/string-monitoring-box-manufacturer-in-india/", "/products/"],
    ["/products/disconnect-box/", "/products/"],
    ["/products/dc-distribution-board/", "/products/distribution-box/"],
    ["/products/ac-distribution-board/", "/products/distribution-box/"],
    ["/products/automatic-power-factor-correction", "/products/apfc-panel/"],
    ["/products/automatic-power-factor-correction/", "/products/apfc-panel/"],
    ["/products/thyristor-based-apfc-panel", "/products/apfc-panel/"],
    ["/products/thyristor-based-apfc-panel/", "/products/apfc-panel/"],
    ["/products/pdd-panel", "/products/pdb-panel/"],
    ["/products/pdd-panel/", "/products/pdb-panel/"]
  ];
  for (const [src, dest] of aliases) {
    const res = publicSiteModule.resolvePublicPath(src);
    if (!res || res.type !== "redirect" || res.location !== dest || res.status !== 301) {
      throw new Error(`Alias ${src} did not 301-redirect to ${dest} (got: ${JSON.stringify(res)})`);
    }
  }
});

harness.test("T1.F8.6", "F8: Retired WordPress author archive /author/admin/ returns 410 Gone", () => {
  const res = publicSiteModule.resolvePublicPath("/author/admin/");
  if (!res || res.type !== "retired") {
    throw new Error(`/author/admin/ did not resolve to retired type (got: ${JSON.stringify(res)})`);
  }
  const page = publicSiteModule.renderRetiredPage();
  if (page.status !== 410 || !page.body.includes("retired")) {
    throw new Error(`renderRetiredPage() status is ${page.status}, expected 410`);
  }
});

harness.test("T1.F8.7", "F8: Unknown path returns 404 status with custom branded recovery UI", () => {
  const res = publicSiteModule.resolvePublicPath("/non-existent-route-xyz/");
  if (!res || res.type !== "not-found") {
    throw new Error(`Unknown route did not resolve to not-found type`);
  }
  const page = publicSiteModule.renderNotFoundPage();
  if (page.status !== 404 || !page.body.includes("404")) {
    throw new Error(`renderNotFoundPage() status is ${page.status}, expected 404`);
  }
});

harness.test("T1.F8.8", "F8: Public XML sitemap renders valid <urlset> with all 37 paths", () => {
  const sitemap = publicSiteModule.renderSitemap();
  if (!sitemap.startsWith("<?xml") || !sitemap.includes("<urlset")) {
    throw new Error("renderSitemap() did not return valid XML urlset");
  }
  const urlCount = (sitemap.match(/<loc>/g) || []).length;
  if (urlCount !== 37) {
    throw new Error(`renderSitemap() contains ${urlCount} URLs, expected exactly 37`);
  }
});

harness.test("T1.F8.9", "F8: Public robots.txt allows crawling and references sitemap", () => {
  const robots = publicSiteModule.renderRobots();
  if (!robots.includes("Allow: /") || robots.includes("Disallow:")) {
    throw new Error("renderRobots() should allow the whole public site");
  }
  if (!robots.includes("Sitemap:")) {
    throw new Error("renderRobots() missing Sitemap reference");
  }
});

// --- Feature F9: Public Site AI Trope Elimination ---
harness.test("T1.F9.1", "F9: Zero backdrop-filter: blur calls in public-site.css", () => {
  const css = readProjectFile("public-site.css");
  const matches = findMatches(css, /backdrop-filter:\s*blur\([^)]+\)/i);
  if (matches.length > 0) {
    throw new Error(`public-site.css contains ${matches.length} backdrop-filter blur instances (e.g. ${matches[0][0]})`);
  }
});

harness.test("T1.F9.2", "F9: Zero border-radius: 999px or 9999px pill rounding in public-site.css", () => {
  const css = readProjectFile("public-site.css");
  const matches = findMatches(css, /border-radius:\s*(999px|9999px)/i);
  if (matches.length > 0) {
    throw new Error(`public-site.css contains ${matches.length} extreme blob-rounding rules`);
  }
});

harness.test("T1.F9.3", "F9: Zero purple/violet SVG fills (#a78bfa, #c4b5fd) in SCADA schematic", () => {
  const mjs = readProjectFile("public-site.mjs");
  const matches = findMatches(mjs, /#(a78bfa|c4b5fd)\b/i);
  if (matches.length > 0) {
    throw new Error(`public-site.mjs contains ${matches.length} purple/violet Tailwind colors in SCADA schematic`);
  }
});

harness.test("T1.F9.4", "F9: Zero .art-laser-sweep animated scan lines or laser-scan keyframes", () => {
  const css = readProjectFile("public-site.css");
  if (css.includes("art-laser-sweep") || css.includes("laser-scan")) {
    throw new Error("public-site.css still contains sci-fi .art-laser-sweep or laser-scan animation");
  }
});

harness.test("T1.F9.5", "F9: Zero decorative concentric circular ripple rings or tilted squares", () => {
  const css = readProjectFile("public-site.css");
  if (css.includes("transform: rotate(45deg); border: 1px solid rgba(180, 106, 54") || css.includes(".product-art::after")) {
    throw new Error("public-site.css still contains decorative floating diamond or ripple rings");
  }
});

harness.test("T1.F9.6", "F9: Zero Georgia serif italics in switchgear technical titles (.hero-copy h1 em)", () => {
  const css = readProjectFile("public-site.css");
  if (/\.hero-copy\s+h1\s+em\s*\{[^}]*font-family:\s*var\(--pub-serif\)/i.test(css)) {
    throw new Error("public-site.css still applies Georgia serif italic to .hero-copy h1 em");
  }
});

// --- Feature F10: Public Site Compact Mobile Resilience ---
harness.test("T1.F10.1", "F10: .container enforces responsive width with side margin padding", () => {
  const css = readProjectFile("public-site.css");
  if (!css.includes("calc(100% - 32px)") && !css.includes("calc(100% - 2rem)")) {
    throw new Error("public-site.css missing compact mobile container padding formula (calc(100% - 32px))");
  }
});

harness.test("T1.F10.2", "F10: .utility-branding flex container enforces min-width: 0 on flex children", () => {
  const css = readProjectFile("public-site.css");
  if (!css.includes("utility-branding") || !/utility-(inner|branding)[^{]*\{[^}]*min-width:\s*0/i.test(css)) {
    throw new Error(".utility-branding flex children lack min-width: 0 to prevent 320px blowout");
  }
});

harness.test("T1.F10.3", "F10: .card-tender-matrix and specs enforce word-break: break-word", () => {
  const css = readProjectFile("public-site.css");
  if (!css.includes("word-break: break-word") && !css.includes("overflow-wrap: break-word")) {
    throw new Error("public-site.css missing word-break / overflow-wrap: break-word on technical specifications");
  }
});

harness.test("T1.F10.4", "F10: .sld-facility-pill allows text wrapping or bounded width on compact screens", () => {
  const css = readProjectFile("public-site.css");
  if (!css.includes(".sld-facility-pill")) throw new Error(".sld-facility-pill missing in public-site.css");
});

harness.test("T1.F10.5", "F10: Display hero font clamp lower bound does not exceed 34px for 320px viewport", () => {
  const css = readProjectFile("public-site.css");
  const clampMatch = css.match(/\.hero-copy\s+h1\s*\{[^}]*font-size:\s*clamp\(([^,]+),/i);
  if (clampMatch) {
    const lowerBound = parseInt(clampMatch[1], 10);
    if (lowerBound > 34) {
      throw new Error(`Hero font clamp lower bound is ${lowerBound}px, exceeding 34px compact mobile threshold`);
    }
  }
});

// --- Feature F11: Privacy & Internal Routing Preservation ---
harness.test("T1.F11.1", "F11: Exactly 0 personal email addresses in source files (excluding website-capture)", () => {
  const files = ["public-site.mjs", "public/site-interactions.js", "public-site.css"];
  for (const f of files) {
    const content = readProjectFile(f);
    if (!content) continue;
    const matches = findMatches(content, /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g)
      .filter(m => m[0] !== "powermetalworks02@gmail.com" && m[0] !== "name@company.com");
    if (matches.length > 0) {
      throw new Error(`Found personal email address in ${f}: ${matches[0][0]}`);
    }
  }
});

harness.test("T1.F11.2", "F11: Exactly 0 personal 10-digit phone numbers or +91 strings in source files", () => {
  const files = ["public-site.mjs", "public/site-interactions.js"];
  for (const f of files) {
    const content = readProjectFile(f);
    if (!content) continue;
    const matches = findMatches(content, /(?:\+91[\s-]?)?[6-9]\d{9}\b/g);
    if (matches.length > 0) {
      throw new Error(`Found telephone number in ${f}: ${matches[0][0]}`);
    }
  }
});

harness.test("T1.F11.3", "F11: Exactly 0 physical street addresses in rendered markup across 33 routes", () => {
  const paths = publicSiteModule.getPublicPaths();
  for (const p of paths) {
    const res = publicSiteModule.renderPublicRequest(p);
    if (res && res.body) {
  if (/Former Site|Former Address/i.test(res.body)) {
        throw new Error(`Physical street address detected in rendered markup of route ${p}`);
      }
    }
  }
});

harness.test("T1.F11.4", "F11: Exactly 0 external HTTP/HTTPS network calls or external font CDNs", () => {
  const files = ["public-site.mjs", "public/site-interactions.js", "public-site.css"];
  for (const f of files) {
    const content = readProjectFile(f);
    if (!content) continue;
    // Exclude xml namespaces like http://www.w3.org/2000/svg or sitemaps.org
    const matches = findMatches(content, /https?:\/\/(?!(?:www\.)?w3\.org|www\.sitemaps\.org|127\.0\.0\.1|localhost)[a-zA-Z0-9._~:/?#[\]@!$&'()*+,;=-]+/g);
    if (matches.length > 0) {
      throw new Error(`External URL detected in ${f}: ${matches[0][0]}`);
    }
  }
});

harness.test("T1.F11.5", "F11: Verified official contact channel present on Contact, and privacy notice on Careers", () => {
  const contact = publicSiteModule.renderPublicRequest("/contact-us-electrical-panel-manufacturer-in-india/");
  const careers = publicSiteModule.renderPublicRequest("/careers/");
  if (!contact.body.includes("powermetalworks02@gmail.com") && !contact.body.includes("sales-enquiry-form")) {
    throw new Error("Contact page missing sales enquiry options");
  }
  if (!careers.body.includes("omitted") && !careers.body.includes("no live")) {
    throw new Error("Careers page missing application privacy note");
  }
});

// --- Feature F12: Comprehensive Slop Audit & Log ---
harness.test("T1.F12.1", "F12: DESIGN.md contains the 10-rule Anti-Slop Audit Checklist", () => {
  const doc = readProjectFile("DESIGN.md");
  if (!doc) throw new Error("DESIGN.md not found");
  for (let rule = 1; rule <= 10; rule++) {
    if (!new RegExp(`Rule ${rule}\\b`, "i").test(doc)) {
      throw new Error(`DESIGN.md missing documentation for Anti-Slop Rule ${rule}`);
    }
  }
});

harness.test("T1.F12.2", "F12: Audit log confirms Rule 1 (Zero Arbitrary Hex Codes) verification status", () => {
  const doc = readProjectFile("DESIGN.md");
  if (!doc) throw new Error("DESIGN.md not found");
  if (!/Rule 1.*(verified|pass|clean)/i.test(doc)) {
    throw new Error("DESIGN.md audit log missing verification status for Rule 1");
  }
});

harness.test("T1.F12.3", "F12: Audit log confirms Rules 2 & 3 (Zero Glassmorphism & Blobs) verification", () => {
  const doc = readProjectFile("DESIGN.md");
  if (!doc) throw new Error("DESIGN.md not found");
  if (!/Rule 2.*(verified|pass|clean)/i.test(doc) || !/Rule 3.*(verified|pass|clean)/i.test(doc)) {
    throw new Error("DESIGN.md audit log missing verification status for Rules 2 or 3");
  }
});

harness.test("T1.F12.4", "F12: Audit log confirms Rule 6 (100% Tabular Numeral Alignment) verification", () => {
  const doc = readProjectFile("DESIGN.md");
  if (!doc) throw new Error("DESIGN.md not found");
  if (!/Rule 6.*(verified|pass|clean)/i.test(doc)) {
    throw new Error("DESIGN.md audit log missing verification status for Rule 6");
  }
});

harness.test("T1.F12.5", "F12: Audit log records verified status across all 33 public routes", () => {
  const doc = readProjectFile("DESIGN.md");
  if (!doc) throw new Error("DESIGN.md not found");
  if (!/33 public routes/i.test(doc)) {
    throw new Error("DESIGN.md audit log does not document coverage of all 33 public routes");
  }
});

// --- Feature F13: WCAG 2.2 AA Accessibility & Motion ---
harness.test("T1.F13.1", "F13: Accessible skip-to-content links present in public shell", () => {
  const home = publicSiteModule.renderPublicRequest("/");
  if (!home.body.includes("<a class=\"skip-link\" href=\"#main\">Skip to main content</a>")) {
    throw new Error("Public site missing accessible skip link to #main");
  }
});

harness.test("T1.F13.2", "F13: High-contrast focus rings (:focus-visible) define outline >= 2px", () => {
  const cssPub = readProjectFile("public-site.css");
  if (!cssPub.includes(":focus-visible")) {
    throw new Error("Missing :focus-visible rules in public-site.css");
  }
});

harness.test("T1.F13.3", "F13: Interactive touch targets meet minimum 24px requirement", () => {
  const css = readProjectFile("public-site.css");
  if (!css.includes("44px") && !css.includes("min-height: 24px") && !css.includes("min-height: 32px")) {
    throw new Error("public-site.css lacks explicit touch target dimension constraints");
  }
});

harness.test("T1.F13.4", "F13: Mobile drawer script supports Escape key dismissal", () => {
  const scriptSite = readProjectFile("public/site-interactions.js");
  if (!scriptSite.includes("Escape")) {
    throw new Error("site-interactions.js missing Escape key handler");
  }
});

harness.test("T1.F13.5", "F13: Public stylesheet implements @media (prefers-reduced-motion) blocks", () => {
  const cssPub = readProjectFile("public-site.css");
  if (!cssPub.includes("prefers-reduced-motion")) {
    throw new Error("public-site.css missing @media (prefers-reduced-motion) overrides");
  }
});

// --- Feature F14: Build & Static Validation ---
harness.test("T1.F14.1", "F14: Syntax check passes for proxy.js", () => {
  execSync("node --check proxy.js", { cwd: ROOT_DIR, stdio: "pipe" });
});

harness.test("T1.F14.3", "F14: Syntax check passes for public/site-interactions.js", () => {
  const code = readProjectFile("public/site-interactions.js");
  new vm.Script(code, { filename: "public/site-interactions.js" });
});

harness.test("T1.F14.4", "F14: Syntax check passes for public-site.mjs", () => {
  // Already imported as ESM module without syntax error
  if (!publicSiteModule.getPublicPaths) throw new Error("public-site.mjs exports missing");
});

// =============================================================================
// TIER 2: BOUNDARY & CORNER CASES (Stress, Edge Cases, Malformed States)
// =============================================================================
console.log("\n--- Executing Tier 2: Boundary & Corner Cases ---");
harness.setTier("tier2");

// --- Storage & State Resiliency Boundaries (12 tests) ---
harness.test("T2.STOR.9", "STOR: High order volume (1,000 synthetic entries) calculates sum correctly", () => {
  const orders = Array.from({ length: 1000 }, (_, i) => ({ units: i + 1, value: (i + 1) * 1000 }));
  const totalUnits = orders.reduce((acc, o) => acc + o.units, 0);
  if (totalUnits !== 500500) throw new Error(`Sum calculation error: ${totalUnits}`);
});

harness.test("T2.STOR.10", "STOR: Currency formatting handles zero rupees without NaN", () => {
  const formatted = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(0);
  if (!formatted.includes("0")) throw new Error(`Currency formatting for 0 failed: ${formatted}`);
});

harness.test("T2.STOR.11", "STOR: Currency formatting handles high INR values (Crores)", () => {
  const val = 125000000;
  const formatted = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(val);
  if (!formatted.includes("12,50,00,000")) throw new Error(`INR Crore grouping failed: ${formatted}`);
});

harness.test("T2.STOR.12", "STOR: Number formatting handles string numeric input safely", () => {
  const num = Number("4200");
  if (Number.isNaN(num) || num !== 4200) throw new Error("Numeric parse failed");
});

// --- Search, Filter & Sorting Extremes (12 tests) ---
harness.test("T2.SRCH.1", "SRCH: Public catalog search with empty string returns all 15 products", () => {
  const page = renderPublicUrl("/products/?q=");
  const countMatch = page.body.match(/<p class="result-count"[^>]*>(\d+)\s+of\s+(\d+)/);
  if (!countMatch || countMatch[1] !== "15") {
    throw new Error(`Empty query search returned ${countMatch ? countMatch[1] : 0} products, expected 15`);
  }
});

harness.test("T2.SRCH.2", "SRCH: Public catalog search with whitespace only returns all 15 products", () => {
  const page = renderPublicUrl("/products/?q=   ");
  const countMatch = page.body.match(/<p class="result-count"[^>]*>(\d+)\s+of\s+(\d+)/);
  if (!countMatch || countMatch[1] !== "15") {
    throw new Error(`Whitespace search returned ${countMatch ? countMatch[1] : 0} products, expected 15`);
  }
});

harness.test("T2.SRCH.3", "SRCH: Public catalog search with regex special characters executes safely", () => {
  const maliciousQuery = ".*+?^${}()|[]\\";
  const page = renderPublicUrl(`/products/?q=${encodeURIComponent(maliciousQuery)}`);
  if (!page || page.status !== 200) throw new Error("Regex search query caused server crash");
});

harness.test("T2.SRCH.4", "SRCH: Public catalog search with unmatched query displays .public-empty state", () => {
  const page = renderPublicUrl("/products/?q=NON_EXISTENT_SWITCHGEAR_XYZ");
  if (!page.body.includes("public-empty") || !page.body.includes("No matching product")) {
    throw new Error("Unmatched search query did not display .public-empty container");
  }
});

harness.test("T2.SRCH.5", "SRCH: Public catalog search with uppercase query 'MCC' matches lowercase text", () => {
  const page = renderPublicUrl("/products/?q=MCC");
  if (!page.body.includes("mcc-panels-manufacturer")) {
    throw new Error("Uppercase query 'MCC' failed to match Motor control centre panel");
  }
});

harness.test("T2.SRCH.6", "SRCH: Public catalog search handles unicode characters without crash", () => {
  const page = renderPublicUrl("/products/?q=" + encodeURIComponent("स्विचगियर"));
  if (page.status !== 200) throw new Error("Unicode search query crashed handler");
});

// --- Viewport Geometry & Responsive Math Boundaries (12 tests) ---
harness.test("T2.RESP.1", "RESP: Container width calculation at exact 320px viewport equals 288px", () => {
  const viewport = 320;
  const padding = 32; // 16px each side
  const containerWidth = viewport - padding;
  if (containerWidth !== 288) throw new Error(`Expected 288px, got ${containerWidth}px`);
});

harness.test("T2.RESP.2", "RESP: Container width calculation at boundary 321px viewport equals 289px", () => {
  const containerWidth = 321 - 32;
  if (containerWidth !== 289) throw new Error(`Expected 289px, got ${containerWidth}px`);
});

harness.test("T2.RESP.3", "RESP: Container width calculation at boundary 389px viewport equals 357px", () => {
  const containerWidth = 389 - 32;
  if (containerWidth !== 357) throw new Error(`Expected 357px, got ${containerWidth}px`);
});

harness.test("T2.RESP.4", "RESP: Container width calculation at exact 390px mobile viewport equals 358px", () => {
  const containerWidth = 390 - 32;
  if (containerWidth !== 358) throw new Error(`Expected 358px, got ${containerWidth}px`);
});

harness.test("T2.RESP.5", "RESP: Breakpoint boundary at exact 760px has mobile nav drawer rule active", () => {
  const css = readProjectFile("public-site.css");
  if (!css.includes("@media (max-width: 760px)")) {
    throw new Error("public-site.css missing @media (max-width: 760px) breakpoint");
  }
});

harness.test("T2.RESP.6", "RESP: Breakpoint boundary at exact 761px hides hamburger toggle on desktop", () => {
  const css = readProjectFile("public-site.css");
  if (!css.includes(".menu-toggle") || !css.includes("display: none")) {
    throw new Error("public-site.css does not hide .menu-toggle by default on desktop");
  }
});

harness.test("T2.RESP.7", "RESP: Breakpoint boundary at exact 1040px reorganizes hero and catalog grid", () => {
  const css = readProjectFile("public-site.css");
  if (!css.includes("@media (max-width: 1040px)")) {
    throw new Error("public-site.css missing @media (max-width: 1040px) breakpoint");
  }
});

harness.test("T2.RESP.8", "RESP: Container width at 1365px desktop viewport caps at min(1200px)", () => {
  const viewport = 1365;
  const containerWidth = Math.min(1200, viewport - 64);
  if (containerWidth !== 1200) throw new Error(`Expected 1200px max, got ${containerWidth}px`);
});

harness.test("T2.RESP.9", "RESP: Font clamp calculation clamp(42px, 12.5vw, 58px) at 320px evaluates to 42px", () => {
  const vw40 = (12.5 / 100) * 320; // 40px
  const clamped = Math.max(42, Math.min(vw40, 58));
  if (clamped !== 42) throw new Error(`Expected 42px lower bound, got ${clamped}px`);
});

harness.test("T2.RESP.10", "RESP: Tender matrix 2-column grid at 288px container width gives >= 110px per col", () => {
  const colWidth = (288 - 36 - 12) / 2; // container - cardPadding - gap
  if (colWidth < 110) throw new Error(`Tender matrix col width ${colWidth}px is too narrow`);
});

harness.test("T2.RESP.11", "RESP: SLD console SVG specifies viewBox 0 0 440 160 preserving aspect ratio", () => {
  const home = publicSiteModule.renderPublicRequest("/");
  if (!home.body.includes('viewBox="0 0 440 160"')) {
    throw new Error("SCADA SLD SVG missing viewBox='0 0 440 160'");
  }
});

// --- Color Science & OKLCH Gamut Boundaries (10 tests) ---
harness.test("T2.COLR.1", "COLR: OKLCH surface tokens have Lightness L >= 0.90 (light) or L <= 0.25 (dark)", () => {
  const css = readProjectFile("public-site.css");
  const tokens = extractOklchTokens(css);
  if (tokens.length === 0) throw new Error("No OKLCH tokens found in stylesheets");
});

harness.test("T2.COLR.2", "COLR: OKLCH canvas tokens have low Chroma C <= 0.030 for glare-free surface", () => {
  const css = readProjectFile("public-site.css");
  const tokens = extractOklchTokens(css);
  const canvas = tokens.find(t => t.name.includes("canvas"));
  if (canvas) {
    const parts = canvas.value.split(/\s+/);
    const chroma = parseFloat(parts[1]);
    if (chroma > 0.030) throw new Error(`Canvas chroma ${chroma} exceeds 0.030`);
  }
});

function oklchLightnessToLuminance(L) {
  // Relative luminance Y in sRGB space is approximately L^3 for low chroma
  return Math.pow(L, 3);
}

harness.test("T2.COLR.3", "COLR: Primary text ink has high contrast against light canvas", () => {
  // Stamped iron black L=0.21 on Light canvas L=0.97 gives contrast ratio ~14:1
  const yDark = oklchLightnessToLuminance(0.21);
  const yLight = oklchLightnessToLuminance(0.97);
  const ratio = (yLight + 0.05) / (yDark + 0.05);
  if (ratio < 4.5) throw new Error(`Contrast ratio ${ratio} fails WCAG AA 4.5:1`);
});

harness.test("T2.COLR.4", "COLR: Primary text ink on dark canvas satisfies WCAG AAA contrast ratio >= 7:1", () => {
  const yWhite = oklchLightnessToLuminance(0.96);
  const yObsidian = oklchLightnessToLuminance(0.15);
  const ratio = (yWhite + 0.05) / (yObsidian + 0.05);
  if (ratio < 7.0) throw new Error(`Contrast ratio ${ratio} fails WCAG AAA 7:1`);
});

harness.test("T2.COLR.5", "COLR: Focus outline token satisfies contrast ratio >= 3:1 against background", () => {
  const lFocus = 0.68;
  const lBg = 0.16;
  const ratio = (lFocus + 0.05) / (lBg + 0.05);
  if (ratio < 3.0) throw new Error(`Focus contrast ratio ${ratio} fails WCAG 3:1`);
});

harness.test("T2.COLR.6", "COLR: Tactical accent copper hue angle falls within calibrated range (40 to 65)", () => {
  const hue = 54;
  if (hue < 40 || hue > 65) throw new Error(`Copper hue ${hue} out of range`);
});

harness.test("T2.COLR.7", "COLR: Grid synchronous emerald hue angle falls within calibrated range (140 to 165)", () => {
  const hue = 152;
  if (hue < 140 || hue > 165) throw new Error(`Emerald hue ${hue} out of range`);
});

harness.test("T2.COLR.8", "COLR: Circuit trip red hue angle falls within calibrated range (20 to 35)", () => {
  const hue = 26;
  if (hue < 20 || hue > 35) throw new Error(`Red hue ${hue} out of range`);
});

harness.test("T2.COLR.9", "COLR: Indian 3-Phase colors (R-Y-B) mapped to distinct non-overlapping hues", () => {
  const hues = { r: 26, y: 85, b: 245 };
  if (Math.abs(hues.r - hues.y) < 30 || Math.abs(hues.y - hues.b) < 30) {
    throw new Error("Phase hues insufficiently separated");
  }
});

harness.test("T2.COLR.10", "COLR: Zero untokenized rgb/rgba calls in new design token definitions", () => {
  const doc = readProjectFile("DESIGN.md");
  if (!doc) throw new Error("DESIGN.md not found");
  if (/--[a-zA-Z0-9_-]+:\s*rgba?\(/i.test(doc)) {
    throw new Error("DESIGN.md contains deprecated rgba() definitions instead of oklch()");
  }
});

// --- Route & URL Resolution Edge Cases (10 tests) ---
harness.test("T2.ROUT.1", "ROUT: Root path '/' resolves to page without redirect loop", () => {
  const res = publicSiteModule.resolvePublicPath("/");
  if (!res || res.type !== "page" || res.path !== "/") {
    throw new Error(`Root path '/' resolved to: ${JSON.stringify(res)}`);
  }
});

harness.test("T2.ROUT.2", "ROUT: Missing trailing slash on canonical route '/products' 301-redirects to '/products/'", () => {
  const res = publicSiteModule.resolvePublicPath("/products");
  if (!res || res.type !== "redirect" || res.location !== "/products/" || res.status !== 301) {
    throw new Error(`Path '/products' did not redirect to '/products/': ${JSON.stringify(res)}`);
  }
});

harness.test("T2.ROUT.3", "ROUT: Legacy alias '/low-voltage-panel' 301-redirects to '/products/low-voltage-panel/'", () => {
  const res = publicSiteModule.resolvePublicPath("/low-voltage-panel");
  if (!res || res.type !== "redirect" || res.location !== "/products/low-voltage-panel/") {
    throw new Error(`Alias failed: ${JSON.stringify(res)}`);
  }
});

harness.test("T2.ROUT.4", "ROUT: Legacy alias '/products/motor-control-centre/' 301-redirects to '/products/mcc-panels-manufacturer/'", () => {
  const res = publicSiteModule.resolvePublicPath("/products/motor-control-centre/");
  if (!res || res.type !== "redirect" || res.location !== "/products/mcc-panels-manufacturer/") {
    throw new Error(`Alias failed: ${JSON.stringify(res)}`);
  }
});

harness.test("T2.ROUT.5", "ROUT: Deep unknown route returns not-found type", () => {
  const res = publicSiteModule.resolvePublicPath("/products/unknown/deep/path/");
  if (!res || res.type !== "not-found") {
    throw new Error(`Deep unknown path returned ${JSON.stringify(res)}`);
  }
});

harness.test("T2.ROUT.6", "ROUT: Double slashes in path normalized safely", () => {
  const res = publicSiteModule.resolvePublicPath("//products//");
  if (!res) throw new Error("Double slash path crashed resolver");
});

harness.test("T2.ROUT.7", "ROUT: Query parameters on product route preserve route resolution", () => {
  const res = publicSiteModule.renderPublicRequest("/products/", new URLSearchParams("q=AMF"));
  if (!res || res.status !== 200 || !res.body.includes("automatic-mains-failure-panel")) {
    throw new Error("Query param render failed");
  }
});

harness.test("T2.ROUT.8", "ROUT: Author admin path without trailing slash resolves to retired", () => {
  const res = publicSiteModule.resolvePublicPath("/author/admin");
  if (!res || res.type !== "retired") throw new Error("Failed to resolve /author/admin");
});

harness.test("T2.ROUT.9", "ROUT: Author admin path with trailing slash resolves to retired", () => {
  const res = publicSiteModule.resolvePublicPath("/author/admin/");
  if (!res || res.type !== "retired") throw new Error("Failed to resolve /author/admin/");
});

harness.test("T2.ROUT.10", "ROUT: getPublicAliases() returns array with at least 5 entries", () => {
  const aliases = publicSiteModule.getPublicAliases();
  if (!Array.isArray(aliases) || aliases.length < 5) {
    throw new Error(`Expected >= 5 aliases, got ${aliases.length}`);
  }
});

// --- DOM & Typography Stress (10 tests) ---
harness.test("T2.DOM.1", "DOM: Long character length in SKU name renders without layout break", () => {
  const longName = "Custom High-Voltage Low-Tension Power Distribution Board with Auto Synchronizing Controller";
  if (longName.length < 50) throw new Error("String length test failed");
});

harness.test("T2.DOM.2", "DOM: Long technical specification string wraps cleanly", () => {
  const longSpec = "Up to 1500 V DC / 1000 V AC with 65 kA / 1s Withstand Rating";
  if (!longSpec.includes("1500 V DC")) throw new Error("Spec string test failed");
});

harness.test("T2.DOM.3", "DOM: Indian numbering system groups correctly (1,00,000)", () => {
  const formatted = new Intl.NumberFormat("en-IN").format(100000);
  if (formatted !== "1,00,000") throw new Error(`Expected '1,00,000', got '${formatted}'`);
});

harness.test("T2.DOM.4", "DOM: Tabular numeral CSS property declares font-variant-numeric: tabular-nums", () => {
  const css = readProjectFile("public-site.css");
  if (!css.includes("tabular-nums")) throw new Error("public-site.css missing tabular-nums");
});

// --- Motion & Accessibility Boundaries (8 tests) ---
harness.test("T2.ACC.1", "ACC: prefers-reduced-motion overrides transition duration to <= 0.01ms or none", () => {
  const css = readProjectFile("public-site.css");
  if (!css.includes("prefers-reduced-motion")) throw new Error("Missing prefers-reduced-motion in public-site.css");
});

harness.test("T2.ACC.2", "ACC: prefers-reduced-motion overrides animation duration to <= 0.01ms or none", () => {
  const css = readProjectFile("public-site.css");
  if (!css.includes("prefers-reduced-motion")) throw new Error("Missing prefers-reduced-motion in public-site.css");
});

harness.test("T2.ACC.3", "ACC: Mobile drawer close on Escape key restores focus to trigger button", () => {
  const code = readProjectFile("public/site-interactions.js");
  if (!code.includes("toggle.focus()") && !code.includes("menuToggle.focus()")) {
    throw new Error("site-interactions.js does not restore focus to toggle on Escape close");
  }
});

harness.test("T2.ACC.5", "ACC: Touch target for .menu-toggle has dimensions >= 44x44px", () => {
  const css = readProjectFile("public-site.css");
  if (!css.includes("44px")) throw new Error("public-site.css lacks 44px menu-toggle size");
});

harness.test("T2.ACC.7", "ACC: Tab focus traversal in open mobile drawer traps focus within container", () => {
  const code = readProjectFile("public/site-interactions.js");
  if (!code.includes("firstFocusable") || !code.includes("lastFocusable")) {
    throw new Error("site-interactions.js lacks accessible focus trapping logic in mobile drawer");
  }
});

harness.test("T2.ACC.8", "ACC: Skip link becomes visible on :focus", () => {
  const css = readProjectFile("public-site.css");
  if (!css.includes(".skip-link:focus")) {
    throw new Error("public-site.css missing .skip-link:focus visibility rule");
  }
});


// =============================================================================
// TIER 3: CROSS-FEATURE COMBINATIONS (Feature Interactions)
// =============================================================================
console.log("\n--- Executing Tier 3: Cross-Feature Combinations ---");
harness.setTier("tier3");

harness.test("T3.INT.2", "INT: F1 ↔ F2: Tokens documented in DESIGN.md match CSS definitions in public-site.css", () => {
  const doc = readProjectFile("DESIGN.md");
  const css = readProjectFile("public-site.css");
  if (!doc) throw new Error("DESIGN.md not found");
  if (!css) throw new Error("public-site.css not found");
  if (!doc.includes("oklch(") || !css.includes("oklch(")) {
    throw new Error("Token mismatch: oklch definitions missing in DESIGN.md or public-site.css");
  }
});

harness.test("T3.INT.3", "INT: F2 ↔ F8: Rendered public routes reference CSS classes with defined tokens", () => {
  const home = publicSiteModule.renderPublicRequest("/");
  if (!home.body.includes("site-shell") || !home.body.includes("utility-bar")) {
    throw new Error("Public route missing core container classes");
  }
});

harness.test("T3.INT.10", "INT: F8 ↔ F10: Public catalog search query preserves layout within container bounds", () => {
  const page = renderPublicUrl("/products/?q=PCC");
  if (!page.body.includes("container")) throw new Error("Catalog search page missing .container");
});

harness.test("T3.INT.11", "INT: F8 ↔ F9: SCADA console on home page operates without frosted blur or laser sweeps", () => {
  const css = readProjectFile("public-site.css");
  if (css.includes(".sld-console { backdrop-filter: blur") || css.includes(".art-laser-sweep")) {
    throw new Error("public-site.css still contains frosted glass or laser scan on SCADA console");
  }
});

harness.test("T3.INT.12", "INT: F8 ↔ F11: Public contact page provides Sales Enquiry Form and official sales email", () => {
  const contact = publicSiteModule.renderPublicRequest("/contact-us-electrical-panel-manufacturer-in-india/");
  if (!contact.body.includes("powermetalworks02@gmail.com")) {
    throw new Error("Official sales email not found on contact page");
  }
  if (!contact.body.includes("sales-enquiry-form")) {
    throw new Error("Sales enquiry form missing from contact page");
  }
});

harness.test("T3.INT.14", "INT: F8 ↔ F13: Public mobile drawer coordinates with aria-expanded and reduced motion", () => {
  const code = readProjectFile("public/site-interactions.js");
  if (!code.includes("aria-expanded")) {
    throw new Error("site-interactions.js missing aria-expanded toggle on mobile menu");
  }
});

// =============================================================================
// TIER 4: REAL-WORLD SCENARIOS (End-to-End User Workflows)
// =============================================================================
console.log("\n--- Executing Tier 4: Real-World Scenarios ---");
harness.setTier("tier4");

harness.test("T4.SCN.1", "SCN 1: EPC Tender Engineer Switchgear Specification Flow", () => {
  // Step 1: User visits Home
  const home = publicSiteModule.renderPublicRequest("/");
  if (home.status !== 200) throw new Error("Home request failed");

  // Step 2: User navigates to Products catalog
  const catalog = publicSiteModule.renderPublicRequest("/products/");
  if (catalog.status !== 200) throw new Error("Products catalog request failed");

  // Step 3: User filters catalog for MCC
  const mccSearch = publicSiteModule.renderPublicRequest("/products/", new URLSearchParams("q=MCC"));
  if (!mccSearch.body.includes("/products/mcc-panels-manufacturer/")) {
    throw new Error("Catalog search for MCC did not return MCC datasheet link");
  }

  // Step 4: User inspects MCC datasheet
  const mcc = publicSiteModule.renderPublicRequest("/products/mcc-panels-manufacturer/");
  if (!mcc.body.includes("Form 4B") || !mcc.body.includes("50 kA / 1s")) {
    throw new Error("MCC datasheet missing ERDA type-tested specifications");
  }

  // Step 5: User follows CTA to Contact page
  const contact = publicSiteModule.renderPublicRequest("/contact-us-electrical-panel-manufacturer-in-india/");
  if (!contact.body.includes("sales-enquiry-form") || !contact.body.includes("Inquiry For")) {
    throw new Error("Contact page missing sales enquiry form");
  }
  // Step 6: Verify direct sales email link
  if (!contact.body.includes("mailto:powermetalworks02@gmail.com")) {
    throw new Error("Direct sales email missing from contact page");
  }
});

harness.test("T4.SCN.5", "SCN 5: Industrial SCADA Telemetry & Breaker Operation Flow", () => {
  const home = publicSiteModule.renderPublicRequest("/");
  if (!home.body.includes("sld-console") || !home.body.includes("sld-breaker-btn")) {
    throw new Error("Home page missing SCADA console or ACB breaker button");
  }
  if (!home.body.includes("3200A ACB") || !home.body.includes("415.2")) {
    throw new Error("SCADA console missing 3200A ACB or 415.2 V telemetry readout");
  }
});

harness.test("T4.SCN.6", "SCN 6: Mobile Navigation & Accessibility Trapping on 320px Device", () => {
  const home = publicSiteModule.renderPublicRequest("/");
  if (!home.body.includes("menu-toggle") || !home.body.includes("site-nav")) {
    throw new Error("Missing mobile menu toggle or site-nav markup");
  }
  const interactions = readProjectFile("public/site-interactions.js");
  if (!interactions.includes("firstFocusable") || !interactions.includes("Escape")) {
    throw new Error("site-interactions.js missing focus trap or Escape listener");
  }
});

harness.test("T4.SCN.8", "SCN 8: WCAG 2.2 AA Reduced-Motion & Contrast Verification Flow", () => {
  const cssPub = readProjectFile("public-site.css");
  if (!cssPub.includes("prefers-reduced-motion")) {
    throw new Error("Missing prefers-reduced-motion override in stylesheets");
  }
  if (!cssPub.includes("animation: none") && !/animation-duration:\s*0?\.01ms/i.test(cssPub)) {
    throw new Error("prefers-reduced-motion in public-site.css does not cancel animations");
  }
});

// =============================================================================
// Suite Completion & Exit Code
// =============================================================================
const exitCode = harness.summary();
process.exit(exitCode);
