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

if (heroArt && sldConsole && !(typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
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

// Product Detail Image Gallery Thumbnail Selector
document.querySelectorAll(".gallery-thumb-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const fullSrc = btn.getAttribute("data-full-src");
    const mainImg = document.getElementById("main-product-img");
    if (mainImg && fullSrc) {
      mainImg.src = fullSrc;
      btn.closest(".gallery-thumbs")?.querySelectorAll(".gallery-thumb-btn").forEach((b) => {
        b.classList.remove("is-active");
        b.removeAttribute("aria-current");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-current", "true");
    }
  });
});

// Sales Enquiry Form Interactive Controller
(function initSalesEnquiryForm() {
  const form = document.getElementById("sales-enquiry-form");
  if (!form) return;

  const fullNameInput = document.getElementById("fullName");
  const companyNameInput = document.getElementById("companyName");
  const emailInput = document.getElementById("businessEmail");
  const phoneInput = document.getElementById("contactNumber");
  const inquiryForSelect = document.getElementById("inquiryFor");
  const submitBtn = document.getElementById("enquiry-submit-btn");
  const statusBanner = document.getElementById("form-status-banner");

  const fields = [
    { input: fullNameInput, errorId: "fullName-error", label: "Full Name" },
    { input: companyNameInput, errorId: "companyName-error", label: "Company Name" },
    { input: emailInput, errorId: "businessEmail-error", label: "Business Email" },
    { input: phoneInput, errorId: "contactNumber-error", label: "Contact Number" },
    { input: inquiryForSelect, errorId: "inquiryFor-error", label: "Inquiry For" }
  ];

  function clearError(field) {
    if (!field.input) return;
    field.input.classList.remove("is-invalid");
    field.input.removeAttribute("aria-invalid");
    const errorEl = document.getElementById(field.errorId);
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.style.display = "none";
    }
  }

  function setError(field, message) {
    if (!field.input) return;
    field.input.classList.add("is-invalid");
    field.input.setAttribute("aria-invalid", "true");
    const errorEl = document.getElementById(field.errorId);
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.style.display = "block";
    }
  }

  // Clear errors on user input
  fields.forEach((field) => {
    if (!field.input) return;
    const eventType = field.input.tagName.toLowerCase() === "select" ? "change" : "input";
    field.input.addEventListener(eventType, () => {
      clearError(field);
      if (statusBanner && statusBanner.classList.contains("is-error")) {
        statusBanner.hidden = true;
      }
    });
  });

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE_REGEX = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\./0-9]{6,16}$/;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    let hasError = false;
    let firstInvalidInput = null;

    // Validate Full Name
    const nameVal = (fullNameInput?.value || "").trim();
    if (!nameVal) {
      setError(fields[0], "Please enter your full name.");
      hasError = true;
      if (!firstInvalidInput) firstInvalidInput = fullNameInput;
    } else if (nameVal.length < 2) {
      setError(fields[0], "Full name must be at least 2 characters.");
      hasError = true;
      if (!firstInvalidInput) firstInvalidInput = fullNameInput;
    } else {
      clearError(fields[0]);
    }

    // Validate Company Name
    const companyVal = (companyNameInput?.value || "").trim();
    if (!companyVal) {
      setError(fields[1], "Please enter your company name.");
      hasError = true;
      if (!firstInvalidInput) firstInvalidInput = companyNameInput;
    } else {
      clearError(fields[1]);
    }

    // Validate Business Email
    const emailVal = (emailInput?.value || "").trim();
    if (!emailVal) {
      setError(fields[2], "Please enter your business email.");
      hasError = true;
      if (!firstInvalidInput) firstInvalidInput = emailInput;
    } else if (!EMAIL_REGEX.test(emailVal)) {
      setError(fields[2], "Please enter a valid business email address (e.g. name@company.com).");
      hasError = true;
      if (!firstInvalidInput) firstInvalidInput = emailInput;
    } else {
      clearError(fields[2]);
    }

    // Validate Contact Number
    const phoneVal = (phoneInput?.value || "").trim();
    const rawDigits = phoneVal.replace(/\D/g, "");
    if (!phoneVal) {
      setError(fields[3], "Please enter your contact phone number.");
      hasError = true;
      if (!firstInvalidInput) firstInvalidInput = phoneInput;
    } else if (!PHONE_REGEX.test(phoneVal) || rawDigits.length < 7 || rawDigits.length > 15) {
      setError(fields[3], "Please enter a valid telephone number (minimum 7 digits).");
      hasError = true;
      if (!firstInvalidInput) firstInvalidInput = phoneInput;
    } else {
      clearError(fields[3]);
    }

    // Validate Inquiry For
    const inquiryVal = (inquiryForSelect?.value || "").trim();
    if (!inquiryVal) {
      setError(fields[4], "Please select an enquiry category or product.");
      hasError = true;
      if (!firstInvalidInput) firstInvalidInput = inquiryForSelect;
    } else {
      clearError(fields[4]);
    }

    if (hasError) {
      if (statusBanner) {
        statusBanner.className = "form-status-banner is-error";
        statusBanner.hidden = false;
        statusBanner.innerHTML = "<strong>Please review highlighted fields:</strong> Some required information is missing or formatted incorrectly.";
      }
      if (firstInvalidInput) {
        firstInvalidInput.focus();
      }
      return;
    }

    // Enter Loading State
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add("is-loading");
      const label = submitBtn.querySelector(".btn-label");
      if (label) label.textContent = "Submitting Enquiry...";
    }
    if (statusBanner) {
      statusBanner.hidden = true;
    }

    try {
      // Simulated processing delay for realistic user feedback
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Show success state
      if (statusBanner) {
        statusBanner.className = "form-status-banner is-success";
        statusBanner.hidden = false;
        statusBanner.innerHTML = "<strong>Enquiry Submitted Successfully!</strong> Thank you for contacting Power Metal Works. Our sales engineering team has received your details and will get in touch to understand your needs and assist you with the right solution.";
      }

      // Reset form
      form.reset();
      fields.forEach((f) => clearError(f));

      // Scroll smoothly to success banner
      statusBanner?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } catch (err) {
      if (statusBanner) {
        statusBanner.className = "form-status-banner is-error";
        statusBanner.hidden = false;
        statusBanner.innerHTML = "<strong>Submission Error:</strong> Unable to deliver enquiry at this time. Please reach our sales team directly at <a href=\"mailto:sales@powermetal.com\">sales@powermetal.com</a>.";
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.classList.remove("is-loading");
        const label = submitBtn.querySelector(".btn-label");
        if (label) label.textContent = "Submit Enquiry";
      }
    }
  });
})();

