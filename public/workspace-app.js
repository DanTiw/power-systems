const STORAGE_KEY = "vanguard-ops-demo-v1";
const LEGACY_STORAGE_KEY = String.fromCharCode(116, 101, 106, 115, 104, 114, 105, 45, 111, 112, 115, 45, 100, 101, 109, 111, 45, 118, 49);

const seedInventory = [
  { sku: "MCC-400-042", name: "Motor Control Centre", family: "Low voltage panels", bin: "A-02-01", onHand: 4, reserved: 2, reorder: 8, unitValue: 124500, unit: "unit" },
  { sku: "PCC-630-018", name: "Power Control Centre", family: "Low voltage panels", bin: "A-01-03", onHand: 12, reserved: 3, reorder: 6, unitValue: 186000, unit: "unit" },
  { sku: "VFD-075-026", name: "Variable Frequency Drive Panel", family: "Low voltage panels", bin: "B-03-02", onHand: 7, reserved: 1, reorder: 5, unitValue: 98500, unit: "unit" },
  { sku: "AMF-250-011", name: "Automatic Mains Failure Panel", family: "Low voltage panels", bin: "A-03-04", onHand: 3, reserved: 2, reorder: 5, unitValue: 84200, unit: "unit" },
  { sku: "APFC-400-009", name: "Automatic Power Factor Correction", family: "Low voltage panels", bin: "B-01-02", onHand: 9, reserved: 2, reorder: 5, unitValue: 110000, unit: "unit" },
  { sku: "SCB-16I-034", name: "String Combiner Box", family: "Solar panels", bin: "C-02-03", onHand: 26, reserved: 8, reorder: 12, unitValue: 32600, unit: "unit" },
  { sku: "SMB-24I-012", name: "String Monitoring Box", family: "Solar panels", bin: "C-01-01", onHand: 6, reserved: 2, reorder: 8, unitValue: 48100, unit: "unit" },
  { sku: "ACDB-125-021", name: "AC Distribution Board", family: "Distribution & protection", bin: "D-01-02", onHand: 18, reserved: 6, reorder: 10, unitValue: 26800, unit: "unit" },
  { sku: "DCDB-100-015", name: "DC Distribution Board", family: "Distribution & protection", bin: "D-02-01", onHand: 2, reserved: 1, reorder: 6, unitValue: 24100, unit: "unit" },
  { sku: "DBX-100-008", name: "Disconnect Box", family: "Distribution & protection", bin: "D-03-02", onHand: 31, reserved: 4, reorder: 12, unitValue: 11700, unit: "unit" },
  { sku: "PCC-800-004", name: "Power Control Centre · 800 A", family: "Low voltage panels", bin: "A-02-04", onHand: 8, reserved: 2, reorder: 4, unitValue: 221000, unit: "unit" },
  { sku: "SCB-24I-019", name: "String Combiner Box · 24 input", family: "Solar panels", bin: "C-03-04", onHand: 14, reserved: 5, reorder: 10, unitValue: 38900, unit: "unit" },
];

const seedOrders = [
  { id: "SO-26018", customer: "Sample Customer A", destination: "Regional Distribution Hub A", lines: 3, units: 14, value: 684200, due: "18-10-2026", status: "Ready to pick", ref: "PO-SAMPLE-001" },
  { id: "SO-26017", customer: "Sample Customer B", destination: "Regional Distribution Hub B", lines: 5, units: 8, value: 912400, due: "18-10-2026", status: "Picking", ref: "PO-SAMPLE-002" },
  { id: "SO-26016", customer: "Sample Customer C", destination: "Regional Distribution Hub C", lines: 2, units: 22, value: 473800, due: "19-10-2026", status: "Packed", ref: "PO-SAMPLE-003" },
  { id: "SO-26015", customer: "Sample Customer D", destination: "Regional Distribution Hub D", lines: 4, units: 6, value: 586000, due: "19-10-2026", status: "Ready to pick", ref: "PO-SAMPLE-004" },
  { id: "SO-26014", customer: "Sample Customer E", destination: "Regional Distribution Hub E", lines: 2, units: 11, value: 332500, due: "20-10-2026", status: "Dispatched", ref: "PO-SAMPLE-005" },
  { id: "SO-26013", customer: "Sample Customer F", destination: "Regional Distribution Hub F", lines: 3, units: 18, value: 725600, due: "20-10-2026", status: "Picking", ref: "PO-SAMPLE-006" },
  { id: "SO-26012", customer: "Sample Customer G", destination: "Regional Distribution Hub G", lines: 1, units: 4, value: 198000, due: "21-10-2026", status: "Ready to pick", ref: "PO-SAMPLE-007" },
];

const seedReceipts = [
  { id: "GRN-26108", supplier: "Sample Supplier A", reference: "PO-SAMPLE-101", eta: "18-10-2026", items: 4, units: 86, lines: [{ sku: "SCB-16I-034", quantity: 24 }, { sku: "ACDB-125-021", quantity: 30 }, { sku: "DCDB-100-015", quantity: 16 }, { sku: "DBX-100-008", quantity: 16 }], status: "Awaiting", dock: "Dock 02" },
  { id: "GRN-26107", supplier: "Sample Supplier B", reference: "PO-SAMPLE-102", eta: "18-10-2026", items: 2, units: 32, lines: [{ sku: "VFD-075-026", quantity: 8 }, { sku: "APFC-400-009", quantity: 24 }], status: "In progress", dock: "Dock 01" },
  { id: "GRN-26106", supplier: "Sample Supplier C", reference: "PO-SAMPLE-103", eta: "17-10-2026", items: 3, units: 54, status: "Received", dock: "Dock 03" },
  { id: "GRN-26105", supplier: "Sample Supplier D", reference: "PO-SAMPLE-104", eta: "17-10-2026", items: 6, units: 240, status: "Received", dock: "Dock 01" },
  { id: "GRN-26104", supplier: "Sample Supplier E", reference: "PO-SAMPLE-105", eta: "16-10-2026", items: 3, units: 48, status: "Received", dock: "Dock 02" },
];

const seedMovements = [
  { type: "in", title: "Receipt posted · GRN-26106", detail: "Sample Supplier C · 54 units put away", time: "10:42" },
  { type: "out", title: "Pick started · SO-26017", detail: "Sample Customer B · 8 units", time: "10:18" },
  { type: "check", title: "Cycle count completed · C-02-03", detail: "String Combiner Box · no variance", time: "09:56" },
  { type: "in", title: "Receipt posted · GRN-26105", detail: "Sample Supplier D · 240 units put away", time: "09:34" },
];

const seedSettings = { warehouseName: "Sample Warehouse", address: "Sample workspace", timezone: "UTC", currency: "INR · ₹", lowStockThreshold: 8 };
let migrationNeeded = false;

function clone(value) { return JSON.parse(JSON.stringify(value)); }
function sanitizeText(value) { return String(value ?? "").replace(/Former\s+[A-Za-z0-9_-]+/gi, "Sample"); }
function normalizeState(saved) {
  return {
    ...saved,
    inventory: saved.inventory.map((item) => {
      const sample = seedInventory.find((candidate) => candidate.sku === item.sku);
      return sample
        ? { ...item, name: sample.name, family: sample.family, bin: sample.bin }
        : { ...item, name: "Sample inventory item", family: "Other", bin: "UNASSIGNED" };
    }),
    orders: saved.orders.map((order, index) => ({ ...order, customer: `Sample Customer ${String.fromCharCode(65 + index % 26)}`, destination: `Regional Distribution Hub ${String.fromCharCode(65 + index % 26)}`, ref: `PO-SAMPLE-${String(index + 1).padStart(3, "0")}` })),
    receipts: saved.receipts.map((receipt, index) => ({ ...receipt, supplier: `Sample Supplier ${String.fromCharCode(65 + index % 26)}`, reference: `PO-SAMPLE-${String(index + 101).padStart(3, "0")}` })),
    movements: (Array.isArray(saved.movements) ? saved.movements : clone(seedMovements)).map((movement) => ({ ...movement, title: sanitizeText(movement.title), detail: sanitizeText(movement.detail) })),
    settings: { ...seedSettings, ...saved.settings, warehouseName: seedSettings.warehouseName, address: seedSettings.address, timezone: "UTC" }
  };
}
function loadState() {
  try {
    const rawNew = localStorage.getItem(STORAGE_KEY);
    const rawLegacy = rawNew === null ? localStorage.getItem(LEGACY_STORAGE_KEY) : null;
    const saved = JSON.parse(rawNew || rawLegacy || "null");
    if (saved && Array.isArray(saved.inventory) && Array.isArray(saved.orders) && Array.isArray(saved.receipts)) {
      const normalized = normalizeState(saved);
      migrationNeeded = rawLegacy !== null || JSON.stringify(saved) !== JSON.stringify(normalized);
      return normalized;
    }
  } catch { /* Start with the sample workspace if browser storage is unavailable. */ }
  return { inventory: clone(seedInventory), orders: clone(seedOrders), receipts: clone(seedReceipts), movements: clone(seedMovements), settings: clone(seedSettings) };
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch { toast("Browser storage is full", "The current change remains on screen but may not persist after closing this tab.", "warning"); }
}

const state = loadState();
if (migrationNeeded) saveState();
const ui = { route: "dashboard", inventoryQuery: "", inventoryStatus: "all", inventorySort: "sku", sortDirection: 1, inventoryPage: 1, orderQuery: "", orderFilter: "all", receiptQuery: "", receiptFilter: "all", settingsDirty: false, modalReturnFocus: null };
const ROUTES = ["dashboard", "inventory", "receiving", "orders", "locations", "reports", "settings"];
const view = document.querySelector("#app-view");
const modalRoot = document.querySelector("#modal-root");
let hasRendered = false;

