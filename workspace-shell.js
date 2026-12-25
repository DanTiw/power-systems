export const workspaceShell = String.raw`

    <a class="skip-link" href="#app-view">Skip to main content</a>
    <svg class="icon-library" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <symbol id="i-grid" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></symbol>
      <symbol id="i-box" viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="M3 8v9l9 5 9-5V8M12 13v9M7.5 5.5l9 5"/></symbol>
      <symbol id="i-in" viewBox="0 0 24 24"><path d="M12 16V3m0 0L7 8m5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></symbol>
      <symbol id="i-out" viewBox="0 0 24 24"><path d="M12 3v13m0 0 5-5m-5 5-5-5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></symbol>
      <symbol id="i-map" viewBox="0 0 24 24"><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15m6-12v15"/></symbol>
      <symbol id="i-chart" viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 6-7"/></symbol>
      <symbol id="i-settings" viewBox="0 0 24 24"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/><path d="m19.4 15 .1.1 1.1.9-1.4 2.4-1.4-.6a7.8 7.8 0 0 1-1.5.9l-.2 1.6h-2.8l-.2-1.6a7.8 7.8 0 0 1-1.5-.9l-1.4.6-1.4-2.4 1.2-.9a7.3 7.3 0 0 1 0-1.8l-1.2-.9 1.4-2.4 1.4.6a7.8 7.8 0 0 1 1.5-.9l.2-1.6h2.8l.2 1.6a7.8 7.8 0 0 1 1.5.9l1.4-.6 1.4 2.4-1.2.9a7.3 7.3 0 0 1 0 1.8Z" transform="translate(-2 -2)"/></symbol>
      <symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></symbol>
      <symbol id="i-bell" viewBox="0 0 24 24"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/></symbol>
      <symbol id="i-chevron" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
      <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6"/></symbol>
      <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
      <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>
      <symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12 4 4L19 6"/></symbol>
      <symbol id="i-alert" viewBox="0 0 24 24"><path d="M12 3 2.8 20h18.4L12 3Z"/><path d="M12 9v5m0 3h.01"/></symbol>
      <symbol id="i-truck" viewBox="0 0 24 24"><path d="M3 6h11v12H3zM14 10h4l3 3v5h-7z"/><circle cx="7.5" cy="18.5" r="1.5"/><circle cx="17.5" cy="18.5" r="1.5"/></symbol>
      <symbol id="i-download" viewBox="0 0 24 24"><path d="M12 3v12m0 0 5-5m-5 5-5-5M4 21h16"/></symbol>
      <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></symbol>
      <symbol id="i-close" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></symbol>
      <symbol id="i-filter" viewBox="0 0 24 24"><path d="M4 6h16M7 12h10m-7 6h4"/></symbol>
      <symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2"/></symbol>
    </svg>

    <div class="app-shell">
      <aside class="sidebar" id="sidebar" aria-label="Main navigation">
        <a class="brand" href="#dashboard" aria-label="Power Metal Works Ops home">
          <img class="brand-logo" src="/IMG/LOGO-480.webp" alt="Power Metal Works Logo" width="42" height="42" />
          <span class="brand-copy"><strong translate="no">vanguard<span>ops</span></strong><small>WAREHOUSE CONTROL</small></span>
        </a>
        <div class="site-switcher">
          <span class="site-icon">D</span>
          <span class="site-name"><strong>Sample Warehouse</strong><small>Operations demo</small></span>
          <svg class="icon" aria-hidden="true"><use href="#i-chevron" /></svg>
        </div>
        <nav class="primary-nav">
          <p class="nav-label">WORKSPACE</p>
          <a href="#dashboard" class="nav-link" data-route="dashboard"><svg class="icon" aria-hidden="true"><use href="#i-grid" /></svg><span>Overview</span></a>
          <a href="#inventory" class="nav-link" data-route="inventory"><svg class="icon" aria-hidden="true"><use href="#i-box" /></svg><span>Inventory</span><span class="nav-count" id="low-stock-count">—</span></a>
          <a href="#receiving" class="nav-link" data-route="receiving"><svg class="icon" aria-hidden="true"><use href="#i-in" /></svg><span>Receiving</span></a>
          <a href="#orders" class="nav-link" data-route="orders"><svg class="icon" aria-hidden="true"><use href="#i-out" /></svg><span>Orders & dispatch</span><span class="nav-count nav-count--blue" id="order-count">—</span></a>
          <a href="#locations" class="nav-link" data-route="locations"><svg class="icon" aria-hidden="true"><use href="#i-map" /></svg><span>Locations</span></a>
          <a href="#reports" class="nav-link" data-route="reports"><svg class="icon" aria-hidden="true"><use href="#i-chart" /></svg><span>Reports</span></a>
        </nav>
        <div class="sidebar-bottom">
          <div class="shift-card"><span class="shift-dot"></span><div><strong id="shift-status">Sample day shift</strong><small>08:00 – 17:00 UTC</small></div><span class="live-tag" id="shift-tag">DEMO</span></div>
          <a href="#settings" class="nav-link" data-route="settings"><svg class="icon" aria-hidden="true"><use href="#i-settings" /></svg><span>Workspace settings</span></a>
          <div class="profile"><span class="avatar">OP</span><span><strong>Demo Operator</strong><small>Operations manager</small></span><button class="icon-button profile-more" aria-label="Profile menu" data-action="profile-menu">•••</button></div>
        </div>
      </aside>

      <div class="mobile-backdrop" id="mobile-backdrop"></div>
      <section class="workspace">
        <header class="topbar">
          <button class="icon-button menu-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="sidebar" data-action="toggle-nav"><svg class="icon" aria-hidden="true"><use href="#i-menu" /></svg></button>
          <div class="breadcrumb"><span>Sample warehouse</span><svg class="icon"><use href="#i-chevron" /></svg><strong id="crumb-current">Overview</strong></div>
          <div class="topbar-spacer"></div>
          <label class="global-search"><svg class="icon" aria-hidden="true"><use href="#i-search" /></svg><input id="global-search" type="search" placeholder="Search SKU, order, receipt, bin…" aria-label="Search SKU, order, receipt, or bin" autocomplete="off" /><kbd>Ctrl&nbsp;K</kbd></label>
          <button class="icon-button notification-button" aria-label="Open operational alerts" data-action="notifications"><svg class="icon" aria-hidden="true"><use href="#i-bell" /></svg><span class="notification-dot"></span></button>
          <div class="topbar-divider"></div>
          <div class="clock-readout"><span class="clock-indicator"></span><time id="clock">--:-- UTC</time><small id="clock-date">--</small></div>
        </header>
        <div class="demo-strip"><span class="demo-mark">DEMO</span><span>Sample workspace · Changes stay in this browser</span><a class="demo-public-link" href="/">Public company site</a><button data-action="reset-demo" class="demo-reset">Reset demo data</button></div>
        <main id="app-view" tabindex="-1" aria-busy="true"><section class="initial-loading" role="status"><span class="loading-indicator" aria-hidden="true"></span><span>Opening local sample workspace…</span></section></main>
      </section>
    </div>

    <div id="modal-root"></div>
    <div id="toast-region" class="toast-region" role="status" aria-live="polite" aria-atomic="true"></div>
    <noscript><p class="noscript-note">Turn on JavaScript to use this local warehouse demonstration.</p></noscript>
  
`;

