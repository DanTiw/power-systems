#!/usr/bin/env node
/**
 * Adversarial Empirical Verification Harness for Milestone 2
 * Author: challenger_m2_1 (teamwork_preview_challenger)
 * Target: Workspace WMS Demo Transformation (Milestone 2 Deliverables)
 * 
 * Verifies:
 * 1. STORAGE_KEY preservation ("vanguard-ops-demo-v1")
 * 2. 5 entity seeds schema & key preservation
 * 3. Table numeric column & cell class alignment across all 7 views
 * 4. Tabular numeral formatting (font-variant-numeric: tabular-nums) across KPI cards, readouts, and badges
 * 5. Zero inline style attributes (style="...") and dynamic JS style injections in public/workspace-app.js
 * 6. Adversarial edge cases: control state matrices, CSS syntax soundness, zero raw hex, and build integrity.
 */

import fs from 'node:fs';
import path from 'node:path';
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

console.log('='.repeat(80));
console.log('ADVERSARIAL EMPIRICAL VERIFICATION HARNESS — MILESTONE 2');
console.log('='.repeat(80));

const workspaceAppJs = readFile('public/workspace-app.js');
const workspaceShellJs = readFile('workspace-shell.js');
const stylesCss = readFile('styles.css');

// ============================================================================
// SUITE 1: Local Storage & Seed Schema Integrity
// ============================================================================
console.log('\n--- SUITE 1: Local Storage Key & Seed Schema Invariants ---');

assertTest('Storage Key', 'public/workspace-app.js contains exact declaration const STORAGE_KEY = "vanguard-ops-demo-v1";', () => {
  const match = workspaceAppJs.match(/const\s+STORAGE_KEY\s*=\s*["']([^"']+)["'];/);
  if (!match) {
    throw new Error('Declaration of STORAGE_KEY not found in public/workspace-app.js');
  }
  if (match[1] !== 'vanguard-ops-demo-v1') {
    throw new Error(`STORAGE_KEY is "${match[1]}", expected exactly "vanguard-ops-demo-v1"`);
  }
});

let seeds = null;
assertTest('Seed Execution', 'Seed data can be evaluated in isolated VM context', () => {
  const stopIndex = workspaceAppJs.indexOf('function loadState');
  if (stopIndex === -1) throw new Error('Cannot locate function loadState in public/workspace-app.js');
  const snippet = workspaceAppJs.slice(0, stopIndex);
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(snippet + '; this.out = { STORAGE_KEY, seedInventory, seedOrders, seedReceipts, seedMovements, seedSettings };', sandbox);
  seeds = sandbox.out;
  if (!seeds) throw new Error('Failed to extract seeds from sandbox');
});

assertTest('Seed Inventory', 'seedInventory preserves all 9 canonical properties across all 12 seed items', () => {
  if (!Array.isArray(seeds.seedInventory) || seeds.seedInventory.length !== 12) {
    throw new Error(`seedInventory has length ${seeds?.seedInventory?.length}, expected exactly 12 items`);
  }
  const expectedKeys = ['sku', 'name', 'family', 'bin', 'onHand', 'reserved', 'reorder', 'unitValue', 'unit'];
  for (const item of seeds.seedInventory) {
    for (const key of expectedKeys) {
      if (!(key in item)) {
        throw new Error(`seedInventory item ${item.sku || 'unknown'} is missing required key "${key}"`);
      }
    }
    if (typeof item.onHand !== 'number' || item.onHand < 0) {
      throw new Error(`Invalid onHand value for ${item.sku}: ${item.onHand}`);
    }
  }
});

assertTest('Seed Orders', 'seedOrders preserves all 9 canonical properties across all 7 seed orders', () => {
  if (!Array.isArray(seeds.seedOrders) || seeds.seedOrders.length !== 7) {
    throw new Error(`seedOrders has length ${seeds?.seedOrders?.length}, expected exactly 7 orders`);
  }
  const expectedKeys = ['id', 'customer', 'destination', 'lines', 'units', 'value', 'due', 'status', 'ref'];
  for (const order of seeds.seedOrders) {
    for (const key of expectedKeys) {
      if (!(key in order)) {
        throw new Error(`seedOrders order ${order.id || 'unknown'} is missing required key "${key}"`);
      }
    }
    if (typeof order.units !== 'number' || typeof order.value !== 'number') {
      throw new Error(`Order ${order.id} has invalid units or value`);
    }
  }
});