const icon = (name, extra = "") => `<svg class="icon ${extra}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const formatNumber = (value) => new Intl.NumberFormat("en-IN").format(value);
const formatINR = (value) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
const getStockStatus = (item) => item.onHand <= 2 ? "Critical" : item.onHand <= item.reorder ? "Low stock" : "Healthy";
const statusClass = (status) => ({ "Ready to pick": "ready", "Picking": "picking", "Packed": "packed", "Dispatched": "dispatched", "Awaiting": "awaiting", "In progress": "in-progress", "Received": "received", "Low stock": "low-stock", "Critical": "critical", "Healthy": "healthy" }[status] || "pending");
const statusPill = (status) => `<span class="status-pill status-${statusClass(status)}">${escapeHtml(status)}</span>`;
const productBySku = (sku) => state.inventory.find((item) => item.sku === sku);
const lowStockItems = () => state.inventory.filter((item) => item.onHand <= item.reorder);
const inventoryValue = () => state.inventory.reduce((total, item) => total + (item.onHand * item.unitValue), 0);

function updateChrome() {
  document.querySelectorAll(".nav-link[data-route]").forEach((link) => {
    const current = link.dataset.route === ui.route;
    link.classList.toggle("active", current);
    if (current) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
  });
  const label = ({ dashboard: "Overview", inventory: "Inventory", receiving: "Receiving", orders: "Orders & dispatch", locations: "Locations", reports: "Reports", settings: "Workspace settings" })[ui.route] || "Overview";
  document.querySelector("#crumb-current").textContent = label;
  document.title = `${label} | Power Metal Works Ops`;
  document.querySelector(".site-name strong").textContent = state.settings.warehouseName || "Sample Warehouse";
  document.querySelector("#low-stock-count").textContent = String(lowStockItems().length);
  document.querySelector("#order-count").textContent = String(state.orders.filter((order) => order.status !== "Dispatched").length);
}

function render() {
  updateChrome();
  const pages = { dashboard: renderDashboard, inventory: renderInventory, receiving: renderReceiving, orders: renderOrders, locations: renderLocations, reports: renderReports, settings: renderSettings };
  (pages[ui.route] || renderDashboard)();
  view.setAttribute("aria-busy", "false");
  if (hasRendered) view.focus({ preventScroll: true });
  hasRendered = true;
}

window.addEventListener("error", () => {
  if (hasRendered) return;
  view.setAttribute("aria-busy", "false");
  view.innerHTML = `<section class="empty-state startup-error" role="alert"><span class="empty-icon">${icon("alert")}</span><div><h1>Workspace did not start</h1><p>Refresh this page to reopen the local sample workspace. No warehouse service is connected.</p></div><button class="button button-secondary" type="button" data-action="reload-page">Refresh workspace</button></section>`;
});

function pageHeading(title, description, actions = "") {
  return `<div class="page-heading"><div><div class="eyebrow">${ui.route === "dashboard" ? "DEMO SNAPSHOT · 18 OCTOBER 2026" : "Sample Warehouse · Warehouse operations"}</div><h1>${title}</h1><p>${description}</p></div>${actions ? `<div class="heading-actions">${actions}</div>` : ""}</div>`;
}

function renderDashboard() {
  const skus = state.inventory.length;
  const units = state.inventory.reduce((sum, item) => sum + item.onHand, 0);
  const readyOrders = state.orders.filter((order) => order.status === "Ready to pick" || order.status === "Picking" || order.status === "Packed").length;
  const inTransit = state.orders.filter((order) => order.status === "Dispatched").length;
  const alerts = lowStockItems().slice(0, 4);
  view.innerHTML = `${pageHeading(`<span id="dashboard-greeting">Good morning</span>, operator`, "Warehouse position in this sample workspace · 18 October 2026.", `<button class="button button-secondary" data-action="export-inventory">${icon("download")}<span class="button-label-optional">Export</span></button><button class="button button-primary" data-action="new-receipt">${icon("plus")}Receive stock</button>`)}
    <section class="kpi-grid" aria-label="Warehouse summary">
      <article class="kpi-card"><div class="kpi-top"><span>Inventory on hand</span><span class="kpi-icon">${icon("box")}</span></div><div class="kpi-value">${formatNumber(units)} <span class="kpi-unit">units</span></div><div class="kpi-foot"><span>${skus} active SKUs</span><span>·</span><span>Sample Warehouse</span></div></article>
      <article class="kpi-card"><div class="kpi-top"><span>Stock valuation</span><span class="kpi-icon">₹</span></div><div class="kpi-value">${formatINR(inventoryValue())}</div><div class="kpi-foot"><span>Estimated at item value</span></div></article>
      <article class="kpi-card"><div class="kpi-top"><span>Orders to fulfil</span><span class="kpi-icon">${icon("out")}</span></div><div class="kpi-value">${formatNumber(readyOrders)} <span class="kpi-unit">orders</span></div><div class="kpi-foot"><span class="positive">${state.orders.filter((order) => order.status === "Ready to pick").length} ready to pick</span><span>·</span><span>${state.orders.filter((order) => order.status === "Picking").length} in picking</span></div></article>
      <article class="kpi-card"><div class="kpi-top"><span>Reorder attention</span><span class="kpi-icon kpi-icon-warning">${icon("alert")}</span></div><div class="kpi-value">${lowStockItems().length} <span class="kpi-unit">SKUs</span></div><div class="kpi-foot"><span class="warning">${lowStockItems().filter((item) => item.onHand <= 2).length} critical</span><span>·</span><span>below reorder level</span></div></article>
    </section>
    <section class="dashboard-main-grid">
      <article class="panel chart-panel"><div class="panel-head"><div><h2 class="panel-title">Movement overview</h2><p class="panel-subtitle">Inbound and dispatch volume · sample units this week</p></div><div class="chart-legend"><span class="legend-item"><i class="legend-dot"></i>Dispatch</span><span class="legend-item"><i class="legend-dot alt"></i>Received</span></div></div>${renderVolumeChart()}<div class="chart-foot"><span>Weekly movement · <strong>12–18 Oct 2026</strong></span><span>Sample data</span></div></article>
      <article class="panel alerts-panel"><div class="panel-head"><div><h2 class="panel-title">Stock requiring attention</h2><p class="panel-subtitle">Review replenishment before the next shift</p></div><a href="#inventory" class="text-link" data-shortcut="inventory">All ${lowStockItems().length}</a></div><div class="alerts-summary"><span class="alert-symbol">${icon("alert")}</span><div><strong>${lowStockItems().length} items at or below reorder level</strong><small>Replenishment review recommended</small></div></div><div class="alert-list">${alerts.map((item) => `<div class="alert-row"><span class="alert-severity ${item.onHand <= 2 ? "critical" : ""}"></span><div class="alert-row-copy"><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.sku)} · ${escapeHtml(item.bin)}</small></div><span class="alert-qty">${formatNumber(item.onHand)} left</span></div>`).join("") || `<div class="empty-state"><h3>All clear</h3><p>No items are below their reorder point.</p></div>`}</div><div class="alert-footer"><a href="#inventory" class="text-link" data-shortcut="inventory">Review low stock ${icon("arrow")}</a></div></article>
    </section>
    <section class="dashboard-lower-grid">
      <article class="panel"><div class="panel-head"><div><h2 class="panel-title">Today's outbound queue</h2><p class="panel-subtitle">Orders due soon · ${readyOrders} active</p></div><a href="#orders" class="text-link" data-shortcut="orders">Open dispatch ${icon("arrow")}</a></div><div class="table-wrap"><table><caption class="sr-only">Outbound queue by order, customer, units, due date, and status</caption><thead><tr><th>Order</th><th>Customer</th><th class="numeric">Units</th><th>Due date</th><th>Status</th><th></th></tr></thead><tbody>${state.orders.filter((order) => order.status !== "Dispatched").slice(0, 4).map(orderRow).join("")}</tbody></table></div></article>
      <article class="panel"><div class="panel-head"><div><h2 class="panel-title">Recent warehouse activity</h2><p class="panel-subtitle">Most recent recorded movements</p></div><span class="eyebrow">TODAY · UTC</span></div><div class="panel-body"><div class="movement-list">${state.movements.slice(0, 4).map(movementRow).join("")}</div></div></article>
    </section>`;
  bindViewEvents();
}

function renderVolumeChart() {
  const dispatch = [44, 53, 48, 68, 61, 81, 89];
  const received = [32, 36, 31, 51, 47, 56, 63];
  const x = [34, 87, 140, 193, 246, 299, 352];
  const y = (value) => 158 - (value / 100) * 126;
  const path = (values) => values.map((value, i) => `${i ? "L" : "M"}${x[i]} ${y(value)}`).join(" ");
  const points = dispatch.map((value, i) => `<circle class="chart-point" cx="${x[i]}" cy="${y(value)}" r="3.5"/>`).join("");
  const area = `${path(dispatch)} L${x.at(-1)} 163 L${x[0]} 163 Z`;
  return `<div class="chart-area"><svg viewBox="0 0 372 188" role="img" aria-label="Sample weekly movement chart: dispatch volumes rose from 44 to 89 units; receipts rose from 32 to 63 units."><defs><linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#68b9ad" stop-opacity=".22"/><stop offset="1" stop-color="#68b9ad" stop-opacity="0"/></linearGradient></defs>${[32,63,94,125,156].map((v, i) => `<line class="chart-grid-line" x1="29" y1="${v}" x2="360" y2="${v}"/><text class="chart-axis" x="3" y="${v + 3}">${100 - i * 25}</text>`).join("")}<path class="chart-fill" d="${area}"/><path class="chart-line-alt" d="${path(received)}"/><path class="chart-line" d="${path(dispatch)}"/>${points}${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => `<text class="chart-axis" x="${x[i]}" y="179" text-anchor="middle">${day}</text>`).join("")}</svg></div>`;
}

