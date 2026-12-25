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

// srcset takes priority over src, so both must change together
function setImageSource(img, src, srcset) {
  if (srcset) img.setAttribute("srcset", srcset);
  else img.removeAttribute("srcset");
  img.setAttribute("src", src);
}

// Product Detail Image Gallery Slider & Catalog Card Sliders
(function initProductSliders() {
  if (typeof document === "undefined") return;

  // Detail page gallery (.product-gallery with Prev/Next arrows, keyboard, counter, thumbnails & full-view lightbox)
  document.querySelectorAll(".product-gallery").forEach((gallery) => {
    const mainImg = gallery.querySelector("#main-product-img");
    const thumbs = Array.from(gallery.querySelectorAll(".gallery-thumb-btn"));
    const prevBtn = gallery.querySelector(".gallery-nav-prev");
    const nextBtn = gallery.querySelector(".gallery-nav-next");
    const counter = gallery.querySelector(".gallery-counter");
    const lightboxOpenBtn = gallery.querySelector("#product-lightbox-open");
    const lightbox = document.getElementById("product-lightbox-modal");
    const lightboxImg = document.getElementById("product-lightbox-img");
    const lightboxCounter = document.getElementById("product-lightbox-counter");
    const lightboxCaption = document.getElementById("product-lightbox-caption");
    const lightboxThumbs = lightbox ? Array.from(lightbox.querySelectorAll(".lightbox-thumb-btn")) : [];
    const lightboxPrev = lightbox ? lightbox.querySelector(".lightbox-nav-prev") : null;
    const lightboxNext = lightbox ? lightbox.querySelector(".lightbox-nav-next") : null;
    const productShortTitle = gallery.getAttribute("data-product-title") || "Product";
    let returnFocusEl = null;

    let slides = [];
    try {
      slides = JSON.parse(gallery.getAttribute("data-slides") || "[]");
    } catch {
      slides = thumbs.map((b) => b.getAttribute("data-full-src")).filter(Boolean);
    }
    if (!slides.length && thumbs.length) {
      slides = thumbs.map((b) => b.getAttribute("data-full-src")).filter(Boolean);
    }
    if (!slides.length && mainImg?.getAttribute("src")) {
      slides = [mainImg.getAttribute("src")];
    }

    let srcsets = [];
    try {
      srcsets = JSON.parse(gallery.getAttribute("data-srcsets") || "[]");
    } catch {
      srcsets = [];
    }

    function syncThumbButtons(list, target) {
      list.forEach((b, bi) => {
        const active = bi === target;
        b.classList.toggle("is-active", active);
        if (active) b.setAttribute("aria-current", "true");
        else b.removeAttribute("aria-current");
      });
    }

    function setSlide(idx) {
      if (!slides.length || !mainImg) return;
      const total = slides.length;
      const target = ((idx % total) + total) % total;
      gallery.setAttribute("data-slide-index", String(target));
      setImageSource(mainImg, slides[target], srcsets[target]);
      if (counter) counter.textContent = (target + 1) + " / " + total;
      syncThumbButtons(thumbs, target);

      if (lightboxImg) {
        setImageSource(lightboxImg, slides[target], srcsets[target]);
        lightboxImg.alt = productShortTitle + (total > 1 ? " — photo " + (target + 1) + " of " + total : " full view");
      }
      if (lightboxCounter) lightboxCounter.textContent = (target + 1) + " / " + total;
      if (lightboxCaption) {
        lightboxCaption.textContent = (total > 1 ? "Photo " + (target + 1) + " of " + total : "Full assembly view") + " · " + productShortTitle;
      }
      syncThumbButtons(lightboxThumbs, target);
    }

    function openLightbox(triggerEl) {
      if (!lightbox || !slides.length) return;
      returnFocusEl = triggerEl || document.activeElement;
      setSlide(Number(gallery.getAttribute("data-slide-index") || 0));
      lightbox.hidden = false;
      document.body.classList.add("cert-modal-open");
      lightbox.querySelector(".product-lightbox-close-btn")?.focus();
    }

    function closeLightbox(restoreFocus = true) {
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      document.body.classList.remove("cert-modal-open");
      if (restoreFocus && returnFocusEl && typeof returnFocusEl.focus === "function") {
        returnFocusEl.focus();
      }
    }

    thumbs.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        const attrIdx = btn.getAttribute("data-slide-index");
        setSlide(attrIdx !== null ? Number(attrIdx) : idx);
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", (e) => {
        e.preventDefault();
        setSlide(Number(gallery.getAttribute("data-slide-index") || 0) - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", (e) => {
        e.preventDefault();
        setSlide(Number(gallery.getAttribute("data-slide-index") || 0) + 1);
      });
    }
    if (slides.length > 1) {
      gallery.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          setSlide(Number(gallery.getAttribute("data-slide-index") || 0) - 1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          setSlide(Number(gallery.getAttribute("data-slide-index") || 0) + 1);
        }
      });
    }

    if (lightboxOpenBtn) {
      lightboxOpenBtn.addEventListener("click", (e) => {
        e.preventDefault();
        openLightbox(lightboxOpenBtn);
      });
    }

    if (lightbox) {
      lightbox.querySelectorAll("[data-lightbox-close]").forEach((el) => {
        el.addEventListener("click", (e) => {
          e.preventDefault();
          closeLightbox(true);
        });
      });

      const specLink = lightbox.querySelector("[data-lightbox-spec]");
      if (specLink) {
        specLink.addEventListener("click", (e) => {
          e.preventDefault();
          closeLightbox(false);
          const schedule = document.getElementById("technical-schedule");
          if (schedule) {
            schedule.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      }

      lightboxThumbs.forEach((btn, idx) => {
        btn.addEventListener("click", () => {
          const attrIdx = btn.getAttribute("data-slide-index");
          setSlide(attrIdx !== null ? Number(attrIdx) : idx);
        });
      });

      if (lightboxPrev) {
        lightboxPrev.addEventListener("click", (e) => {
          e.preventDefault();
          setSlide(Number(gallery.getAttribute("data-slide-index") || 0) - 1);
        });
      }
      if (lightboxNext) {
        lightboxNext.addEventListener("click", (e) => {
          e.preventDefault();
          setSlide(Number(gallery.getAttribute("data-slide-index") || 0) + 1);
        });
      }

      window.addEventListener("keydown", (e) => {
        if (lightbox.hidden) return;
        if (e.key === "Escape") {
          e.preventDefault();
          closeLightbox(true);
        } else if (slides.length > 1 && e.key === "ArrowLeft") {
          e.preventDefault();
          setSlide(Number(gallery.getAttribute("data-slide-index") || 0) - 1);
        } else if (slides.length > 1 && e.key === "ArrowRight") {
          e.preventDefault();
          setSlide(Number(gallery.getAttribute("data-slide-index") || 0) + 1);
        }
      });
    }
  });

  // Catalog card inline multi-image slider
  document.querySelectorAll(".card-image[data-slides]").forEach((box) => {
    const img = box.querySelector(".card-slide-img");
    const prevBtn = box.querySelector(".card-slider-prev");
    const nextBtn = box.querySelector(".card-slider-next");
    const counter = box.querySelector(".card-slider-counter");
    const dots = Array.from(box.querySelectorAll(".card-slider-dot"));
    let slides = [];
    try {
      slides = JSON.parse(box.getAttribute("data-slides") || "[]");
    } catch {
      slides = [];
    }
    if (slides.length < 2 || !img) return;
    let srcsets = [];
    try {
      srcsets = JSON.parse(box.getAttribute("data-srcsets") || "[]");
    } catch {
      srcsets = [];
    }

    function setCardSlide(idx) {
      const total = slides.length;
      const target = ((idx % total) + total) % total;
      box.setAttribute("data-slide-index", String(target));
      setImageSource(img, slides[target], srcsets[target]);
      if (counter) counter.textContent = (target + 1) + " / " + total;
      dots.forEach((d, di) => d.classList.toggle("is-active", di === target));
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        setCardSlide(Number(box.getAttribute("data-slide-index") || 0) - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        setCardSlide(Number(box.getAttribute("data-slide-index") || 0) + 1);
      });
    }
    dots.forEach((dot, idx) => {
      dot.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        setCardSlide(idx);
      });
    });
    box.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setCardSlide(Number(box.getAttribute("data-slide-index") || 0) - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setCardSlide(Number(box.getAttribute("data-slide-index") || 0) + 1);
      }
    });
  });
})();