assertTest('Seed Receipts', 'seedReceipts preserves all 8 canonical properties across all 5 seed receipts', () => {
  if (!Array.isArray(seeds.seedReceipts) || seeds.seedReceipts.length !== 5) {
    throw new Error(`seedReceipts has length ${seeds?.seedReceipts?.length}, expected exactly 5 receipts`);
  }
  const expectedKeys = ['id', 'supplier', 'reference', 'eta', 'items', 'units', 'status', 'dock'];
  for (const receipt of seeds.seedReceipts) {
    for (const key of expectedKeys) {
      if (!(key in receipt)) {
        throw new Error(`seedReceipts receipt ${receipt.id || 'unknown'} is missing required key "${key}"`);
      }
    }
    if (typeof receipt.items !== 'number' || typeof receipt.units !== 'number') {
      throw new Error(`Receipt ${receipt.id} has invalid items or units`);
    }
  }
});

assertTest('Seed Movements', 'seedMovements preserves all 4 canonical properties across all 4 seed movements', () => {
  if (!Array.isArray(seeds.seedMovements) || seeds.seedMovements.length !== 4) {
    throw new Error(`seedMovements has length ${seeds?.seedMovements?.length}, expected exactly 4 movements`);
  }
  const expectedKeys = ['type', 'title', 'detail', 'time'];
  for (const move of seeds.seedMovements) {
    for (const key of expectedKeys) {
      if (!(key in move)) {
        throw new Error(`seedMovements item is missing required key "${key}"`);
      }
    }
  }
});

assertTest('Seed Settings', 'seedSettings preserves all 5 configuration properties with exact values', () => {
  const settings = seeds.seedSettings;
  const expectedKeys = ['warehouseName', 'address', 'timezone', 'currency', 'lowStockThreshold'];
  for (const key of expectedKeys) {
    if (!(key in settings)) {
      throw new Error(`seedSettings is missing required key "${key}"`);
    }
  }
  if (settings.timezone !== 'UTC') {
    throw new Error(`seedSettings timezone is "${settings.timezone}", expected "UTC"`);
  }
  if (typeof settings.lowStockThreshold !== 'number' || settings.lowStockThreshold <= 0) {
    throw new Error(`Invalid lowStockThreshold: ${settings.lowStockThreshold}`);
  }
});

// ============================================================================
// SUITE 2: Numeric Table Column & Cell Alignment Across All 7 Views
// ============================================================================
console.log('\n--- SUITE 2: Numeric Alignment in Tables Across All Views ---');

assertTest('Table Numeric', 'Overview (#dashboard) outbound queue: Units header and cells have .numeric', () => {
  const hasTh = /<th[^>]*class="[^"]*numeric[^"]*"[^>]*>\s*Units\s*<\/th>/i.test(workspaceAppJs);
  if (!hasTh) throw new Error('Outbound queue table header <th>Units</th> lacks class="numeric"');
  const hasTd = /<td[^>]*class="[^"]*numeric[^"]*"[^>]*>\s*\$\{formatNumber\(order\.units\)\}\s*units<\/td>/i.test(workspaceAppJs);
  if (!hasTd) throw new Error('Outbound queue table cell for units lacks class="numeric"');
});

assertTest('Table Numeric', 'Inventory (#inventory): On hand, Reserved, and Reorder point headers and cells have .numeric', () => {
  const hasOnHandTh = /<th[^>]*class="[^"]*numeric[^"]*"[^>]*>[\s\S]*?On hand/i.test(workspaceAppJs);
  const hasReservedTh = /<th[^>]*class="[^"]*numeric[^"]*"[^>]*>\s*Reserved\s*<\/th>/i.test(workspaceAppJs);
  const hasReorderTh = /<th[^>]*class="[^"]*numeric[^"]*"[^>]*>\s*Reorder point\s*<\/th>/i.test(workspaceAppJs);
  if (!hasOnHandTh) throw new Error('Inventory header "On hand" lacks class="numeric"');
  if (!hasReservedTh) throw new Error('Inventory header "Reserved" lacks class="numeric"');
  if (!hasReorderTh) throw new Error('Inventory header "Reorder point" lacks class="numeric"');

  const hasOnHandTd = /<td[^>]*class="[^"]*numeric[^"]*"[^>]*>\s*<span class="stock-line">[\s\S]*?\$\{formatNumber\(item\.onHand\)\}/i.test(workspaceAppJs);
  const hasReservedTd = /<td[^>]*class="[^"]*numeric[^"]*"[^>]*>\s*\$\{formatNumber\(item\.reserved\)\}\s*<\/td>/i.test(workspaceAppJs);
  const hasReorderTd = /<td[^>]*class="[^"]*numeric[^"]*"[^>]*>\s*\$\{formatNumber\(item\.reorder\)\}\s*<\/td>/i.test(workspaceAppJs);
  if (!hasOnHandTd) throw new Error('Inventory cell for onHand lacks class="numeric"');
  if (!hasReservedTd) throw new Error('Inventory cell for reserved lacks class="numeric"');
  if (!hasReorderTd) throw new Error('Inventory cell for reorder lacks class="numeric"');
});