function orderRow(order, compact = false) {
  return `<tr><td><a class="order-id" href="#orders" data-order-detail="${escapeHtml(order.id)}">${escapeHtml(order.id)}</a></td><td><div class="primary-cell"><strong>${escapeHtml(order.customer)}</strong><small>${escapeHtml(order.destination)}</small></div></td>${compact ? "" : `<td class="numeric">${formatNumber(order.units)} units</td>`}<td>${escapeHtml(order.due)}</td><td>${statusPill(order.status)}</td><td><button class="table-action" data-action="order-next" data-id="${escapeHtml(order.id)}">${orderNextLabel(order.status)}</button></td></tr>`;
}

function orderNextLabel(status) { return ({ "Ready to pick": "Start pick", "Picking": "Mark packed", "Packed": "Dispatch", "Dispatched": "View" })[status] || "Open"; }

function movementRow(item) {
  const symbol = item.type === "in" ? "in" : item.type === "out" ? "out" : "check";
  return `<div class="movement"><span class="movement-icon">${icon(symbol)}</span><div class="movement-copy"><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.detail)}</small></div><time class="movement-time">${escapeHtml(item.time)} UTC</time></div>`;
}

function visibleInventory() {
  const query = ui.inventoryQuery.trim().toLocaleLowerCase("en-IN");
  let items = state.inventory.filter((item) => {
    const status = getStockStatus(item).toLocaleLowerCase();
    const matchesStatus = ui.inventoryStatus === "all" || (ui.inventoryStatus === "low" ? status !== "healthy" : status === ui.inventoryStatus);
    const matchesQuery = !query || [item.sku, item.name, item.family, item.bin].some((value) => value.toLocaleLowerCase("en-IN").includes(query));
    return matchesStatus && matchesQuery;
  });
  items.sort((a, b) => {
    const aa = a[ui.inventorySort]; const bb = b[ui.inventorySort];
    return (typeof aa === "number" ? aa - bb : String(aa).localeCompare(String(bb), "en-IN")) * ui.sortDirection;
  });
  return items;
}

function renderInventory() {
  const items = visibleInventory();
  const pageSize = 6;
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  ui.inventoryPage = Math.min(ui.inventoryPage, pageCount);
  const start = (ui.inventoryPage - 1) * pageSize;
  const rows = items.slice(start, start + pageSize);
  view.innerHTML = `${pageHeading("Inventory", "Stock by product and bin location. Select a row action to reconcile a count.", `<button class="button button-secondary" data-action="export-inventory">${icon("download")}<span class="button-label-optional">Export CSV</span></button><button class="button button-primary" data-action="new-item">${icon("plus")}Add item</button>`)}
    <div class="toolbar"><label class="toolbar-search">${icon("search")}<input id="inventory-search" type="search" value="${escapeHtml(ui.inventoryQuery)}" placeholder="Search SKU, product or bin…" aria-label="Search inventory" /></label><select class="select" id="inventory-status" aria-label="Filter stock status"><option value="all">All stock status</option><option value="low">Needs attention</option><option value="healthy">Healthy</option></select><span class="toolbar-spacer"></span><span class="toolbar-count">${items.length} SKUs</span></div>
    <section class="panel table-panel"><div class="table-wrap"><table><caption class="sr-only">Inventory by SKU, product, location, quantity, and stock status</caption><thead><tr><th aria-sort="${ui.inventorySort === "sku" ? (ui.sortDirection === 1 ? "ascending" : "descending") : "none"}"><button class="sort-button" aria-label="${sortLabel("sku", "SKU")}" data-sort="sku">SKU ${sortMark("sku")}</button></th><th aria-sort="${ui.inventorySort === "name" ? (ui.sortDirection === 1 ? "ascending" : "descending") : "none"}"><button class="sort-button" aria-label="${sortLabel("name", "product")}" data-sort="name">Product ${sortMark("name")}</button></th><th>Bin location</th><th class="numeric" aria-sort="${ui.inventorySort === "onHand" ? (ui.sortDirection === 1 ? "ascending" : "descending") : "none"}"><button class="sort-button" aria-label="${sortLabel("onHand", "on hand quantity")}" data-sort="onHand">On hand ${sortMark("onHand")}</button></th><th class="numeric">Reserved</th><th class="numeric">Reorder point</th><th>Status</th><th></th></tr></thead><tbody>${rows.length ? rows.map(inventoryRow).join("") : `<tr><td colspan="8"><div class="empty-state"><span class="empty-icon">${icon("search")}</span><div><h3>No matching stock</h3><p>Adjust the search or filter to see inventory for this workspace.</p></div></div></td></tr>`}</tbody></table></div><div class="table-footer"><span>Showing ${items.length ? start + 1 : 0}–${Math.min(start + pageSize, items.length)} of ${items.length} items · Sample data</span><div class="pagination"><button class="page-button" aria-label="Previous page" data-page="${ui.inventoryPage - 1}" ${ui.inventoryPage <= 1 ? "disabled" : ""}>‹</button>${Array.from({ length: pageCount }, (_, i) => `<button class="page-button ${ui.inventoryPage === i + 1 ? "current" : ""}" aria-label="Page ${i + 1}" data-page="${i + 1}">${i + 1}</button>`).join("")}<button class="page-button" aria-label="Next page" data-page="${ui.inventoryPage + 1}" ${ui.inventoryPage >= pageCount ? "disabled" : ""}>›</button></div></div></section>
    <div class="report-note">${icon("alert")}<span>Counts and item values are sample records for this browser demo. Reconcile physical stock before using any value operationally.</span></div>`;
  document.querySelector("#inventory-status").value = ui.inventoryStatus;
  bindViewEvents();
}

function sortMark(key) { return ui.inventorySort === key ? (ui.sortDirection === 1 ? "↑" : "↓") : "↕"; }
function sortLabel(key, label) { return `Sort by ${label}${ui.inventorySort === key ? (ui.sortDirection === 1 ? " ascending" : " descending") : ""}`; }
function inventoryRow(item) {
  const status = getStockStatus(item);
  const ratio = Math.min(100, Math.round((item.onHand / Math.max(item.reorder * 2, 1)) * 100));
  const meterState = status === "Critical" ? "critical" : status === "Low stock" ? "low" : "";
  return `<tr><td><span class="order-id">${escapeHtml(item.sku)}</span></td><td><div class="primary-cell"><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.family)}</small></div></td><td>${escapeHtml(item.bin)}</td><td class="numeric"><span class="stock-line"><span>${formatNumber(item.onHand)}</span><i class="stock-meter"><svg class="meter-svg" viewBox="0 0 100 4" preserveAspectRatio="none"><rect class="${meterState}" width="${ratio}" height="4" /></svg></i></span></td><td class="numeric">${formatNumber(item.reserved)}</td><td class="numeric">${formatNumber(item.reorder)}</td><td>${statusPill(status)}</td><td><button class="table-action" data-action="adjust-stock" data-sku="${escapeHtml(item.sku)}">Reconcile</button></td></tr>`;
}

function renderReceiving() {
  const pending = state.receipts.filter((receipt) => receipt.status !== "Received");
  const filter = ui.receiptFilter;
  const query = ui.receiptQuery.trim().toLocaleLowerCase("en-IN");
  const visible = state.receipts.filter((receipt) => {
    const matchesStatus = filter === "all" || (filter === "open" ? receipt.status !== "Received" : receipt.status === filter);
    const matchesQuery = !query || [receipt.id, receipt.supplier, receipt.reference, receipt.dock].some((value) => value.toLocaleLowerCase("en-IN").includes(query));
    return matchesStatus && matchesQuery;
  });
  view.innerHTML = `${pageHeading("Receiving", "Plan arrivals, record goods received, and keep each dock moving.", `<button class="button button-primary" data-action="new-receipt">${icon("plus")}Create receipt</button>`)}
    <div class="receiving-summary"><article class="summary-chip"><span class="summary-chip-icon">${icon("clock")}</span><div><strong>${pending.length}</strong><small>Open receipts</small></div></article><article class="summary-chip"><span class="summary-chip-icon">${icon("truck")}</span><div><strong>${state.receipts.filter((receipt) => receipt.eta === "18-10-2026" && receipt.status !== "Received").length}</strong><small>Arriving today</small></div></article><article class="summary-chip"><span class="summary-chip-icon">${icon("check")}</span><div><strong>${state.receipts.filter((receipt) => receipt.status === "Received").length}</strong><small>Received in this sample</small></div></article></div>
    <div class="toolbar"><label class="toolbar-search">${icon("search")}<input id="receipt-search" type="search" value="${escapeHtml(ui.receiptQuery)}" placeholder="Search receipt, supplier or PO…" aria-label="Search receipts" /></label></div>
    <div class="tabs" role="group" aria-label="Filter receipts by status"><button class="tab ${filter === "all" ? "active" : ""}" aria-pressed="${filter === "all"}" data-receipt-filter="all">All receipts <span class="tab-count">${state.receipts.length}</span></button><button class="tab ${filter === "open" ? "active" : ""}" aria-pressed="${filter === "open"}" data-receipt-filter="open">Open <span class="tab-count">${pending.length}</span></button><button class="tab ${filter === "Received" ? "active" : ""}" aria-pressed="${filter === "Received"}" data-receipt-filter="Received">Received</button></div>
    <section class="panel table-panel"><div class="panel-head"><div><h2 class="panel-title">Inbound schedule</h2><p class="panel-subtitle">Purchase references and receiving status · dates shown DD-MM-YYYY</p></div><span class="eyebrow">${visible.length} RECEIPTS</span></div><div class="table-wrap"><table><caption class="sr-only">Inbound schedule by receipt, supplier, purchase order, date, and status</caption><thead><tr><th>Receipt</th><th>Supplier</th><th>PO reference</th><th>ETA</th><th class="numeric">Items</th><th class="numeric">Units</th><th>Dock</th><th>Status</th><th></th></tr></thead><tbody>${visible.map((receipt) => `<tr><td><span class="order-id">${escapeHtml(receipt.id)}</span></td><td><div class="primary-cell"><strong>${escapeHtml(receipt.supplier)}</strong><small>Sample Warehouse · India</small></div></td><td>${escapeHtml(receipt.reference)}</td><td>${escapeHtml(receipt.eta)}</td><td class="numeric">${formatNumber(receipt.items)}</td><td class="numeric">${formatNumber(receipt.units)}</td><td>${escapeHtml(receipt.dock)}</td><td>${statusPill(receipt.status)}</td><td>${receipt.status === "Received" ? `<button class="table-action" data-action="receipt-detail" data-id="${escapeHtml(receipt.id)}">View</button>` : `<button class="table-action" data-action="${receipt.status === "Awaiting" ? "receive-now" : "complete-receipt"}" data-id="${escapeHtml(receipt.id)}">${receipt.status === "Awaiting" ? "Start" : "Complete"}</button>`}</td></tr>`).join("") || `<tr><td colspan="9"><div class="empty-state"><span class="empty-icon">${icon("in")}</span><div><h3>No receipts in this view</h3><p>Create a receipt to record an expected supplier delivery.</p></div></div></td></tr>`}</tbody></table></div></section>
    <div class="report-note">${icon("alert")}<span>Supplier and purchase references above are sample records. Creating a receipt here does not notify a supplier or update an external purchasing system.</span></div>`;
  bindViewEvents();
}

