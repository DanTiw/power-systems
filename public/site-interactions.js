const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");

function closeNav(restoreFocus = false) {
  if (!toggle || !nav) return;
  const shouldRestore = restoreFocus && toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Open navigation");
  nav.classList.remove("is-open");
  if (shouldRestore) toggle.focus();
}

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav.classList.toggle("is-open", open);
    if (open) {
      const firstLink = nav.querySelector("a");
      firstLink?.focus();
    }
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeNav();
  });

  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) closeNav();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      closeNav(true);
      return;
    }

    // Accessible focus trapping within mobile navigation drawer when open
    if (toggle.getAttribute("aria-expanded") === "true" && event.key === "Tab") {
      const focusables = Array.from(nav.querySelectorAll('a, button, input, [tabindex]:not([tabindex="-1"])'));
      if (focusables.length === 0) return;
      const firstFocusable = focusables[0];
      const lastFocusable = focusables[focusables.length - 1];

      if (event.shiftKey) {
        if (document.activeElement === firstFocusable) {
          event.preventDefault();
          toggle.focus();
        } else if (document.activeElement === toggle) {
          event.preventDefault();
          lastFocusable.focus();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          event.preventDefault();
          toggle.focus();
        } else if (document.activeElement === toggle) {
          event.preventDefault();
          firstFocusable.focus();
        }
      }
    }
  });

  window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 761px)").matches) closeNav();
  });
}

// Synthesized Industrial Switchgear Acoustic Feedback (Web Audio API)
function playRelayClick(isTrip = false) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = isTrip ? "sawtooth" : "triangle";
    osc.frequency.setValueAtTime(isTrip ? 180 : 130, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(35, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  } catch (e) {}
}

// Tactile interactive industrial control panel switches with electrical surge trigger
document.querySelectorAll(".rotary-switch").forEach((sw) => {
  sw.setAttribute("role", "button");
  sw.setAttribute("tabindex", "0");
  sw.setAttribute("aria-label", "Toggle control switch");
  
  function toggleSwitch() {
    const isSwitched = sw.classList.toggle("is-switched");
    const knob = sw.querySelector(".knob");
    if (knob) {
      knob.classList.toggle("is-rotated");
    }
    
    // Play subtle mechanical switchgear latch sound
    playRelayClick(isSwitched);

    // Trigger high-voltage surge shimmer on copper busbars
    const busbarTrace = document.querySelector(".busbar-trace");
    if (busbarTrace) {
      busbarTrace.classList.remove("is-surging");
      void busbarTrace.offsetWidth; // trigger reflow
      busbarTrace.classList.add("is-surging");
    }

    // Update telemetry display temporarily
    const readoutVal = document.querySelector(".readout-val");
    if (readoutVal) {
      const orig = readoutVal.textContent;
      readoutVal.textContent = isSwitched ? "417" : "415";
      setTimeout(() => { if (readoutVal) readoutVal.textContent = orig; }, 800);
    }
  }

  sw.addEventListener("click", toggleSwitch);
  sw.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleSwitch();
    }
  });
});

// Interactive SCADA SLD Console Breaker Toggle & Telemetry Controller
const sldConsole = document.querySelector(".sld-console");
const sldBreakerBtn = document.querySelector(".sld-breaker-btn");
let isSldEnergized = true;

if (sldBreakerBtn && sldConsole) {
  function toggleSldBreaker() {
    isSldEnergized = !isSldEnergized;
    playRelayClick(!isSldEnergized);

    sldConsole.classList.toggle("is-tripped", !isSldEnergized);
    sldBreakerBtn.classList.toggle("is-energized", isSldEnergized);
    sldBreakerBtn.classList.toggle("is-tripped", !isSldEnergized);
    sldBreakerBtn.setAttribute("aria-pressed", String(isSldEnergized));

    const btnLabel = sldBreakerBtn.querySelector(".breaker-label");
    if (btnLabel) {
      btnLabel.textContent = isSldEnergized ? "INCOMER ACB: CLOSED" : "INCOMER ACB: TRIPPED";
    }

    // Status pill
    const statusText = sldConsole.querySelector(".sld-status-text");
    if (statusText) {
      statusText.textContent = isSldEnergized ? "SYSTEM NORMAL · 50.0 Hz" : "GRID ISOLATED · 0.0 Hz";
      statusText.style.color = isSldEnergized ? "var(--accent-telemetry-cyan)" : "var(--accent-trip-red)";
    }

    // SVG ACB text
    const svgAcbText = document.getElementById("svg-acb-text");
    if (svgAcbText) {
      svgAcbText.textContent = isSldEnergized ? "3200A ACB" : "TRIPPED";
      svgAcbText.setAttribute("fill", isSldEnergized ? "var(--accent-grid-emerald)" : "var(--accent-trip-red)");
    }

    // KPIs
    const vEl = document.getElementById("sld-volts");
    const fEl = document.getElementById("sld-freq");
    const lEl = document.getElementById("sld-load");
    const pfEl = document.getElementById("sld-pf");
    if (vEl) vEl.textContent = isSldEnergized ? "415.2" : "0.0";
    if (fEl) fEl.textContent = isSldEnergized ? "50.00" : "0.00";
    if (lEl) lEl.textContent = isSldEnergized ? "1,840" : "0";
    if (pfEl) pfEl.textContent = isSldEnergized ? "0.99" : "0.00";

    // Phase voltages
    const vr = document.getElementById("volts-r");
    const vy = document.getElementById("volts-y");
    const vb = document.getElementById("volts-b");
    if (vr) vr.textContent = isSldEnergized ? "240.2 V" : "0.0 V";
    if (vy) vy.textContent = isSldEnergized ? "239.8 V" : "0.0 V";
    if (vb) vb.textContent = isSldEnergized ? "240.5 V" : "0.0 V";
  }

  sldBreakerBtn.addEventListener("click", toggleSldBreaker);
  sldBreakerBtn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleSldBreaker();
    }
  });
}

// Micro-telemetry fluctuating readout simulation (415 VAC ± 0.4V, 50.0 Hz ± 0.02Hz)
setInterval(() => {
  if (!isSldEnergized) return;
  const vEl = document.getElementById("sld-volts");
  const fEl = document.getElementById("sld-freq");
  const lEl = document.getElementById("sld-load");
  if (vEl) {
    const jitter = (415 + (Math.random() * 0.8 - 0.4)).toFixed(1);
    vEl.textContent = jitter;
  }
  if (fEl) {
    const fJitter = (50 + (Math.random() * 0.04 - 0.02)).toFixed(2);
    fEl.textContent = fJitter;
  }
  if (lEl) {
    const loadJitter = (1840 + Math.floor(Math.random() * 10 - 5)).toLocaleString();
    lEl.textContent = loadJitter;
  }
}, 2400);

// Subtle 2.5D Parallax for the SCADA SLD Console (smooth, non-distorting)
const heroSection = document.querySelector(".home-hero");
const heroArt = document.querySelector(".hero-art");

if (heroArt && sldConsole && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let isHovered = false;

  heroSection?.addEventListener("mouseenter", () => { isHovered = true; });
  heroSection?.addEventListener("mouseleave", () => {
    isHovered = false;
    sldConsole.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
  });

  heroSection?.addEventListener("mousemove", (e) => {
    if (!isHovered) return;
    const rect = heroArt.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotY = (x * 6).toFixed(2);
    const rotX = (-y * 5).toFixed(2);
    sldConsole.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(4px)`;
  });
}