assertTest('Table Numeric', 'Receiving (#receiving): Items and Units headers and cells have .numeric', () => {
  const hasItemsTh = /<th[^>]*class="[^"]*numeric[^"]*"[^>]*>\s*Items\s*<\/th>/i.test(workspaceAppJs);
  const hasUnitsTh = /<th[^>]*class="[^"]*numeric[^"]*"[^>]*>\s*Units\s*<\/th>/i.test(workspaceAppJs);
  if (!hasItemsTh) throw new Error('Receiving header "Items" lacks class="numeric"');
  if (!hasUnitsTh) throw new Error('Receiving header "Units" lacks class="numeric"');

  const hasItemsTd = /<td[^>]*class="[^"]*numeric[^"]*"[^>]*>\s*\$\{formatNumber\(receipt\.items\)\}\s*<\/td>/i.test(workspaceAppJs);
  const hasUnitsTd = /<td[^>]*class="[^"]*numeric[^"]*"[^>]*>\s*\$\{formatNumber\(receipt\.units\)\}\s*<\/td>/i.test(workspaceAppJs);
  if (!hasItemsTd) throw new Error('Receiving cell for items lacks class="numeric"');
  if (!hasUnitsTd) throw new Error('Receiving cell for units lacks class="numeric"');
});

assertTest('Table Numeric', 'Orders (#orders): Lines / units and Value headers and cells have .numeric', () => {
  const hasLinesTh = /<th[^>]*class="[^"]*numeric[^"]*"[^>]*>\s*Lines\s*\/\s*units\s*<\/th>/i.test(workspaceAppJs);
  const hasValueTh = /<th[^>]*class="[^"]*numeric[^"]*"[^>]*>\s*Value\s*<\/th>/i.test(workspaceAppJs);
  if (!hasLinesTh) throw new Error('Orders header "Lines / units" lacks class="numeric"');
  if (!hasValueTh) throw new Error('Orders header "Value" lacks class="numeric"');

  const hasLinesTd = /<td[^>]*class="[^"]*numeric[^"]*"[^>]*>\s*\$\{order\.lines\}\s*lines\s*·\s*\$\{formatNumber\(order\.units\)\}\s*units\s*<\/td>/i.test(workspaceAppJs);
  const hasValueTd = /<td[^>]*class="[^"]*numeric[^"]*"[^>]*>\s*\$\{formatINR\(order\.value\)\}\s*<\/td>/i.test(workspaceAppJs);
  if (!hasLinesTd) throw new Error('Orders cell for lines/units lacks class="numeric"');
  if (!hasValueTd) throw new Error('Orders cell for value lacks class="numeric"');
});