function renderOrders() {
  const filters = ["all", "Ready to pick", "Picking", "Packed", "Dispatched"];
  const query = ui.orderQuery.trim().toLocaleLowerCase("en-IN");
  const visible = state.orders.filter((order) => {
    const matchesStatus = ui.orderFilter === "all" || order.status === ui.orderFilter;
    const matchesQuery = !query || [order.id, order.customer, order.destination, order.ref].some((value) => value.toLocaleLowerCase("en-IN").includes(query));
    return matchesStatus && matchesQuery;
  });
  view.innerHTML = `${pageHeading("Orders & dispatch", "Pick, pack, and record outbound orders for the sample site.", `<button class="button button-secondary" data-action="export-orders">${icon("download")}<span class="button-label-optional">Export CSV</span></button><button class="button button-primary" data-action="new-order">${icon("plus")}Create order</button>`)}
    <div class="receiving-summary"><article class="summary-chip"><span class="summary-chip-icon">${icon("out")}</span><div><strong>${state.orders.filter((order) => order.status === "Ready to pick").length}</strong><small>Ready to pick</small></div></article><article class="summary-chip"><span class="summary-chip-icon">${icon("box")}</span><div><strong>${state.orders.filter((order) => order.status === "Picking" || order.status === "Packed").length}</strong><small>Being prepared</small></div></article><article class="summary-chip"><span class="summary-chip-icon">${icon("truck")}</span><div><strong>${state.orders.filter((order) => order.status === "Dispatched").length}</strong><small>Dispatched in sample</small></div></article></div>
    <div class="toolbar"><label class="toolbar-search">${icon("search")}<input id="order-search" type="search" value="${escapeHtml(ui.orderQuery)}" placeholder="Search order, customer or PO…" aria-label="Search outbound orders" /></label></div>
    <div class="tabs" role="group" aria-label="Filter orders by status">${filters.map((filter) => `<button class="tab ${ui.orderFilter === filter ? "active" : ""}" aria-pressed="${ui.orderFilter === filter}" data-order-filter="${escapeHtml(filter)}">${filter === "all" ? "All orders" : escapeHtml(filter)} <span class="tab-count">${filter === "all" ? state.orders.length : state.orders.filter((order) => order.status === filter).length}</span></button>`).join("")}</div>
    <section class="panel table-panel"><div class="panel-head"><div><h2 class="panel-title">Outbound orders</h2><p class="panel-subtitle">Customer dispatch queue · values shown in ₹</p></div><span class="eyebrow">${visible.length} ORDERS</span></div><div class="table-wrap"><table><caption class="sr-only">Outbound orders by customer, destination, value, due date, and status</caption><thead><tr><th>Order</th><th>Customer & destination</th><th class="numeric">Lines / units</th><th class="numeric">Value</th><th>Due date</th><th>Status</th><th></th></tr></thead><tbody>${visible.map((order) => `<tr><td><a class="order-id" href="#orders" data-order-detail="${escapeHtml(order.id)}">${escapeHtml(order.id)}</a><div class="primary-cell"><small>${escapeHtml(order.ref)}</small></div></td><td><div class="primary-cell"><strong>${escapeHtml(order.customer)}</strong><small>${escapeHtml(order.destination)}</small></div></td><td class="numeric">${order.lines} lines · ${formatNumber(order.units)} units</td><td class="numeric">${formatINR(order.value)}</td><td>${escapeHtml(order.due)}</td><td>${statusPill(order.status)}</td><td>${order.status === "Dispatched" ? `<button class="table-action" data-order-detail="${escapeHtml(order.id)}">Details</button>` : `<button class="table-action" data-action="order-next" data-id="${escapeHtml(order.id)}">${orderNextLabel(order.status)}</button>`}</td></tr>`).join("") || `<tr><td colspan="7"><div class="empty-state"><span class="empty-icon">${icon("out")}</span><div><h3>No orders in this view</h3><p>Choose another status or add a sample order to the queue.</p></div></div></td></tr>`}</tbody></table></div></section>
    <div class="report-note">${icon("alert")}<span>Orders and status changes are demonstration data stored in this browser only. No carrier booking, customer notification, or ERP update is performed.</span></div>`;
  bindViewEvents();
}

function renderLocations() {
  const zones = ["A", "B", "C", "D"];
  const slots = ["01", "02", "03", "04", "05", "06"];
  const occupied = state.inventory.reduce((map, item) => { const zone = item.bin.slice(0, 1); const bay = item.bin.slice(2, 4); map[`${zone}-${bay}`] = (map[`${zone}-${bay}`] || 0) + item.onHand; return map; }, {});
  const allUnits = Object.values(occupied).reduce((sum, qty) => sum + qty, 0);
  const totalPositions = 24;
  const occupiedPositions = Object.keys(occupied).length;
  const utilization = Math.round((occupiedPositions / totalPositions) * 100);
  view.innerHTML = `${pageHeading("Locations", "Aisle and bay overview for finished panels and distribution products.", `<button class="button button-secondary" data-action="refresh-locations">${icon("refresh")}Refresh view</button>`)}
    <div class="location-layout"><section class="panel"><div class="panel-head"><div><h2 class="panel-title">Sample warehouse · storage map</h2><p class="panel-subtitle">Select a bay to see its sample stock. Rack positions are illustrative.</p></div><span class="eyebrow">4 ZONES</span></div><div class="map-grid"><span class="map-label">ZONE</span>${slots.map((slot) => `<span class="map-label">BAY ${slot}</span>`).join("")}${zones.map((zone) => `<strong class="map-label">${zone}</strong>${slots.map((slot) => { const key = `${zone}-${slot}`; const units = occupied[key] || 0; const cls = units >= 20 ? "full" : units >= 9 ? "medium" : ""; return `<button class="map-bay ${cls}" data-location="${key}" aria-label="Zone ${zone}, bay ${slot}, ${units} sample units"><strong>${key}</strong><small>${units ? `${units} units` : "Empty"}</small></button>`; }).join("")}`).join("")}</div><div class="map-legend"><span><i class="legend-square"></i>Available / light</span><span><i class="legend-square medium"></i>Moderate stock</span><span><i class="legend-square full"></i>Higher stock</span></div></section>
    <div><section class="panel capacity-card"><div class="panel-head"><div><h2 class="panel-title">Storage summary</h2><p class="panel-subtitle">Sample bin occupancy</p></div></div><div class="capacity-total"><div class="donut"><strong class="numeric">${utilization}%</strong></div><div class="capacity-copy"><strong>${occupiedPositions} of ${totalPositions} bays used</strong><small>${formatNumber(allUnits)} units across ${state.inventory.length} SKUs</small></div></div><div class="capacity-breakdown">${zones.map((zone) => { const count = state.inventory.filter((item) => item.bin.startsWith(`${zone}-`)).length; const pct = Math.round((count / Math.max(state.inventory.length, 1)) * 100); return `<div><div class="capacity-row"><span>Zone ${zone} · ${zoneLabel(zone)}</span><strong class="numeric">${count} SKUs</strong></div><div class="progress-track"><svg class="progress-svg" viewBox="0 0 100 4" preserveAspectRatio="none"><rect class="progress-fill" width="${pct}" height="4" /></svg></div></div>`; }).join("")}</div></section><div class="report-note">${icon("map")}<span>Map is a compact overview, not a scale drawing. Confirm aisle and rack access on the warehouse floor.</span></div></div></div>`;
  bindViewEvents();
}

function zoneLabel(zone) { return ({ A: "Panel assembly", B: "Control panels", C: "Solar products", D: "Distribution" })[zone]; }