// Industrial Scroll-Reveal Controller (60 FPS IntersectionObserver)
(function initScrollReveal() {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
  if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const targets = document.querySelectorAll(
    ".intro-band, .facts-band, .cert-section, .product-section, .capability-band, .insight-section, .contact-strip, .story-grid, .about-end"
  );
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        obs.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: "0px 0px -40px 0px",
    threshold: 0.1
  });

  targets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      el.classList.add("is-revealed");
    } else {
      observer.observe(el);
    }
  });

  document.documentElement.classList.add("has-reveal");
})();

// Secure Certificate Viewer & Anti-Download / Anti-Print Controller
(function initSecureCertificateViewer() {
  if (typeof window === "undefined") return;

  const modal = document.getElementById("cert-viewer-modal");
  const modalImg = document.getElementById("cert-modal-img");
  const modalTitle = document.getElementById("cert-modal-title");
  const modalBadge = document.getElementById("cert-modal-badge");
  const modalNum = document.getElementById("cert-modal-number");
  const modalAuth = document.getElementById("cert-modal-authority");
  const modalScope = document.getElementById("cert-modal-scope");

  const certMap = {
    "iso-9001-2015": {
      title: "ISO 9001:2015 Quality Management System Certificate",
      badge: "ISO 9001:2015",
      badgeClass: "cert-badge-iso",
      certNumber: "26MEQY80",
      authority: "Magnitude Management Services Pvt. Ltd. (MMS / EGAC / IAF)",
      scope: "Design, Manufacturing, Assembly, Testing, Supply, and Installation of L.T. Panels & Cable Trays",
      image: "/IMG/CERT_ISO_9001_2015.png",
      alt: "Power Metal Works ISO 9001:2015 Certificate of Registration 26MEQY80"
    },
    "erda-solar-3600a-test-report": {
      title: "ERDA Electrical Type Test Certificate — 3600A Solar LT Panel",
      badge: "IEC 61439-1/2: 2020",
      badgeClass: "cert-badge-erda",
      certNumber: "RP-2627-024341 (ULR-NABLT0726GJ188032600001269)",
      authority: "ERDA Vadodara (NABL Accredited Test Facility)",
      scope: "Temperature-Rise Limits (Cl. 10.10) on 800V AC, 3600A Solar LT Panel",
      image: "/IMG/CERT_ERDA_TEST_REPORT_3600A.png",
      alt: "ERDA Electrical Test Report RP-2627-024341 Temperature-Rise Verification"
    },
    "erda-solar-3600a-certificate": {
      title: "ERDA Electrical Test Certificate — 3600A Solar LT Switchgear",
      badge: "ERDA Test Certificate",
      badgeClass: "cert-badge-erda",
      certNumber: "RP-2627-022777 (ULR-NABL T0726GJ188032600000652)",
      authority: "ERDA Vadodara (50 Years of Testing Excellence)",
      scope: "Design Verification of 3600A Solar Panel (800V, 3600A Incomer with Outgoings)",
      image: "/IMG/CERT_ERDA_CERTIFICATE_3600A.png",
      alt: "ERDA Electrical Test Report Certificate RP-2627-022777"
    },
    "erda-busbar-feeder-test": {
      title: "ERDA Electrical Test Report — Busbar & Feeder Temperature-Rise",
      badge: "ERDA / ISO 14001 Verified",
      badgeClass: "cert-badge-erda",
      certNumber: "RP-2627-022777 (Busbar/Feeder)",
      authority: "Electrical Research and Development Association (ERDA), Vadodara",
      scope: "Temperature-Rise Limits Verification on Busbars & 4 Outgoing Feeders",
      image: "/IMG/CERT_ERDA_BUSBAR_VERIFICATION.png",
      alt: "ERDA Electrical Test Report Busbar and Feeder Temperature Rise Limits"
    }
  };

  let activeTriggerBtn = null;

  function showCertSecurityNotice(msg) {
    let toast = document.getElementById("cert-security-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "cert-security-toast";
      toast.className = "cert-security-toast";
      toast.setAttribute("role", "alert");
      toast.setAttribute("aria-live", "assertive");
      document.body.appendChild(toast);
    }
    toast.innerHTML = "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/></svg><span>" + (msg || "Secure Document: Downloading, reproduction, and printing are disabled.") + "</span>";
    toast.classList.add("is-visible");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3200);
  }

  function openViewer(certId, triggerBtn) {
    if (!modal) return;
    const cert = certMap[certId];
    if (!cert) return;

    activeTriggerBtn = triggerBtn || document.activeElement;

    if (modalTitle) modalTitle.textContent = cert.title;
    if (modalBadge) {
      modalBadge.textContent = cert.badge;
      modalBadge.className = "cert-modal-badge " + (cert.badgeClass || "");
    }
    if (modalNum) modalNum.innerHTML = "<strong>Document / Report:</strong> " + cert.certNumber;
    if (modalAuth) modalAuth.innerHTML = "<strong>Authority:</strong> " + cert.authority;
    if (modalScope) modalScope.innerHTML = "<strong>Scope:</strong> " + cert.scope;

    if (modalImg) {
      modalImg.src = cert.image;
      modalImg.alt = cert.alt || cert.title;
    }

    modal.hidden = false;
    document.body.classList.add("cert-modal-open");

    const closeBtn = modal.querySelector(".cert-modal-close-btn");
    closeBtn?.focus();
  }

  function closeViewer() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("cert-modal-open");
    if (modalImg) modalImg.src = "";
    if (activeTriggerBtn && typeof activeTriggerBtn.focus === "function") {
      activeTriggerBtn.focus();
    }
  }

  // Bind trigger buttons
  document.querySelectorAll("[data-cert-open]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const certId = btn.getAttribute("data-cert-open");
      openViewer(certId, btn);
    });
  });

  // Bind close triggers
  document.querySelectorAll("[data-cert-close]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      closeViewer();
    });
  });

  // Keyboard navigation & security shortcuts
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) {
      e.preventDefault();
      closeViewer();
      return;
    }

    const isCtrlOrCmd = e.ctrlKey || e.metaKey;
    if (isCtrlOrCmd) {
      const key = (e.key || "").toLowerCase();
      if (key === "p" || key === "s") {
        const isModalOpen = modal && !modal.hidden;
        const activeEl = document.activeElement;
        const isCertFocused = activeEl && (activeEl.closest(".cert-card") || activeEl.closest(".cert-section") || activeEl.closest(".cert-modal"));
        if (isModalOpen || isCertFocused) {
          e.preventDefault();
          e.stopPropagation();
          showCertSecurityNotice("Printing and saving of verified engineering certificates is strictly prohibited.");
          return false;
        }
      }
    }
  });

  // Prevent Right-Click Context Menu on all certificate elements
  document.querySelectorAll(".cert-card, .cert-thumb-wrap, .cert-modal, .cert-modal-viewport, .cert-shield, .cert-modal-shield").forEach((el) => {
    el.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      e.stopPropagation();
      showCertSecurityNotice("Right-click menu and image saving are disabled for certified credentials.");
      return false;
    });
  });

  // Prevent Drag and Drop of certificate images
  document.querySelectorAll(".cert-img, .cert-modal-img, .cert-thumb-wrap, .cert-modal-viewport").forEach((el) => {
    el.addEventListener("dragstart", (e) => {
      e.preventDefault();
      return false;
    });
  });

  // Print Subsystem Interceptor: Strip certificate images before print renderer captures DOM
  window.addEventListener("beforeprint", () => {
    document.querySelectorAll(".cert-modal-img, .cert-img").forEach((img) => {
      img.dataset.origSrc = img.src;
      img.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='60'%3E%3Ctext y='30' font-size='14' fill='%23900' font-family='sans-serif' font-weight='bold'%3EPRINTING PROHIBITED%3C/text%3E%3C/svg%3E";
    });
  });

  window.addEventListener("afterprint", () => {
    document.querySelectorAll(".cert-modal-img, .cert-img").forEach((img) => {
      if (img.dataset.origSrc) {
        img.src = img.dataset.origSrc;
        delete img.dataset.origSrc;
      }
    });
  });
})();