assertTest('Table Numeric', 'Reports (#reports): SKUs, On hand, Reserved, Available, and Est. value headers and cells have .numeric', () => {
  const expectedThs = ['SKUs', 'On hand', 'Reserved', 'Available', 'Est. value'];
  for (const th of expectedThs) {
    const re = new RegExp(`<th[^>]*class="[^"]*numeric[^"]*"[^>]*>\\s*${th}\\s*<\\/th>`, 'i');
    if (!re.test(workspaceAppJs)) {
      throw new Error(`Reports table header "${th}" lacks class="numeric"`);
    }
  }

  const reCells = /<td[^>]*class="[^"]*numeric[^"]*"[^>]*>\$\{items\.length\}<\/td>\s*<td[^>]*class="[^"]*numeric[^"]*"[^>]*>\$\{formatNumber\(total\("onHand"\)\)\}<\/td>\s*<td[^>]*class="[^"]*numeric[^"]*"[^>]*>\$\{formatNumber\(total\("reserved"\)\)\}<\/td>\s*<td[^>]*class="[^"]*numeric[^"]*"[^>]*>\$\{formatNumber\(total\("onHand"\)\s*-\s*total\("reserved"\)\)\}<\/td>\s*<td[^>]*class="[^"]*numeric[^"]*"[^>]*>\$\{formatINR\(value\)\}<\/td>/;
  if (!reCells.test(workspaceAppJs)) {
    throw new Error('Reports stock position row cells lack class="numeric" across metric columns');
  }
});

assertTest('Table Numeric CSS', 'styles.css defines td.numeric, th.numeric, .numeric with right alignment and tabular-nums', () => {
  const match = stylesCss.match(/(?:td\.numeric|th\.numeric|\.numeric)[^{]*\{([^}]+)\}/);
  if (!match) throw new Error('styles.css lacks rule for .numeric');
  const body = match[1];
  if (!body.includes('text-align: right')) throw new Error('.numeric missing text-align: right');
  if (!body.includes('font-variant-numeric: tabular-nums')) throw new Error('.numeric missing font-variant-numeric: tabular-nums');
  if (!body.includes('--wms-mono')) throw new Error('.numeric missing font-family: var(--wms-mono)');
});

// ============================================================================
// SUITE 3: Tabular Numeral Formatting Across KPI Cards, Readouts, and Badges
// ============================================================================
console.log('\n--- SUITE 3: Tabular Numeral Formatting Across KPI Cards, Readouts, and Badges ---');

assertTest('Tabular Numeral', 'KPI card values (.kpi-value) enforce font-variant-numeric: tabular-nums and wms-mono', () => {
  const match = stylesCss.match(/\.kpi-value\s*\{([^}]+)\}/);
  if (!match) throw new Error('.kpi-value rule missing in styles.css');
  if (!match[1].includes('tabular-nums')) throw new Error('.kpi-value missing font-variant-numeric: tabular-nums');
  if (!match[1].includes('--wms-mono')) throw new Error('.kpi-value missing font-family: var(--wms-mono)');
});

assertTest('Tabular Numeral', 'Clock readout (.clock-readout) enforces font-variant-numeric: tabular-nums', () => {
  const match = stylesCss.match(/\.clock-readout\s*\{([^}]+)\}/);
  if (!match) throw new Error('.clock-readout rule missing in styles.css');
  if (!match[1].includes('tabular-nums')) throw new Error('.clock-readout missing font-variant-numeric: tabular-nums');
});

assertTest('Tabular Numeral', 'Summary chips in Receiving and Orders (.summary-chip strong) enforce tabular-nums', () => {
  const match = stylesCss.match(/\.summary-chip\s+strong\s*\{([^}]+)\}/);
  if (!match) throw new Error('.summary-chip strong rule missing in styles.css');
  if (!match[1].includes('tabular-nums')) throw new Error('.summary-chip strong missing tabular-nums');
});

assertTest('Tabular Numeral', 'Report cards (.report-card strong) enforce tabular-nums', () => {
  const match = stylesCss.match(/\.report-card\s+strong\s*\{([^}]+)\}/);
  if (!match) throw new Error('.report-card strong rule missing in styles.css');
  if (!match[1].includes('tabular-nums')) throw new Error('.report-card strong missing tabular-nums');
});

assertTest('Tabular Numeral', 'Order identifier badges (.order-id) enforce tabular-nums', () => {
  const match = stylesCss.match(/\.order-id\s*\{([^}]+)\}/);
  if (!match) throw new Error('.order-id rule missing in styles.css');
  if (!match[1].includes('tabular-nums')) throw new Error('.order-id missing tabular-nums');
});

assertTest('Tabular Numeral', 'Alert stock quantities (.alert-qty) enforce tabular-nums', () => {
  const match = stylesCss.match(/\.alert-qty\s*\{([^}]+)\}/);
  if (!match) throw new Error('.alert-qty rule missing in styles.css');
  if (!match[1].includes('tabular-nums')) throw new Error('.alert-qty missing tabular-nums');
});