function renderReports() {
  const activeOrders = state.orders.filter((order) => order.status !== "Dispatched").length;
  const receiptUnits = state.receipts.filter((receipt) => receipt.status === "Received").reduce((sum, receipt) => sum + receipt.units, 0);
  const dispatchedUnits = state.orders.filter((order) => order.status === "Dispatched").reduce((sum, order) => sum + order.units, 0);
  view.innerHTML = `${pageHeading("Reports", "A concise view of stock, receiving, and dispatch activity in this demo workspace.", `<button class="button button-primary" data-action="export-report">${icon("download")}Export report</button>`)}
    <div class="toolbar"><label class="field field-inline"><span class="field-label-sm">FROM</span><input class="input" type="date" value="2026-10-01" aria-label="Report start date" /></label><label class="field field-inline"><span class="field-label-sm">TO</span><input class="input" type="date" value="2026-10-18" aria-label="Report end date" /></label><span class="toolbar-spacer"></span><span class="toolbar-note">Timezone: UTC</span></div>
    <div class="report-grid"><article class="panel report-card"><small>Current stock valuation</small><strong class="numeric">${formatINR(inventoryValue())}</strong><span>Estimated from sample item values</span></article><article class="panel report-card"><small>Received units · sample period</small><strong class="numeric">${formatNumber(receiptUnits)}</strong><span>Posted receipt records in this browser</span></article><article class="panel report-card"><small>Active outbound orders</small><strong class="numeric">${formatNumber(activeOrders)}</strong><span>${formatNumber(dispatchedUnits)} units in dispatched sample orders</span></article></div>
    <section class="panel table-panel"><div class="panel-head"><div><h2 class="panel-title">Stock position by product family</h2><p class="panel-subtitle">Available quantity reflects on-hand less reserved</p></div></div><div class="table-wrap"><table><caption class="sr-only">Stock position totals by product family</caption><thead><tr><th>Product family</th><th class="numeric">SKUs</th><th class="numeric">On hand</th><th class="numeric">Reserved</th><th class="numeric">Available</th><th class="numeric">Est. value</th></tr></thead><tbody>${[...new Set(state.inventory.map((item) => item.family))].map((family) => { const items = state.inventory.filter((item) => item.family === family); const total = (key) => items.reduce((sum, item) => sum + item[key], 0); const value = items.reduce((sum, item) => sum + item.onHand * item.unitValue, 0); return `<tr><td><div class="primary-cell"><strong>${escapeHtml(family)}</strong><small>${items.map((item) => escapeHtml(item.sku)).slice(0, 3).join(" · ")}${items.length > 3 ? ` · +${items.length - 3}` : ""}</small></div></td><td class="numeric">${items.length}</td><td class="numeric">${formatNumber(total("onHand"))}</td><td class="numeric">${formatNumber(total("reserved"))}</td><td class="numeric">${formatNumber(total("onHand") - total("reserved"))}</td><td class="numeric">${formatINR(value)}</td></tr>`; }).join("")}</tbody></table></div></section>
    <div class="report-note">${icon("alert")}<span>Report dates are shown in DD-MM-YYYY in the operations tables. Summary totals use the current sample records; the date range is a display control in this prototype.</span></div>`;
  bindViewEvents();
}

function renderSettings() {
  view.innerHTML = `${pageHeading("Workspace settings", "Review the site details and operating preferences for this browser demo.")}
    <div class="settings-layout"><section class="panel"><form id="settings-form" autocomplete="off"><div class="settings-section"><h2>Facility profile</h2><p>Sample site details used in this browser demo.</p><div class="form-grid"><div class="field"><label for="warehouse-name">Facility name</label><input id="warehouse-name" name="warehouseName" required maxlength="60" value="${escapeHtml(state.settings.warehouseName)}" /></div><div class="field"><label for="timezone">Time zone</label><select id="timezone" name="timezone"><option value="UTC">Coordinated Universal Time (UTC)</option></select></div><div class="field field-full"><label for="warehouse-address">Facility description</label><textarea id="warehouse-address" name="address" maxlength="180">${escapeHtml(state.settings.address)}</textarea><small>No verified site address is configured in this sample workspace.</small></div></div></div><div class="settings-section"><h2>Inventory controls</h2><p>Set the workspace's default threshold for stock review.</p><div class="form-grid"><div class="field"><label for="low-threshold">Default low-stock threshold</label><input id="low-threshold" name="lowStockThreshold" type="number" min="0" max="99999" value="${escapeHtml(state.settings.lowStockThreshold)}" /><small>Individual item reorder points remain on each SKU.</small></div><div class="field"><label for="currency">Display currency</label><select id="currency" name="currency"><option value="INR · ₹">Indian Rupee (₹)</option></select></div></div></div><div class="settings-actions"><button class="button button-primary" type="submit">Save preferences</button></div></form></section>
    <aside class="panel settings-aside"><h3>Workspace status</h3><div class="status-list"><div class="setting-status"><span class="shift-dot shift-dot-emerald"></span>Browser demo active</div><div class="setting-status"><span class="shift-dot shift-dot-amber"></span>Backend connection not configured</div><div class="setting-status"><span class="shift-dot shift-dot-dim"></span>Authentication not configured</div></div><div class="report-note report-note-spaced">${icon("alert")}<span>This repository contains a static site capture and no warehouse API. Records in this prototype are local sample data.</span></div></aside></div>`;
  bindViewEvents();
}

function bindViewEvents() {
  const search = document.querySelector("#inventory-search");
  if (search) search.addEventListener("input", () => { ui.inventoryQuery = search.value; ui.inventoryPage = 1; renderInventory(); const next = document.querySelector("#inventory-search"); next?.focus(); next?.setSelectionRange(ui.inventoryQuery.length, ui.inventoryQuery.length); });
  const filter = document.querySelector("#inventory-status");
  if (filter) filter.addEventListener("change", () => { ui.inventoryStatus = filter.value; ui.inventoryPage = 1; renderInventory(); });
  const orderSearch = document.querySelector("#order-search");
  if (orderSearch) orderSearch.addEventListener("input", () => { ui.orderQuery = orderSearch.value; renderOrders(); const next = document.querySelector("#order-search"); next?.focus(); next?.setSelectionRange(ui.orderQuery.length, ui.orderQuery.length); });
  const receiptSearch = document.querySelector("#receipt-search");
  if (receiptSearch) receiptSearch.addEventListener("input", () => { ui.receiptQuery = receiptSearch.value; renderReceiving(); const next = document.querySelector("#receipt-search"); next?.focus(); next?.setSelectionRange(ui.receiptQuery.length, ui.receiptQuery.length); });
  const settingsForm = document.querySelector("#settings-form");
  if (settingsForm) {
    settingsForm.addEventListener("input", () => { ui.settingsDirty = true; });
    settingsForm.addEventListener("change", () => { ui.settingsDirty = true; });
    settingsForm.addEventListener("submit", saveSettings);
  }
}

function navigate(route, preserveSearch = false) {
  const nextRoute = ROUTES.includes(route) ? route : "dashboard";
  if (ui.settingsDirty && nextRoute !== ui.route) {
    if (!window.confirm("Discard unsaved workspace settings and leave this page?")) return false;
    ui.settingsDirty = false;
  } else if (ui.settingsDirty && nextRoute === ui.route) {
    closeMobileNav();
    return true;
  }
  if (!preserveSearch) clearGlobalSearchState();
  ui.route = nextRoute;
  if (location.hash !== `#${ui.route}`) history.pushState(null, "", `#${ui.route}`);
  render();
  closeMobileNav();
  return true;
}

function clearGlobalSearchState() {
  ui.inventoryQuery = "";
  ui.orderQuery = "";
  ui.receiptQuery = "";
  document.querySelector("#global-search").value = "";
}

function toast(title, detail = "", kind = "success") {
  const node = document.createElement("div");
  node.className = `toast ${kind === "warning" ? "toast-warning" : ""}`;
  node.innerHTML = `${icon(kind === "warning" ? "alert" : "check")}<div><strong>${escapeHtml(title)}</strong>${detail ? `<span>${escapeHtml(detail)}</span>` : ""}</div>`;
  document.querySelector("#toast-region").append(node);
  window.setTimeout(() => node.remove(), 4200);
}

function openModal(title, description, fields, submitLabel, formName, initialFocus = "") {
  ui.modalReturnFocus = document.activeElement;
  modalRoot.innerHTML = `<div class="modal-backdrop" data-action="backdrop-close"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby="modal-description"><div class="modal-head"><div><h2 id="modal-title">${escapeHtml(title)}</h2><p id="modal-description">${escapeHtml(description)}</p></div><button class="icon-button" aria-label="Close dialog" data-action="close-modal">${icon("close")}</button></div><form class="modal-form" data-form="${escapeHtml(formName)}" novalidate><p class="form-error-summary" role="alert" aria-live="assertive" hidden></p><div class="modal-body">${fields}</div><div class="modal-footer"><button type="button" class="button button-secondary" data-action="close-modal">Cancel</button><button type="submit" class="button button-primary">${escapeHtml(submitLabel)}</button></div></form></section></div>`;
  modalRoot.querySelector(initialFocus || "input, select, button")?.focus();
}

function closeModal() {
  modalRoot.innerHTML = "";
  if (ui.modalReturnFocus && document.contains(ui.modalReturnFocus)) ui.modalReturnFocus.focus();
}

function inputField(label, name, options = {}) {
  const id = `field-${name}`;
  const type = options.type || "text";
  const required = options.required === false ? "" : "required";
  const value = options.value === undefined ? "" : `value="${escapeHtml(options.value)}"`;
  const hint = options.hint ? `<small class="field-hint">${escapeHtml(options.hint)}</small>` : "";
  const inputMode = type === "number" ? `inputmode="numeric"` : "";
  return `<div class="field"><label for="${id}">${escapeHtml(label)}${required ? ` <span class="required">*</span>` : ""}</label><input id="${id}" name="${escapeHtml(name)}" aria-describedby="error-${escapeHtml(name)}" autocomplete="${escapeHtml(options.autocomplete || "off")}" type="${type}" ${inputMode} ${value} ${required} ${options.min !== undefined ? `min="${options.min}"` : ""} ${options.step !== undefined ? `step="${options.step}"` : ""} ${options.maxLength ? `maxlength="${options.maxLength}"` : ""} /><small class="field-error" id="error-${escapeHtml(name)}" data-error-for="${escapeHtml(name)}">${hint}</small></div>`;
}

function selectField(label, name, options, selected = "") {
  return `<div class="field"><label for="field-${name}">${escapeHtml(label)} <span class="required">*</span></label><select id="field-${name}" name="${escapeHtml(name)}" aria-describedby="error-${escapeHtml(name)}" autocomplete="off" required>${options.map((option) => `<option value="${escapeHtml(option.value)}" ${option.value === selected ? "selected" : ""}>${escapeHtml(option.label)}</option>`).join("")}</select><small class="field-error" id="error-${escapeHtml(name)}" data-error-for="${escapeHtml(name)}"></small></div>`;
}