// Sales Enquiry Form Interactive Controller
(function initSalesEnquiryForm() {
  const form = document.getElementById("sales-enquiry-form");
  if (!form) return;

  const fullNameInput = document.getElementById("fullName");
  const companyNameInput = document.getElementById("companyName");
  const emailInput = document.getElementById("businessEmail");
  const phoneInput = document.getElementById("contactNumber");
  const inquiryForSelect = document.getElementById("inquiryFor");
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

  form.addEventListener("submit", (e) => {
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

    // No delivery backend exists, so draft the enquiry in the visitor's WhatsApp or email app
    const subject = "Project enquiry: " + inquiryVal + " - " + companyVal;
    const body = [
      "Full Name: " + nameVal,
      "Company Name: " + companyVal,
      "Business Email: " + emailVal,
      "Contact Number: " + phoneVal,
      "Inquiry For: " + inquiryVal
    ].join("\r\n");
    const viaWhatsApp = e.submitter?.value === "whatsapp";
    const email = form.dataset.email;
    const url = viaWhatsApp
      ? form.dataset.whatsappUrl + "?text=" + encodeURIComponent("Hello Power Metal Works, here is my enquiry.\r\n" + body)
      : "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

    if (viaWhatsApp) {
      // Opened synchronously so the browser treats it as part of the click
      const opened = window.open(url, "_blank");
      if (opened) opened.opener = null;
      else window.location.href = url;
    } else {
      window.location.href = url;
    }

    if (statusBanner) {
      const app = viaWhatsApp ? "WhatsApp" : "your email app";
      const lead = document.createElement("strong");
      lead.textContent = "Your enquiry is not sent yet.";
      const link = document.createElement("a");
      link.href = url;
      link.textContent = viaWhatsApp ? "open the WhatsApp draft" : "email " + email;
      if (viaWhatsApp) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      statusBanner.className = "form-status-banner is-info";
      statusBanner.hidden = false;
      statusBanner.replaceChildren(lead, " It is only drafted. It reaches us after you press send in " + app + ". If nothing opens, ", link, ".");
      statusBanner.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
})();

// Industrial Scroll-Reveal Controller (60 FPS IntersectionObserver)
(function initScrollReveal() {
  if (typeof window === "undefined") return;
  document.querySelectorAll(
    ".intro-band, .facts-band, .cert-section, .product-section, .capability-band, .insight-section, .contact-strip, .story-grid, .about-end"
  ).forEach((el) => el.classList.add("is-revealed"));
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
      image: "/IMG/CERT_ISO_9001_2015.webp",
      alt: "Power Metal Works ISO 9001:2015 Certificate of Registration 26MEQY80"
    },
    "erda-temp-rise-3600a": {
      title: "ERDA Temperature-Rise Test Report — 3600A Solar Panel",
      badge: "IEC 61439-1/2: 2020",
      badgeClass: "cert-badge-erda",
      certNumber: "RP-2627-022777 (ULR-NABLT0726GJ188032600000652)",
      authority: "Electrical Research and Development Association (ERDA), Vadodara",
      scope: "Temperature-Rise Limits (Cl. 10.10) & Complete Assembly Verification (Cl. 10.10.2.3.5) on 800 V, 3600 A Solar Panel",
      image: "/IMG/CERT_ERDA_TEMP_RISE_3600A.webp",
      alt: "ERDA Electrical Test Report RP-2627-022777 Temperature-Rise Verification for 800 V 3600 A Solar Panel"
    },
    "erda-short-circuit-3600a": {
      title: "ERDA Short-Circuit Withstand Test Report — 3600A Solar Panel",
      badge: "IEC 61439-1/2: 2020",
      badgeClass: "cert-badge-erda",
      certNumber: "RP-2627-024341 (ULR-NABLT0726GJ188032600001269)",
      authority: "Electrical Research and Development Association (ERDA), Vadodara",
      scope: "Short-Circuit Withstand Strength Test on Main/Vertical Busbars (Cl. 10.11.5.3.3) & Protective Circuit (Cl. 10.5.3.5 & 10.11.5.6) on 800 V AC, 3600 A Solar LT Panel",
      image: "/IMG/CERT_ERDA_SHORT_CIRCUIT_3600A.webp",
      alt: "ERDA Electrical Test Report RP-2627-024341 Short-Circuit Withstand Strength Verification for 800 V AC 3600 A Solar LT Panel"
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
      const thumb = activeTriggerBtn?.querySelector("img");
      ["width", "height"].forEach((name) => {
        const value = thumb?.getAttribute(name);
        if (value) modalImg.setAttribute(name, value);
      });
      setImageSource(modalImg, cert.image, thumb?.getAttribute("srcset"));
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
    if (modalImg) {
      modalImg.removeAttribute("srcset");
      modalImg.removeAttribute("src");
    }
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
      if (!img.getAttribute("src")) return;
      img.dataset.origSrc = img.getAttribute("src");
      img.dataset.origSrcset = img.getAttribute("srcset") || "";
      img.removeAttribute("srcset");
      img.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='60'%3E%3Ctext y='30' font-size='14' fill='%23900' font-family='sans-serif' font-weight='bold'%3EPRINTING PROHIBITED%3C/text%3E%3C/svg%3E";
    });
  });

  window.addEventListener("afterprint", () => {
    document.querySelectorAll(".cert-modal-img, .cert-img").forEach((img) => {
      if (img.dataset.origSrc) {
        setImageSource(img, img.dataset.origSrc, img.dataset.origSrcset);
        delete img.dataset.origSrc;
        delete img.dataset.origSrcset;
      }
    });
  });
})();