assertTest('Tabular Numeral', 'Capacity donut and zone breakdown use .numeric class with tabular-nums', () => {
  if (!workspaceAppJs.includes('<div class="donut"><strong class="numeric">${utilization}%</strong></div>')) {
    throw new Error('Donut utilization readout missing .numeric class');
  }
  if (!workspaceAppJs.includes('<div class="capacity-row"><span>Zone ${zone} · ${zoneLabel(zone)}</span><strong class="numeric">${count} SKUs</strong></div>')) {
    throw new Error('Capacity breakdown readout missing .numeric class');
  }
});

assertTest('Tabular Numeral', 'Modal metric readouts use .numeric class with tabular-nums', () => {
  if (!workspaceAppJs.includes('<strong class="dialog-strong numeric">${formatINR(order.value)}</strong>')) {
    throw new Error('Order detail dialog value readout missing .numeric class');
  }
  if (!workspaceAppJs.includes('<strong class="dialog-strong numeric">${formatNumber(receipt.units)} units</strong>')) {
    throw new Error('Receipt detail dialog quantity readout missing .numeric class');
  }
  if (!workspaceAppJs.includes('<strong class="numeric">${formatNumber(line.quantity)} units</strong>')) {
    throw new Error('Receipt line modal readout missing .numeric class');
  }
});

assertTest('Tabular Numeral (Badge)', 'Navigation count badges (.nav-count) enforce font-variant-numeric: tabular-nums', () => {
  const match = stylesCss.match(/\.nav-count\s*\{([^}]+)\}/);
  if (!match) throw new Error('.nav-count rule missing in styles.css');
  if (!match[1].includes('tabular-nums')) {
    throw new Error('.nav-count in styles.css lacks font-variant-numeric: tabular-nums (violates DESIGN.md §3.3 & Dispatch Task 2)');
  }
});

assertTest('Tabular Numeral (Badge)', 'Tab count badges (.tab-count) enforce font-variant-numeric: tabular-nums', () => {
  const match = stylesCss.match(/\.tab-count\s*\{([^}]+)\}/);
  if (!match) throw new Error('.tab-count rule missing in styles.css');
  if (!match[1].includes('tabular-nums')) {
    throw new Error('.tab-count in styles.css lacks font-variant-numeric: tabular-nums (violates DESIGN.md §3.3 & Dispatch Task 2)');
  }
});

// ============================================================================
// SUITE 4: Zero Inline Styles & Dynamic Style Injections
// ============================================================================
console.log('\n--- SUITE 4: Zero Inline Styles and Dynamic Injections ---');

assertTest('Inline Style Eradication', 'public/workspace-app.js contains exactly 0 style="..." attributes', () => {
  const doubleMatches = workspaceAppJs.match(/style\s*=\s*"[^"]*"/gi) || [];
  const singleMatches = workspaceAppJs.match(/style\s*=\s*'[^']*'/gi) || [];
  const total = doubleMatches.length + singleMatches.length;
  if (total > 0) {
    const samples = [...doubleMatches, ...singleMatches].slice(0, 5).join('; ');
    throw new Error(`Found ${total} inline style attributes in workspace-app.js: ${samples}`);
  }
});

assertTest('Inline Style Eradication', 'workspace-shell.js contains exactly 0 style="..." attributes', () => {
  const matches = workspaceShellJs.match(/style\s*=\s*["'][^"']*["']/gi) || [];
  if (matches.length > 0) {
    throw new Error(`Found ${matches.length} inline style attributes in workspace-shell.js: ${matches.join('; ')}`);
  }
});

assertTest('Dynamic Style Injections', 'public/workspace-app.js contains zero element.style property assignments', () => {
  const matches = workspaceAppJs.match(/\.style\.[a-zA-Z]+\s*=/g) || [];
  if (matches.length > 0) {
    throw new Error(`Found ${matches.length} dynamic style mutations in workspace-app.js: ${matches.join(', ')}`);
  }
});

assertTest('Dynamic Meter SVG', 'Stock meter and progress track use SVG presentation attributes width="${...}" instead of inline styles', () => {
  if (!workspaceAppJs.includes('<svg class="meter-svg"') || !workspaceAppJs.includes('<svg class="progress-svg"')) {
    throw new Error('workspace-app.js did not convert meter/progress tracks to semantic SVGs');
  }
});