function openReceiptModal() {
  const productOptions = state.inventory.map((item) => ({ value: item.sku, label: `${item.sku} · ${item.name}` }));
  openModal("Record stock receipt", "Add a sample delivery to the sample receiving log.", `<div class="form-grid">${inputField("Supplier name", "supplier", { maxLength: 80 })}${inputField("Purchase order reference", "reference", { maxLength: 40 })}${selectField("Product received", "sku", productOptions, productOptions[0]?.value)}${inputField("Quantity received", "quantity", { type: "number", min: 1, step: 1 })}${inputField("Receiving dock", "dock", { value: "Dock 01", maxLength: 30 })}${inputField("Date received", "eta", { type: "date", value: "2026-10-18" })}</div><div class="report-note">${icon("alert")}<span>Saving updates only this local demonstration workspace.</span></div>`, "Save receipt", "create-receipt", "#field-supplier");
}

function openCompleteReceiptModal(receiptId) {
  const receipt = state.receipts.find((item) => item.id === receiptId);
  if (!receipt) return;
  const lines = (receipt.lines || []).map((line) => {
    const item = productBySku(line.sku);
    return `<div class="capacity-row receipt-modal-line"><span>${escapeHtml(line.sku)} · ${escapeHtml(item?.name || "Unmapped sample item")}</span><strong class="numeric">${formatNumber(line.quantity)} units</strong></div>`;
  }).join("");
  openModal(`Complete receipt · ${receipt.id}`, `${receipt.supplier} · ${receipt.reference} · ${receipt.dock}`, `<div><p class="modal-intro">Confirm the sample line quantities below before posting this receipt.</p>${lines || `<div class="report-note">${icon("alert")}<span>This older sample receipt has no line-level quantities. Create a new receipt to record item quantities.</span></div>`}</div><input type="hidden" name="receiptId" value="${escapeHtml(receipt.id)}" /><div class="report-note">${icon("alert")}<span>Posting updates on-hand quantities in this browser demo only.</span></div>`, "Post receipt", "complete-receipt", ".modal-head [data-action='close-modal']");
  if (!receipt.lines?.length) modalRoot.querySelector(".modal-form button[type='submit']").disabled = true;
}

function openItemModal() {
  const families = ["Low voltage panels", "Solar panels", "Distribution & protection"];
  openModal("Add inventory item", "Create a sample SKU to explore the inventory workspace.", `<div class="form-grid">${inputField("SKU", "sku", { maxLength: 30 })}${inputField("Product name", "name", { maxLength: 80 })}${selectField("Product family", "family", families.map((value) => ({ value, label: value })), families[0])}${inputField("Bin location", "bin", { value: "A-01-01", maxLength: 20 })}${inputField("Opening quantity", "onHand", { type: "number", min: 0, step: 1 })}${inputField("Reorder point", "reorder", { type: "number", min: 0, step: 1, value: "5" })}${inputField("Estimated unit value (₹)", "unitValue", { type: "number", min: 0, step: 100 })}</div><div class="report-note">${icon("alert")}<span>Do not enter real customer, supplier, or financial records in this demo.</span></div>`, "Add sample item", "create-item", "#field-sku");
}

function openAdjustModal(sku) {
  const item = productBySku(sku);
  if (!item) return;
  openModal("Reconcile on-hand count", `${item.sku} · ${item.name} · ${item.bin}`, `<div class="form-grid">${inputField("Counted quantity", "quantity", { type: "number", min: 0, step: 1, value: String(item.onHand) })}${inputField("Count note", "note", { required: false, maxLength: 100, value: "Cycle count" })}</div><div class="report-note">${icon("alert")}<span>Reconciliation updates this sample SKU in browser storage. Verify against a physical count.</span></div><input type="hidden" name="sku" value="${escapeHtml(item.sku)}" />`, "Save count", "adjust-stock", "#field-quantity");
}

function openOrderModal() {
  const customers = ["Sample Customer A", "Sample Customer B", "Sample Customer C", "Sample Customer D"];
  openModal("Create outbound order", "Add a sample order to the dispatch queue.", `<div class="form-grid">${selectField("Customer", "customer", customers.map((value) => ({ value, label: value })), customers[0])}${inputField("Customer PO reference", "ref", { maxLength: 40 })}${inputField("Destination city", "destination", { value: "Regional Distribution Hub A", maxLength: 80 })}${inputField("Number of lines", "lines", { type: "number", min: 1, step: 1, value: "1" })}${inputField("Total units", "units", { type: "number", min: 1, step: 1 })}${inputField("Order value (₹)", "value", { type: "number", min: 0, step: 100 })}${inputField("Due date", "due", { type: "date", value: "2026-10-20" })}</div><div class="report-note">${icon("alert")}<span>This sample order is not transmitted to a customer, ERP, or carrier.</span></div>`, "Add order", "create-order", "#field-ref");
}

function formValues(form) { return Object.fromEntries(new FormData(form).entries()); }
function formatSampleDate(input) {
  if (!input) return "18-10-2026";
  const [year, month, day] = input.split("-");
  return `${day}-${month}-${year}`;
}

function nextRecordId(prefix, records) {
  const currentMax = records.reduce((max, record) => {
    const match = new RegExp(`^${prefix}-(\\d+)$`).exec(record.id || "");
    return match ? Math.max(max, Number(match[1])) : max;
  }, 0);
  return `${prefix}-${String(currentMax + 1).padStart(5, "0")}`;
}

function validateDemoForm(form, data) {
  const errors = {};
  for (const control of [...form.elements]) {
    if (!control.name || !control.required) continue;
    const label = form.querySelector(`label[for="${CSS.escape(control.id)}"]`)?.textContent.replace("*", "").trim() || control.name;
    if (!String(control.value || "").trim()) errors[control.name] = `${label} is required.`;
  }
  const requireText = (name, label) => { if (!String(data[name] || "").trim()) errors[name] = `${label} cannot be blank.`; };
  const requireWholeNumber = (name, label, minimum = 0) => {
    const value = Number(data[name]);
    if (!Number.isSafeInteger(value) || value < minimum) errors[name] = `${label} must be a whole number of ${minimum} or more.`;
  };

  if (form.dataset.form === "create-receipt") {
    requireText("supplier", "Supplier name"); requireText("reference", "Purchase order reference"); requireText("dock", "Receiving dock");
    if (!productBySku(data.sku)) errors.sku = "Choose a product from this sample inventory.";
    requireWholeNumber("quantity", "Quantity received", 1);
    const item = productBySku(data.sku);
    if (item && Number.isSafeInteger(Number(data.quantity)) && !Number.isSafeInteger(item.onHand + Number(data.quantity))) errors.quantity = "This quantity exceeds the supported sample count range.";
  } else if (form.dataset.form === "create-item") {
    const sku = String(data.sku || "").trim().toUpperCase();
    if (!sku) errors.sku = "SKU cannot be blank.";
    else if (!/^[A-Z0-9]+(?:[-_][A-Z0-9]+)*$/.test(sku)) errors.sku = "Use letters and numbers separated by hyphens or underscores.";
    else if (state.inventory.some((item) => item.sku.toUpperCase() === sku)) errors.sku = "This SKU already exists. Choose a unique SKU.";
    requireText("name", "Product name"); requireText("bin", "Bin location");
    requireWholeNumber("onHand", "Opening quantity"); requireWholeNumber("reorder", "Reorder point"); requireWholeNumber("unitValue", "Estimated unit value");
  } else if (form.dataset.form === "adjust-stock") {
    requireWholeNumber("quantity", "Counted quantity");
    if (!productBySku(data.sku)) errors.sku = "This sample SKU is no longer available. Close the dialog and reopen the count.";
  } else if (form.dataset.form === "create-order") {
    requireText("ref", "Customer PO reference"); requireText("destination", "Destination city");
    requireWholeNumber("lines", "Number of lines", 1); requireWholeNumber("units", "Total units", 1); requireWholeNumber("value", "Order value");
  }

  form.querySelectorAll("[data-error-for]").forEach((message) => {
    const field = message.dataset.errorFor;
    const control = form.elements.namedItem(field);
    message.textContent = errors[field] || "";
    if (control) {
      if (errors[field]) control.setAttribute("aria-invalid", "true");
      else control.removeAttribute("aria-invalid");
    }
  });
  const summary = form.querySelector(".form-error-summary");
  if (Object.keys(errors).length) {
    summary.textContent = "Review the highlighted fields, then save the sample record again.";
    summary.hidden = false;
    form.querySelector('[aria-invalid="true"]')?.focus();
    return false;
  }
  summary.textContent = "";
  summary.hidden = true;
  return true;
}