// Hero Showcase Auto-Slider (Cycles through all 11 products smoothly inside hero-hardware-frame)
(function initHeroShowcaseSlider() {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  const frame = document.getElementById("hero-hardware-showcase");
  const media = document.getElementById("hero-showcase-media");
  const track = document.getElementById("hero-showcase-track");
  if (!frame || !media || !track) return;

  let metaList = [];
  try {
    metaList = JSON.parse(frame.getAttribute("data-hero-slides") || "[]");
  } catch {
    metaList = [];
  }
  const slides = Array.from(track.children);
  const total = slides.length;
  if (total < 2) return;

  const prevBtn = document.getElementById("hero-showcase-prev");
  const nextBtn = document.getElementById("hero-showcase-next");
  const counterEl = document.getElementById("hero-showcase-counter");
  const dotsWrap = document.getElementById("hero-showcase-dots");
  const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll(".card-slider-dot")) : [];
  const titleEl = document.getElementById("hero-showcase-title");
  const specEl = document.getElementById("hero-showcase-spec");
  const linkEl = document.getElementById("hero-showcase-link");

  const AUTO_MS = 3600;
  const prefersReducedMotion = Boolean(
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  let currentIdx = 0;
  let timer = null;
  let hoverPaused = false;
  let focusPaused = false;
  let dragActive = false;
  let startX = 0;
  let startY = 0;
  let deltaX = 0;
  let lockAxis = null;

  function canAutoPlay() {
    return !prefersReducedMotion && !hoverPaused && !focusPaused && !dragActive && document.visibilityState !== "hidden";
  }

  function scheduleNext() {
    if (timer) {
      window.clearTimeout(timer);
      timer = null;
    }
    if (!canAutoPlay()) return;
    timer = window.setTimeout(() => {
      goTo(currentIdx + 1);
    }, AUTO_MS);
  }

  function preload(idx) {
    const img = slides[idx]?.querySelector("img");
    if (img) img.loading = "eager";
  }

  function goTo(idx) {
    currentIdx = ((idx % total) + total) % total;
    preload(currentIdx);
    preload((currentIdx + 1) % total);
    frame.setAttribute("data-slide-index", String(currentIdx));
    track.style.transform = "translate3d(" + (-currentIdx * 100) + "%, 0, 0)";
    if (counterEl) counterEl.textContent = (currentIdx + 1) + " / " + total;

    slides.forEach((slide, si) => {
      const img = slide.querySelector("img");
      if (img) {
        if (si === currentIdx) img.removeAttribute("aria-hidden");
        else img.setAttribute("aria-hidden", "true");
      }
    });

    dots.forEach((dot, di) => {
      const active = di === currentIdx;
      dot.classList.toggle("is-active", active);
      if (active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });

    const item = metaList[currentIdx];
    if (item) {
      if (titleEl) titleEl.textContent = item.title;
      if (specEl) specEl.textContent = item.subtitle;
      if (linkEl) linkEl.setAttribute("href", item.path);
    }

    scheduleNext();
  }

  if (document.readyState === "complete") preload(1);
  else window.addEventListener("load", () => preload(1), { once: true });

  if (prevBtn) {
    prevBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      goTo(currentIdx - 1);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      goTo(currentIdx + 1);
    });
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const target = dot.getAttribute("data-slide-index");
      goTo(target !== null ? Number(target) : idx);
    });
  });

  media.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(currentIdx - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(currentIdx + 1);
    }
  });

  frame.addEventListener("mouseenter", () => {
    hoverPaused = true;
    scheduleNext();
  });
  frame.addEventListener("mouseleave", () => {
    hoverPaused = false;
    scheduleNext();
  });

  frame.addEventListener("focusin", () => {
    focusPaused = true;
    scheduleNext();
  });
  frame.addEventListener("focusout", () => {
    window.setTimeout(() => {
      if (!frame.contains(document.activeElement)) {
        focusPaused = false;
        scheduleNext();
      }
    }, 0);
  });

  media.addEventListener("pointerdown", (e) => {
    if (e.button && e.button !== 0) return;
    if (e.target && e.target.closest("a, button")) return;
    dragActive = true;
    startX = e.pageX;
    startY = e.pageY;
    deltaX = 0;
    lockAxis = null;
    scheduleNext();
  });

  media.addEventListener("pointermove", (e) => {
    if (!dragActive) return;
    const dx = e.pageX - startX;
    const dy = e.pageY - startY;
    if (!lockAxis && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      lockAxis = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
      if (lockAxis === "y") {
        dragActive = false;
        return;
      }
      track.classList.add("is-dragging");
    }
    if (lockAxis === "x") {
      deltaX = dx;
      const pct = (-currentIdx * 100) + ((dx / Math.max(media.offsetWidth, 1)) * 100);
      track.style.transform = "translate3d(" + pct + "%, 0, 0)";
    }
  });

  function endSwipe() {
    if (!dragActive) return;
    const wasX = lockAxis === "x";
    const moved = deltaX;
    dragActive = false;
    lockAxis = null;
    deltaX = 0;
    track.classList.remove("is-dragging");
    if (wasX && moved <= -40) {
      goTo(currentIdx + 1);
    } else if (wasX && moved >= 40) {
      goTo(currentIdx - 1);
    } else {
      goTo(currentIdx);
    }
  }

  media.addEventListener("pointerup", endSwipe);
  media.addEventListener("pointercancel", endSwipe);

  document.addEventListener("visibilitychange", scheduleNext);
  scheduleNext();
})();