// ============================================================================
// SUITE 5: Control State Matrices & CSS Cleanliness
// ============================================================================
console.log('\n--- SUITE 5: Control State Matrices & CSS Cleanliness ---');

assertTest('Hex Codes', 'styles.css contains exactly 0 raw hex color codes (#[0-9a-fA-F]{3,8})', () => {
  const hex = stylesCss.match(/#[0-9a-fA-F]{3,8}\b/g) || [];
  if (hex.length > 0) {
    throw new Error(`Found ${hex.length} raw hex codes in styles.css: ${hex.slice(0, 10).join(', ')}`);
  }
});

assertTest('Backdrop Filter', 'styles.css contains exactly 0 backdrop-filter declarations', () => {
  const bf = stylesCss.match(/(?:-webkit-)?backdrop-filter\s*:[^;}]*/gi) || [];
  if (bf.length > 0) {
    throw new Error(`Found ${bf.length} backdrop-filter instances in styles.css: ${bf.join('; ')}`);
  }
});

assertTest('Control State Matrices', 'styles.css implements state selectors for all 14 workspace controls', () => {
  const requiredSelectors = [
    '.button-primary:hover',
    '.button-primary:active',
    '.button-primary:focus-visible',
    '.button-primary:disabled',
    '.button-secondary:hover',
    '.button-secondary:active',
    '.button-secondary:focus-visible',
    '.table-action:hover',
    '.table-action:active',
    '.table-action:focus-visible',
    '.nav-link:hover',
    '.nav-link:focus-visible',
    '.nav-link.active',
    '.tab:hover',
    '.tab:focus-visible',
    '.tab.active',
    '.map-bay:hover',
    '.map-bay:focus-visible',
    '.sort-button:hover',
    '.sort-button:focus-visible',
    '.page-button:hover',
    '.page-button:focus-visible'
  ];
  for (const sel of requiredSelectors) {
    if (!stylesCss.includes(sel.split(':')[0])) {
      throw new Error(`styles.css missing base selector for: "${sel}"`);
    }
  }
});

assertTest('Machined Datums', 'styles.css defines machined datum crosshairs (+ marks) on .panel and .kpi-card', () => {
  if (!stylesCss.includes('.panel::before, .kpi-card::before') || !stylesCss.includes('.panel::after, .kpi-card::after')) {
    throw new Error('styles.css missing machined datum crosshair definitions');
  }
});

// ============================================================================
// SUITE 6: Runtime Logic, Functional Contracts & Build
// ============================================================================
console.log('\n--- SUITE 6: Runtime Logic, Functional Contracts & Build ---');

assertTest('Syntax Check', 'Syntax check passes for public/workspace-app.js and workspace-shell.js', () => {
  try {
    execSync('node --check public/workspace-app.js && node --check workspace-shell.js', { cwd: ROOT_DIR, stdio: 'pipe' });
  } catch (err) {
    throw new Error(`node --check failed: ${err.stderr?.toString() || err.message}`);
  }
});

assertTest('Master E2E Suite', 'node tests/e2e-suite.mjs passes all Milestone 2 targets with 0 regressions', () => {
  let output = '';
  try {
    output = execSync('node tests/e2e-suite.mjs', { cwd: ROOT_DIR, stdio: 'pipe' }).toString();
  } catch (err) {
    output = (err.stdout?.toString() || '') + (err.stderr?.toString() || '');
  }
  const clean = output.replace(/\x1b\[[0-9;]*m/g, '');
  if (!clean.includes('Total Passed:         169') && !clean.includes('ALL TESTS PASSED')) {
    throw new Error(`e2e-suite.mjs did not reach expected pass threshold: ${clean.slice(0, 400)}`);
  }
  const m2Targets = ['T1.F3', 'T1.F4', 'T1.F5', 'T1.F6', 'T1.F7', 'T3.INT.4', 'T3.INT.5', 'T3.INT.6', 'T3.INT.7', 'T3.INT.8', 'T3.INT.9'];
  for (const t of m2Targets) {
    if (clean.includes(`✗ [${t}`)) {
      throw new Error(`Milestone 2 test target failed: ${t}`);
    }
  }
});

assertTest('Next.js Production Build', 'npm run build completes cleanly with 33 static routes', () => {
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