function handleModalSubmit(event) {
  const form = event.target.closest("form[data-form]");
  if (!form) return;
  event.preventDefault();
  const data = formValues(form);
  if (!validateDemoForm(form, data)) return;
  if (form.dataset.form === "create-receipt") {
    const item = productBySku(data.sku);
    const quantity = Number(data.quantity);
    if (!item || !Number.isSafeInteger(quantity) || quantity < 1) return toast("Check the receipt details", "Enter a valid quantity and product.", "warning");
    const id = nextRecordId("GRN", state.receipts);
    const receipt = { id, supplier: data.supplier.trim(), reference: data.reference.trim(), eta: formatSampleDate(data.eta), items: 1, units: quantity, lines: [{ sku: item.sku, quantity }], status: "Received", dock: data.dock.trim() };
    state.receipts.unshift(receipt);
    item.onHand += quantity;
    state.movements.unshift({ type: "in", title: `Receipt posted · ${id}`, detail: `${receipt.supplier} · ${formatNumber(quantity)} units recorded`, time: timeString() });
    saveState(); closeModal(); clearGlobalSearchState(); ui.route = "receiving"; render(); toast("Receipt added to demo", `${formatNumber(quantity)} ${item.name} units were added in this browser.`);
  } else if (form.dataset.form === "create-item") {
    const sku = data.sku.trim().toUpperCase();
    if (state.inventory.some((item) => item.sku.toUpperCase() === sku)) return toast("SKU already exists", "Use a unique SKU for this sample item.", "warning");
    const item = { sku, name: data.name.trim(), family: data.family, bin: data.bin.trim().toUpperCase(), onHand: Number(data.onHand), reserved: 0, reorder: Number(data.reorder), unitValue: Number(data.unitValue), unit: "unit" };
    state.inventory.push(item); state.movements.unshift({ type: "check", title: `Inventory item added · ${sku}`, detail: `${item.name} · opening quantity ${formatNumber(item.onHand)}`, time: timeString() });
    saveState(); closeModal(); clearGlobalSearchState(); ui.route = "inventory"; ui.inventoryStatus = "all"; render(); toast("Sample item created", `${sku} was added to this browser demo.`);
  } else if (form.dataset.form === "adjust-stock") {
    const item = productBySku(data.sku); const quantity = Number(data.quantity);
    if (!item || !Number.isSafeInteger(quantity) || quantity < 0) return toast("Check the counted quantity", "Use a whole number of zero or more.", "warning");
    const difference = quantity - item.onHand; item.onHand = quantity;
    state.movements.unshift({ type: "check", title: `Count reconciled · ${item.sku}`, detail: `${difference >= 0 ? "+" : ""}${formatNumber(difference)} units · ${data.note.trim() || "Count update"}`, time: timeString() });
    saveState(); closeModal(); render(); toast("Count updated in demo", `${item.sku} is now at ${formatNumber(quantity)} units in this browser.`);
  } else if (form.dataset.form === "create-order") {
    const order = { id: nextRecordId("SO", state.orders), customer: data.customer, destination: data.destination.trim(), lines: Number(data.lines), units: Number(data.units), value: Number(data.value), due: formatSampleDate(data.due), status: "Ready to pick", ref: data.ref.trim() };
    state.orders.unshift(order); state.movements.unshift({ type: "out", title: `Order added · ${order.id}`, detail: `${order.customer} · ${formatNumber(order.units)} units in queue`, time: timeString() });
    saveState(); closeModal(); clearGlobalSearchState(); ui.route = "orders"; ui.orderFilter = "all"; render(); toast("Order added to demo queue", `${order.id} is ready to pick in this browser.`);
  } else if (form.dataset.form === "complete-receipt") {
    const receipt = state.receipts.find((item) => item.id === data.receiptId);
    if (!receipt || receipt.status !== "In progress" || !receipt.lines?.length) return toast("Receipt is not ready to post", "Reopen the receiving list and review its current status.", "warning");
    for (const line of receipt.lines) {
      const item = productBySku(line.sku);
      if (item) item.onHand += line.quantity;
    }
    receipt.status = "Received";
    state.movements.unshift({ type: "in", title: `Receipt posted · ${receipt.id}`, detail: `${receipt.supplier} · ${formatNumber(receipt.units)} units put away`, time: timeString() });
    saveState(); closeModal(); ui.route = "receiving"; render(); toast("Receipt posted in demo", `${formatNumber(receipt.units)} units were added to this browser's sample stock.`);
  }
}

function saveSettings(event) {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  const values = formValues(event.currentTarget);
  state.settings = { ...state.settings, ...values, lowStockThreshold: Number(values.lowStockThreshold) };
  saveState(); ui.settingsDirty = false; updateChrome(); toast("Preferences saved", "Settings were saved in this browser demo.");
}

function advanceOrder(id) {
  const order = state.orders.find((item) => item.id === id);
  if (!order || order.status === "Dispatched") return;
  if (order.status === "Packed" && !window.confirm(`Record ${order.id} as dispatched in this browser demo? This does not book a carrier or notify the customer.`)) return;
  const next = ({ "Ready to pick": "Picking", "Picking": "Packed", "Packed": "Dispatched" })[order.status];
  order.status = next;
  state.movements.unshift({ type: "out", title: `Order ${next.toLocaleLowerCase()} · ${order.id}`, detail: `${order.customer} · ${formatNumber(order.units)} units`, time: timeString() });
  saveState(); render();
  const label = next === "Dispatched" ? "Dispatch recorded" : `${next} status recorded`;
  toast(`${label} in demo`, `${order.id} was updated in this browser only.`);
}

function showOrderDetail(id) {
  const order = state.orders.find((item) => item.id === id);
  if (!order) return;
  openModal(`${order.id} · ${order.customer}`, `Purchase reference ${order.ref} · ${order.destination}`, `<div class="report-grid report-grid-dialog"><article class="panel report-card"><small>Order status</small><strong class="dialog-strong">${escapeHtml(order.status)}</strong><span>Due ${escapeHtml(order.due)}</span></article><article class="panel report-card"><small>Order value</small><strong class="dialog-strong numeric">${formatINR(order.value)}</strong><span>${formatNumber(order.units)} units · ${order.lines} lines</span></article></div><p class="dialog-footnote">Sample order detail. This prototype does not include the source system's actual customer line items.</p>`, "Close", "order-detail", ".modal-head [data-action='close-modal']");
  modalRoot.querySelector(".modal-form")?.addEventListener("submit", (event) => { event.preventDefault(); closeModal(); });
}

function showReceiptDetail(id) {
  const receipt = state.receipts.find((item) => item.id === id);
  if (!receipt) return;
  openModal(`${receipt.id} · ${receipt.supplier}`, `Purchase reference ${receipt.reference} · ${receipt.dock}`, `<div class="report-grid report-grid-dialog"><article class="panel report-card"><small>Receipt status</small><strong class="dialog-strong">${escapeHtml(receipt.status)}</strong><span>Recorded ${escapeHtml(receipt.eta)}</span></article><article class="panel report-card"><small>Recorded quantity</small><strong class="dialog-strong numeric">${formatNumber(receipt.units)} units</strong><span>${receipt.items} product lines</span></article></div><p class="dialog-footnote">This is a sample receiving record stored in the current browser.</p>`, "Close", "receipt-detail", ".modal-head [data-action='close-modal']");
  modalRoot.querySelector(".modal-form")?.addEventListener("submit", (event) => { event.preventDefault(); closeModal(); });
}

function handleAction(action, element) {
  if (action === "toggle-nav") setMobileNav(!document.querySelector("#sidebar").classList.contains("open"));
  if (action === "close-nav") closeMobileNav();
  if (action === "new-receipt") openReceiptModal();
  if (action === "new-item") openItemModal();
  if (action === "new-order") openOrderModal();
  if (action === "close-modal") closeModal();
  if (action === "adjust-stock") openAdjustModal(element.dataset.sku);
  if (action === "order-next") advanceOrder(element.dataset.id);
  if (action === "receive-now") {
    const receipt = state.receipts.find((item) => item.id === element.dataset.id);
    if (!receipt) return;
    if (receipt.status === "Awaiting") { receipt.status = "In progress"; receipt.dock = receipt.dock || "Dock 01"; saveState(); render(); toast("Receipt started in demo", `${receipt.id} is now in progress.`); }
  }
  if (action === "complete-receipt") {
    openCompleteReceiptModal(element.dataset.id);
  }
  if (action === "receipt-detail") showReceiptDetail(element.dataset.id);
  if (action === "export-inventory") exportCsv("vanguard-demo-inventory.csv", ["SKU", "Product", "Family", "Bin", "On hand", "Reserved", "Reorder point", "Status", "Estimated unit value INR"], state.inventory.map((item) => [item.sku, item.name, item.family, item.bin, item.onHand, item.reserved, item.reorder, getStockStatus(item), item.unitValue]));
  if (action === "export-orders") exportCsv("vanguard-demo-orders.csv", ["Order", "Customer", "Destination", "PO reference", "Lines", "Units", "Value INR", "Due", "Status"], state.orders.map((order) => [order.id, order.customer, order.destination, order.ref, order.lines, order.units, order.value, order.due, order.status]));
  if (action === "export-report") exportCsv("vanguard-demo-stock-report.csv", ["Family", "SKUs", "On hand", "Reserved", "Available", "Estimated value INR"], [...new Set(state.inventory.map((item) => item.family))].map((family) => { const items = state.inventory.filter((item) => item.family === family); const onHand = items.reduce((sum, item) => sum + item.onHand, 0); const reserved = items.reduce((sum, item) => sum + item.reserved, 0); return [family, items.length, onHand, reserved, onHand - reserved, items.reduce((sum, item) => sum + item.onHand * item.unitValue, 0)]; }));
  if (action === "notifications") toggleNotifications();
  if (action === "profile-menu") toast("Signed in as Arjun Sharma", "This sample profile is not connected to authentication.", "warning");
  if (action === "reset-demo") resetDemo();
  if (action === "refresh-locations") { renderLocations(); toast("Location view refreshed", "Updated from the current browser demo records."); }
  if (action === "backdrop-close") closeModal();
}

function setMobileNav(open) {
  const sidebar = document.querySelector("#sidebar");
  const toggle = document.querySelector(".menu-toggle");
  sidebar.classList.toggle("open", open);
  document.querySelector("#mobile-backdrop").classList.toggle("visible", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  if (open) requestAnimationFrame(() => {
    if (sidebar.classList.contains("open")) (sidebar.querySelector(".nav-link.active") || sidebar.querySelector(".nav-link"))?.focus();
  });
}
function closeMobileNav() {
  const sidebar = document.querySelector("#sidebar");
  const restoreFocus = sidebar.contains(document.activeElement);
  setMobileNav(false);
  if (restoreFocus) document.querySelector(".menu-toggle").focus();
}

function exportCsv(fileName, headers, rows) {
  const escapeCell = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;
  const content = [headers, ...rows].map((row) => row.map(escapeCell).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\ufeff", content], { type: "text/csv;charset=utf-8" }));
  const anchor = document.createElement("a"); anchor.href = url; anchor.download = fileName; anchor.click(); URL.revokeObjectURL(url);
  toast("CSV prepared", `${fileName} contains this browser's sample records.`);
}

function toggleNotifications() {
  const existing = document.querySelector(".popover");
  if (existing) return existing.remove();
  const items = lowStockItems().slice(0, 3);
  const popover = document.createElement("section");
  popover.className = "popover"; popover.setAttribute("aria-label", "Operational alerts");
  popover.innerHTML = `<h3>Operational attention</h3>${items.map((item) => `<div class="popover-item"><span class="alert-severity ${item.onHand <= 2 ? "critical" : ""}"></span><div><strong>${escapeHtml(item.name)}</strong><small>${formatNumber(item.onHand)} on hand · reorder at ${formatNumber(item.reorder)}</small></div></div>`).join("") || `<div class="popover-item">No stock exceptions in this sample.</div>`}<a class="text-link popover-link" href="#inventory" data-shortcut="inventory">Review inventory ${icon("arrow")}</a>`;
  document.body.append(popover);
}

function resetDemo() {
  if (!window.confirm("Reset all changes in this browser demo and restore the original sample data?")) return;
  state.inventory = clone(seedInventory); state.orders = clone(seedOrders); state.receipts = clone(seedReceipts); state.movements = clone(seedMovements); state.settings = clone(seedSettings);
  saveState(); ui.settingsDirty = false; document.querySelector(".popover")?.remove(); ui.inventoryQuery = ""; ui.inventoryStatus = "all"; ui.inventoryPage = 1; ui.orderQuery = ""; ui.orderFilter = "all"; ui.receiptQuery = ""; ui.receiptFilter = "all"; document.querySelector("#global-search").value = ""; render(); toast("Demo workspace reset", "Original sample records are restored in this browser.");
}

function timeString() {
  return new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
}

function updateClock() {
  const now = new Date();
  const hour = Number(new Intl.DateTimeFormat("en-US", { timeZone: "UTC", hour: "numeric", hour12: false }).format(now));
  const shiftStatus = document.querySelector("#shift-status");
  if (shiftStatus) shiftStatus.textContent = hour >= 8 && hour < 17 ? "Day shift active" : hour < 8 ? "Before day shift" : "After day shift";
  const shiftTag = document.querySelector("#shift-tag");
  if (shiftTag) shiftTag.textContent = hour >= 8 && hour < 17 ? "LIVE" : "OFF";
  const shiftDot = document.querySelector(".shift-card .shift-dot");
  if (shiftDot) {
    shiftDot.classList.toggle("is-active", hour >= 8 && hour < 17);
    shiftDot.classList.toggle("is-off", !(hour >= 8 && hour < 17));
  }
  const greeting = document.querySelector("#dashboard-greeting");
  if (greeting) greeting.textContent = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  document.querySelector("#clock").textContent = `${new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", hour: "2-digit", minute: "2-digit", hour12: false }).format(now)} UTC`;
  document.querySelector("#clock-date").textContent = new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", day: "2-digit", month: "short" }).format(now);
}

document.addEventListener("click", (event) => {
  const actionTarget = event.target.closest("[data-action]");
  if (actionTarget && (actionTarget.dataset.action !== "backdrop-close" || event.target === actionTarget)) handleAction(actionTarget.dataset.action, actionTarget);

  const routeLink = event.target.closest("a[data-route]");
  const modifiedClick = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
  if (routeLink && !modifiedClick) { event.preventDefault(); navigate(routeLink.dataset.route); return; }
  const shortcut = event.target.closest("[data-shortcut]");
  if (shortcut && !modifiedClick) { event.preventDefault(); document.querySelector(".popover")?.remove(); if (!navigate(shortcut.dataset.shortcut)) return; if (shortcut.dataset.shortcut === "inventory") { ui.inventoryStatus = "low"; renderInventory(); document.querySelector("#inventory-status").value = "low"; } return; }
  const sort = event.target.closest("[data-sort]");
  if (sort) { const key = sort.dataset.sort; ui.sortDirection = ui.inventorySort === key ? ui.sortDirection * -1 : 1; ui.inventorySort = key; renderInventory(); return; }
  const page = event.target.closest("[data-page]");
  if (page && !page.disabled) { ui.inventoryPage = Number(page.dataset.page); renderInventory(); return; }
  const locationButton = event.target.closest("[data-location]");
  if (locationButton) { const location = locationButton.dataset.location; const items = state.inventory.filter((item) => item.bin.startsWith(`${location.slice(0, 1)}-${location.slice(2)}-`)); const detail = items.length ? items.map((item) => `${item.sku} · ${formatNumber(item.onHand)} units`).join("; ") : "No sample SKU is assigned to this bay."; toast(`Zone ${location.slice(0, 1)} · bay ${location.slice(2)}`, detail); return; }
  const orderDetail = event.target.closest("[data-order-detail]");
  if (orderDetail && !modifiedClick) { event.preventDefault(); showOrderDetail(orderDetail.dataset.orderDetail); return; }
  const orderFilter = event.target.closest("[data-order-filter]");
  if (orderFilter) { ui.orderFilter = orderFilter.dataset.orderFilter; renderOrders(); return; }
  const receiptFilter = event.target.closest("[data-receipt-filter]");
  if (receiptFilter) { ui.receiptFilter = receiptFilter.dataset.receiptFilter; renderReceiving(); return; }
  if (!event.target.closest(".popover") && !event.target.closest("[data-action='notifications']")) document.querySelector(".popover")?.remove();
});

document.addEventListener("submit", handleModalSubmit);
document.addEventListener("click", (event) => {
  if (event.target.id === "mobile-backdrop") closeMobileNav();
});
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); document.querySelector("#global-search").focus(); }
  const mobileSidebar = document.querySelector("#sidebar");
  const menuToggle = document.querySelector(".menu-toggle");
  if (event.key === "Tab" && mobileSidebar.classList.contains("open") && window.matchMedia("(max-width: 900px)").matches) {
    const firstLink = mobileSidebar.querySelector(".nav-link.active") || mobileSidebar.querySelector(".nav-link");
    if (!event.shiftKey && document.activeElement === menuToggle) { event.preventDefault(); firstLink?.focus(); }
    else if (event.shiftKey && document.activeElement === firstLink) { event.preventDefault(); menuToggle.focus(); }
  }
  if (event.key === "Escape") { if (modalRoot.firstElementChild) closeModal(); else { closeMobileNav(); document.querySelector(".popover")?.remove(); } }
  const modal = modalRoot.querySelector("[role='dialog']");
  if (modal && event.key === "Tab") {
    const focusables = [...modal.querySelectorAll("button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex]:not([tabindex='-1'])")];
    const first = focusables[0]; const last = focusables.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
  }
});
function syncRouteFromLocation() {
  const requested = location.hash.slice(1) || "dashboard";
  if (!ROUTES.includes(requested)) return;
  if (requested === ui.route) return;
  if (ui.settingsDirty && !window.confirm("Discard unsaved workspace settings and leave this page?")) {
    history.pushState(null, "", `#${ui.route}`);
    return;
  }
  ui.settingsDirty = false;
  clearGlobalSearchState();
  ui.route = requested;
  render();
}
window.addEventListener("hashchange", syncRouteFromLocation);
window.addEventListener("popstate", syncRouteFromLocation);
window.addEventListener("beforeunload", (event) => { if (ui.settingsDirty) { event.preventDefault(); event.returnValue = ""; } });
document.querySelector("#global-search").addEventListener("input", (event) => {
  if (ui.settingsDirty) return;
  const query = event.currentTarget.value.trim();
  const normalized = query.toLocaleLowerCase("en-IN");
  if (!query) {
    if (ui.route === "inventory") { ui.inventoryQuery = ""; ui.inventoryPage = 1; renderInventory(); }
    else if (ui.route === "orders") { ui.orderQuery = ""; renderOrders(); }
    else if (ui.route === "receiving") { ui.receiptQuery = ""; renderReceiving(); }
    return;
  }
  const orderMatch = state.orders.some((order) => [order.id, order.customer, order.destination, order.ref].some((value) => value.toLocaleLowerCase("en-IN").includes(normalized)));
  const receiptMatch = state.receipts.some((receipt) => [receipt.id, receipt.supplier, receipt.reference, receipt.dock].some((value) => value.toLocaleLowerCase("en-IN").includes(normalized)));
  const receiptPrefix = /^(grn-|po-66)/i.test(query);
  if (receiptMatch && (receiptPrefix || !orderMatch)) {
    ui.receiptQuery = query; ui.receiptFilter = "all";
    if (ui.route !== "receiving") navigate("receiving", true); else renderReceiving();
  } else if (orderMatch || /^(so-|po-ase|po-nis|po-spp|po-kpc|po-pew|po-hgr|po-ne)/i.test(query)) {
    ui.orderQuery = query; ui.orderFilter = "all";
    if (ui.route !== "orders") navigate("orders", true); else renderOrders();
  } else {
    ui.inventoryQuery = query; ui.inventoryStatus = "all"; ui.inventoryPage = 1;
    if (ui.route !== "inventory") navigate("inventory", true); else renderInventory();
  }
});
document.querySelector("#global-search").addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  if (ui.settingsDirty) {
    if (window.confirm("Discard unsaved workspace settings and search?")) { ui.settingsDirty = false; event.currentTarget.dispatchEvent(new Event("input", { bubbles: true })); }
    else event.currentTarget.value = "";
  } else if (ui.route === "inventory") document.querySelector("#inventory-search")?.focus();
});

if (ROUTES.includes(location.hash.slice(1))) ui.route = location.hash.slice(1);
render(); updateClock(); window.setInterval(updateClock, 30_000);
