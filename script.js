/* ==========================================================================
   TripTap — Interactive Smart Tourism Application (Pure JS)
   Reads destination dataset from destinations.js (window.INDIA_DESTINATIONS)
   ========================================================================== */

(() => {
  "use strict";

  // ------------------------------------------------------------------------
  // 1. Dataset, Currency Rates & Storage Keys
  // ------------------------------------------------------------------------

  const DESTINATIONS = Array.isArray(window.INDIA_DESTINATIONS) ? window.INDIA_DESTINATIONS : [];

  const REGION_ORDER = ["North", "South", "West", "Central", "East", "Northeast"];

  const CURRENCY_RATES = {
    USD: { symbol: "$", rate: 0.0118, name: "US Dollar" },
    EUR: { symbol: "€", rate: 0.0109, name: "Euro" },
    GBP: { symbol: "£", rate: 0.0093, name: "British Pound" },
    JPY: { symbol: "¥", rate: 1.79, name: "Japanese Yen" },
    AUD: { symbol: "A$", rate: 0.0182, name: "Australian Dollar" }
  };

  const SUPPORT_EMAIL = "ankleshwar.130@gmail.com";

  const STORAGE_KEYS = {
    theme: "triptap-accenture-theme",
    favorites: "apexvoyages-favorites",
    itineraries: "apexvoyages-itineraries",
    location: "apexvoyages-location",
    welcomeSeen: "apexvoyages-welcome-seen",
    helpChat: "triptap-help-chat-v1",
    helpClientId: "triptap-chat-client-id"
  };

  const helpBroadcastChannel =
    typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("triptap-help-chat") : null;

  const STARTING_HUBS = [
    { label: "New Delhi, Delhi", lat: 28.6139, lon: 77.2090 },
    { label: "Greater Noida, Uttar Pradesh", lat: 28.4744, lon: 77.5040 },
    { label: "Mumbai, Maharashtra", lat: 19.0760, lon: 72.8777 },
    { label: "Bengaluru, Karnataka", lat: 12.9716, lon: 77.5946 },
    { label: "Kolkata, West Bengal", lat: 22.5726, lon: 88.3639 },
    { label: "Hyderabad, Telangana", lat: 17.3850, lon: 78.4867 },
    { label: "Lucknow, Uttar Pradesh", lat: 26.8467, lon: 80.9462 },
    { label: "Noida, Uttar Pradesh", lat: 28.5355, lon: 77.3910 },
    { label: "Gurugram, Haryana", lat: 28.4595, lon: 77.0266 },
    { label: "Chennai, Tamil Nadu", lat: 13.0827, lon: 80.2707 },
    { label: "Pune, Maharashtra", lat: 18.5204, lon: 73.8567 },
    { label: "Ahmedabad, Gujarat", lat: 23.0225, lon: 72.5714 },
    { label: "Chandigarh, Chandigarh", lat: 30.7333, lon: 76.7794 },
    { label: "Jaipur, Rajasthan", lat: 26.9124, lon: 75.7873 },
    { label: "Indore, Madhya Pradesh", lat: 22.7196, lon: 75.8577 },
    { label: "Bhopal, Madhya Pradesh", lat: 23.2599, lon: 77.4126 },
    { label: "Patna, Bihar", lat: 25.5941, lon: 85.1376 },
    { label: "Bhubaneswar, Odisha", lat: 20.2961, lon: 85.8245 },
    { label: "Nagpur, Maharashtra", lat: 21.1458, lon: 79.0882 },
    { label: "Kochi, Kerala", lat: 9.9312, lon: 76.2673 },
    { label: "Guwahati, Assam", lat: 26.1445, lon: 91.7362 },
    { label: "Dehradun, Uttarakhand", lat: 30.3165, lon: 78.0322 },
    { label: "Surat, Gujarat", lat: 21.1702, lon: 72.8311 }
  ];

  // ------------------------------------------------------------------------
  // 2. State & DOM References
  // ------------------------------------------------------------------------
  const state = {
    searchQuery: "",
    category: "all",
    regionOrState: "all",
    crowdFilter: "all",
    sortBy: "recommended",
    theme: "light",
    favorites: [],
    savedItineraries: [],
    drawerTab: "all",
    tempUnit: "C",
    modalCurrency: "USD",
    userCoords: null,
    userLocationLabel: "",
    calcOriginOverride: false,
    customOriginHub: null,
    bookingFromEdited: false,
    currentUser: null,
    resultsVisible: false,
    helpOwnerAvailable: false,
    helpOwnerDeskOpen: false,
    helpMessages: [],
    chatStorageMode: "local",
    activeOwnerThreadId: "",
    ownerThreads: []
  };

  const els = {
    html: document.documentElement,
    themeToggle: document.getElementById("theme-toggle"),
    locationWrap: document.getElementById("location-wrap"),
    locationPill: document.getElementById("location-pill"),
    locationPillText: document.getElementById("location-pill-text"),
    locationPopover: document.getElementById("location-popover"),
    autoDetectLocationBtn: document.getElementById("auto-detect-location-btn"),
    manualLocationForm: document.getElementById("manual-location-form"),
    manualCityInput: document.getElementById("manual-city-input"),
    indianHubsDatalist: document.getElementById("indian-hubs-datalist"),
    manualCitySelect: document.getElementById("manual-city-select"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    mobileDrawer: document.getElementById("mobile-drawer"),
    heroSection: document.getElementById("hero-section"),
    busBookingForm: document.getElementById("bus-booking-form"),
    bookingFromInput: document.getElementById("booking-from-input"),
    bookingFromDatalist: document.getElementById("booking-from-datalist"),
    bookingToInput: document.getElementById("booking-to-input"),
    bookingToDatalist: document.getElementById("booking-to-datalist"),
    bookingSwapBtn: document.getElementById("booking-swap-btn"),
    bookingDateInput: document.getElementById("booking-date-input"),
    openPlannerBtn: document.getElementById("open-planner-btn"),
    calculatorSection: document.getElementById("calculator"),
    backToBookingBtn: document.getElementById("back-to-booking-btn"),
    destinationsSection: document.getElementById("destinations"),
    heroSearchForm: document.getElementById("hero-search-form"),
    heroSearchInput: document.getElementById("hero-search-input"),
    clearSearchBtn: document.getElementById("clear-search-btn"),
    quickChips: document.querySelectorAll("[data-quick-search]"),
    refreshCrowdBtn: document.getElementById("refresh-crowd-btn"),
    metricLowCrowd: document.getElementById("metric-low-crowd"),
    metricLastSync: document.getElementById("metric-last-sync"),
    telemetryTip: document.getElementById("telemetry-tip"),
    categoryPills: document.querySelectorAll(".filter-pill"),
    regionStateFilter: document.getElementById("region-state-filter"),
    crowdFilter: document.getElementById("crowd-filter"),
    sortSelect: document.getElementById("sort-select"),
    sortNearestOption: document.getElementById("sort-nearest-option"),
    resultsHeading: document.getElementById("results-heading"),
    resultsCount: document.getElementById("results-count"),
    backToHomeBtn: document.getElementById("back-to-home-btn"),
    emptyResetBtn: document.getElementById("empty-reset-btn"),
    emptyHomeBtn: document.getElementById("empty-home-btn"),
    destinationsGrid: document.getElementById("destinations-grid"),
    emptyState: document.getElementById("empty-state"),

    // Calculator
    calcForm: document.getElementById("trip-calculator-form"),
    calcOrigin: document.getElementById("calc-origin"),
    calcDest: document.getElementById("calc-destination"),
    calcDays: document.getElementById("calc-days"),
    daysDisplay: document.getElementById("days-display"),
    calcTravelers: document.getElementById("calc-travelers"),
    travelersDisplay: document.getElementById("travelers-display"),
    modeRadios: document.querySelectorAll('input[name="travelMode"]'),
    modeSmartAdvice: document.getElementById("mode-smart-advice"),
    travelModeCompactCard: document.getElementById("travel-mode-compact-card"),
    travelModeCompactStatus: document.getElementById("travel-mode-compact-status"),
    travelModeCompactTitle: document.getElementById("travel-mode-compact-title"),
    travelModeCompactSub: document.getElementById("travel-mode-compact-sub"),
    travelModeExpandBtn: document.getElementById("travel-mode-expand-btn"),
    travelModeExpandedPanel: document.getElementById("travel-mode-expanded-panel"),
    travelModeBackTopBtn: document.getElementById("travel-mode-back-top-btn"),
    travelModeBackBottomBtn: document.getElementById("travel-mode-back-bottom-btn"),
    tierRadios: document.querySelectorAll('input[name="budgetTier"]'),
    budgetTierCompactCard: document.getElementById("budget-tier-compact-card"),
    budgetTierCompactStatus: document.getElementById("budget-tier-compact-status"),
    budgetTierCompactTitle: document.getElementById("budget-tier-compact-title"),
    budgetTierCompactSub: document.getElementById("budget-tier-compact-sub"),
    budgetTierExpandBtn: document.getElementById("budget-tier-expand-btn"),
    budgetTierExpandedPanel: document.getElementById("budget-tier-expanded-panel"),
    budgetTierBackTopBtn: document.getElementById("budget-tier-back-top-btn"),
    budgetTierBackBottomBtn: document.getElementById("budget-tier-back-bottom-btn"),
    prefEcoTransit: document.getElementById("pref-eco-transit"),
    prefOffpeak: document.getElementById("pref-offpeak"),
    budgetCompactCard: document.getElementById("budget-compact-card"),
    budgetCompactRoute: document.getElementById("budget-compact-route"),
    budgetCompactTitle: document.getElementById("budget-compact-title"),
    budgetExpandBtn: document.getElementById("budget-expand-btn"),
    budgetExpandedPanel: document.getElementById("budget-expanded-panel"),
    budgetBackTopBtn: document.getElementById("budget-back-top-btn"),
    budgetBackBottomBtn: document.getElementById("budget-back-bottom-btn"),
    summaryDestTag: document.getElementById("summary-dest-tag"),
    totalBudgetDisplay: document.getElementById("total-budget-display"),
    perPersonDisplay: document.getElementById("per-person-display"),
    ecoImpactText: document.getElementById("eco-impact-text"),
    routeSummaryBanner: document.getElementById("route-summary-banner"),
    costStackedBar: document.getElementById("cost-stacked-bar"),
    breakdownGrid: document.getElementById("breakdown-grid"),
    calcCrowdNote: document.getElementById("calc-crowd-note"),
    itineraryCompactCard: document.getElementById("itinerary-compact-card"),
    itineraryCompactBadge: document.getElementById("itinerary-compact-badge"),
    itineraryCompactCost: document.getElementById("itinerary-compact-cost"),
    itineraryExpandBtn: document.getElementById("itinerary-expand-btn"),
    itineraryExpandedPanel: document.getElementById("itinerary-expanded-panel"),
    itineraryBackTopBtn: document.getElementById("itinerary-back-top-btn"),
    itineraryBackBottomBtn: document.getElementById("itinerary-back-bottom-btn"),
    itineraryCostStrip: document.getElementById("itinerary-cost-strip"),
    itineraryCountBadge: document.getElementById("itinerary-count-badge"),
    itineraryList: document.getElementById("itinerary-list"),
    itinerarySaveBtn: document.getElementById("itinerary-save-btn"),
    itineraryCopyBtn: document.getElementById("itinerary-copy-btn"),
    itineraryConfirmRouteBtn: document.getElementById("itinerary-confirm-route-btn"),
    copyItineraryBtn: document.getElementById("copy-itinerary-btn"),
    printItineraryBtn: document.getElementById("print-itinerary-btn"),
    saveItineraryBtn: document.getElementById("save-itinerary-btn"),

    // Saved Trips Drawer
    savedTripsBtn: document.getElementById("saved-trips-btn"),
    mobileSavedTripsBtn: document.getElementById("mobile-saved-trips-btn"),
    savedCountBadge: document.getElementById("saved-count-badge"),
    mobileSavedCount: document.getElementById("mobile-saved-count"),
    savedDrawerBackdrop: document.getElementById("saved-trips-drawer"),
    savedDrawerClose: document.getElementById("saved-drawer-close"),
    savedDrawerTabs: document.querySelectorAll("[data-drawer-tab]"),
    tabCountAll: document.getElementById("tab-count-all"),
    tabCountFavorites: document.getElementById("tab-count-favorites"),
    tabCountItineraries: document.getElementById("tab-count-itineraries"),
    savedDrawerBody: document.getElementById("saved-drawer-body"),
    clearSavedBtn: document.getElementById("clear-saved-btn"),

    // Auth, Fallback Alert & Welcome Modal
    googleLoginBtn: document.getElementById("google-login-btn"),
    navUserChip: document.getElementById("nav-user-chip"),
    navUserAvatar: document.getElementById("nav-user-avatar"),
    navUserName: document.getElementById("nav-user-name"),
    navSignoutBtn: document.getElementById("nav-signout-btn"),
    mobileSigninBtn: document.getElementById("mobile-signin-btn"),
    mobileUserChip: document.getElementById("mobile-user-chip"),
    mobileUserAvatar: document.getElementById("mobile-user-avatar"),
    mobileUserName: document.getElementById("mobile-user-name"),
    mobileSignoutBtn: document.getElementById("mobile-signout-btn"),
    savedScopeLabel: document.getElementById("saved-scope-label"),
    firebaseFallbackAlert: document.getElementById("firebase-fallback-alert"),
    firebaseFallbackText: document.getElementById("firebase-fallback-text"),
    firebaseAlertClose: document.getElementById("firebase-alert-close"),
    welcomeModal: document.getElementById("welcome-modal"),
    welcomeCloseBtn: document.getElementById("welcome-close-btn"),
    welcomeGoogleBtn: document.getElementById("welcome-google-btn"),
    welcomeGuestBtn: document.getElementById("welcome-guest-btn"),
    welcomeAuthStatus: document.getElementById("welcome-auth-status"),

    // Help & Support Chat
    helpCompactCard: document.getElementById("help-compact-card"),
    helpExpandBtn: document.getElementById("help-expand-btn"),
    helpExpandedPanel: document.getElementById("help-expanded-panel"),
    helpBackBtn: document.getElementById("help-back-btn"),
    supportEmailLink: document.getElementById("support-email-link"),
    copySupportEmailBtn: document.getElementById("copy-support-email-btn"),
    helpAvailabilityBadge: document.getElementById("help-availability-badge"),
    helpAvailabilityText: document.getElementById("help-availability-text"),
    helpPendingSummary: document.getElementById("help-pending-summary"),
    helpOwnerToggleBtn: document.getElementById("help-owner-toggle-btn"),
    helpOwnerPanel: document.getElementById("help-owner-panel"),
    ownerAvailabilityBtn: document.getElementById("owner-availability-btn"),
    ownerPendingCount: document.getElementById("owner-pending-count"),
    helpStorageStatus: document.getElementById("help-storage-status"),
    ownerThreadRow: document.getElementById("owner-thread-row"),
    ownerThreadSelect: document.getElementById("owner-thread-select"),
    ownerClearChatBtn: document.getElementById("owner-clear-chat-btn"),
    helpOwnerReplyForm: document.getElementById("help-owner-reply-form"),
    ownerReplyInput: document.getElementById("owner-reply-input"),
    helpChatStatusPill: document.getElementById("help-chat-status-pill"),
    helpChatMessages: document.getElementById("help-chat-messages"),
    helpChatForm: document.getElementById("help-chat-form"),
    helpSenderInput: document.getElementById("help-sender-input"),
    helpMessageInput: document.getElementById("help-message-input"),

    // Modal & Toast
    modalBackdrop: document.getElementById("insight-modal"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    modalBody: document.getElementById("modal-body"),
    scrollTopBtn: document.getElementById("scroll-top-btn"),
    toast: document.getElementById("toast")
  };

  let lastGeneratedPlanText = "";
  let currentCalculatedPlan = null;
  let toastTimeout = null;

  // ------------------------------------------------------------------------
  // 3. Formatting, Icons & Curated Landmark Visuals
  // ------------------------------------------------------------------------
  const inrFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  });

  function formatINR(amount) {
    return inrFormatter.format(Math.round(amount));
  }

  function getCrowdMeta(percent) {
    if (percent <= 40) {
      return { level: "low", label: "Low Crowd", className: "badge-low", dotColor: "#34d399" };
    }
    if (percent <= 70) {
      return { level: "moderate", label: "Moderate", className: "badge-mod", dotColor: "#fbbf24" };
    }
    return { level: "high", label: "High Crowd", className: "badge-high", dotColor: "#f87171" };
  }

  const ECO_LEAF_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>`;
  const HEART_SVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
  const PIN_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`;

  function calcDistanceKm(lat1, lon1, lat2, lon2) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  function calcRouteDistanceKm(lat1, lon1, lat2, lon2, routeFactor = 1.22) {
    const straightKm = calcDistanceKm(lat1, lon1, lat2, lon2);
    return {
      straightKm,
      routeKm: Math.round(straightKm * routeFactor)
    };
  }

  function getDistanceToDestination(dest) {
    if (!state.userCoords || typeof dest.lat !== "number" || typeof dest.lon !== "number") {
      return null;
    }
    return calcDistanceKm(state.userCoords.lat, state.userCoords.lon, dest.lat, dest.lon);
  }

  function getMinDailyCost(dest) {
    const b = dest.tierRates.backpacker;
    return b.stay + b.food + b.transit + b.activity;
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      els.toast.hidden = true;
    }, 2800);
  }

  // Generates a reliable curated SVG data-URI image for every destination (zero broken images)
  function buildScenicImageUri(dest) {
    const [c1, c2, c3] = dest.palette || ["#1e3a5f", "#0d8a6a", "#f4d5b0"];
    const gradId = `g_${dest.id.replace(/[^a-z0-9]/gi, "")}`;
    let foreground = "";

    switch (dest.motif) {
      case "taj-dome":
        foreground = `
          <rect x="0" y="138" width="400" height="32" fill="${c1}" opacity="0.9"/>
          <rect x="135" y="128" width="130" height="14" fill="#f8fafc" opacity="0.92"/>
          <rect x="112" y="84" width="6" height="46" fill="#f8fafc" opacity="0.88"/>
          <rect x="282" y="84" width="6" height="46" fill="#f8fafc" opacity="0.88"/>
          <rect x="155" y="92" width="90" height="38" fill="#ffffff" opacity="0.94"/>
          <path d="M170 92 Q200 44 230 92 Z" fill="#ffffff"/>
          <path d="M186 130 L186 106 Q200 94 214 106 L214 130 Z" fill="${c1}" opacity="0.72"/>
        `;
        break;
      case "spiritual-ghats":
        foreground = `
          <path d="M0 132 L400 132 L400 170 L0 170 Z" fill="${c1}" opacity="0.88"/>
          <path d="M40 132 L58 84 L76 132 Z" fill="${c2}" opacity="0.9"/>
          <path d="M105 132 L135 56 L165 132 Z" fill="${c2}"/>
          <path d="M210 132 L228 82 L246 132 Z" fill="${c2}" opacity="0.88"/>
          <rect x="0" y="132" width="400" height="8" fill="${c3}" opacity="0.65"/>
          <path d="M0 152 Q95 144 190 152 T380 152" stroke="${c3}" stroke-width="2" fill="none" opacity="0.65"/>
        `;
        break;
      case "mountains-river":
        foreground = `
          <path d="M0 132 L68 62 L132 108 L215 44 L298 102 L360 66 L400 132 Z" fill="${c2}" opacity="0.74"/>
          <path d="M0 144 L95 82 L180 124 L268 72 L400 136 L400 170 L0 170 Z" fill="${c1}" opacity="0.9"/>
          <path d="M158 170 C182 146, 215 138, 250 128 C210 145, 222 158, 245 170 Z" fill="#e0fbfc" opacity="0.7"/>
        `;
        break;
      case "palace-arches":
        foreground = `
          <path d="M0 138 L400 138 L400 170 L0 170 Z" fill="${c1}" opacity="0.9"/>
          <path d="M55 138 L55 88 L85 68 L115 88 L115 138 Z" fill="${c2}"/>
          <path d="M135 138 L135 66 Q200 28 265 66 L265 138 Z" fill="${c2}" opacity="0.92"/>
          <path d="M285 138 L285 88 L315 68 L345 88 L345 138 Z" fill="${c2}"/>
          <path d="M168 138 L168 106 Q200 84 232 106 L232 138 Z" fill="${c3}" opacity="0.72"/>
          <circle cx="200" cy="50" r="6" fill="${c3}"/>
        `;
        break;
      case "tea-hills":
        foreground = `
          <path d="M0 112 Q95 72 195 108 T400 94 L400 170 L0 170 Z" fill="${c2}" opacity="0.78"/>
          <path d="M0 132 Q125 95 245 128 T400 118 L400 170 L0 170 Z" fill="${c1}" opacity="0.92"/>
          <path d="M0 152 Q110 130 220 152 T400 146" stroke="${c3}" stroke-width="2" fill="none" opacity="0.55"/>
        `;
        break;
      case "ladakh-peaks":
        foreground = `
          <path d="M0 128 L75 56 L152 104 L238 38 L322 98 L400 58 L400 170 L0 170 Z" fill="${c2}" opacity="0.82"/>
          <path d="M196 58 L238 38 L272 64 L245 59 L232 72 Z" fill="#ffffff" opacity="0.82"/>
          <path d="M0 138 L400 138 L400 170 L0 170 Z" fill="${c1}" opacity="0.88"/>
          <rect x="82" y="102" width="46" height="36" rx="2" fill="#f8f9fa" opacity="0.9"/>
          <rect x="92" y="92" width="26" height="12" fill="#c1121f" opacity="0.85"/>
        `;
        break;
      case "stone-ruins":
        foreground = `
          <ellipse cx="78" cy="128" rx="44" ry="26" fill="${c2}" opacity="0.82"/>
          <ellipse cx="320" cy="122" rx="52" ry="30" fill="${c2}" opacity="0.75"/>
          <path d="M150 144 L165 88 L235 88 L250 144 Z" fill="${c1}"/>
          <path d="M174 88 L184 62 L216 62 L226 88 Z" fill="${c3}" opacity="0.9"/>
          <rect x="0" y="142" width="400" height="28" fill="${c1}" opacity="0.94"/>
        `;
        break;
      case "coastal-cliffs":
        foreground = `
          <path d="M0 132 L400 132 L400 170 L0 170 Z" fill="${c2}" opacity="0.86"/>
          <path d="M0 84 L138 96 L186 136 L0 136 Z" fill="#a84324" opacity="0.9"/>
          <path d="M0 148 Q70 140 140 148 T280 148 T400 148" stroke="#e0f2fe" stroke-width="2.5" fill="none" opacity="0.7"/>
        `;
        break;
      default:
        foreground = `
          <path d="M0 126 Q105 90 210 120 T400 112 L400 170 L0 170 Z" fill="${c2}" opacity="0.8"/>
          <path d="M0 142 L400 142 L400 170 L0 170 Z" fill="${c1}" opacity="0.92"/>
          <circle cx="110" cy="124" r="14" fill="${c1}"/>
          <circle cx="132" cy="120" r="18" fill="${c1}"/>
          <circle cx="156" cy="126" r="12" fill="${c1}"/>
        `;
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 170" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${c1}"/><stop offset="55%" stop-color="${c2}"/><stop offset="100%" stop-color="${c3}"/></linearGradient></defs><rect width="400" height="170" fill="url(#${gradId})"/><circle cx="322" cy="46" r="24" fill="${c3}" opacity="0.75"/>${foreground}</svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  // ------------------------------------------------------------------------
  // 4. Theme Toggle & Mobile Navigation
  // ------------------------------------------------------------------------
  function initTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    applyTheme(savedTheme === "light" ? "light" : "dark");
  }

  function applyTheme(theme) {
    state.theme = theme;
    els.html.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    els.themeToggle.setAttribute("aria-pressed", String(isDark));
    els.themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }

  function setMobileMenu(open) {
    els.mobileDrawer.hidden = !open;
    els.mobileMenuBtn.setAttribute("aria-expanded", String(open));
    els.mobileMenuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  }

  // ------------------------------------------------------------------------
  // 4a. Live Geolocation, IP Reverse-Geocoding Fallback & Manual City Picker
  // ------------------------------------------------------------------------
  function getAllKnownCities() {
    const byLabel = new Map();
    STARTING_HUBS.forEach((hub) => {
      byLabel.set(hub.label.toLowerCase(), hub);
    });
    DESTINATIONS.forEach((d) => {
      if (typeof d.lat === "number" && typeof d.lon === "number") {
        const label = `${d.name}, ${d.state}`;
        if (!byLabel.has(label.toLowerCase())) {
          byLabel.set(label.toLowerCase(), { label, lat: d.lat, lon: d.lon });
        }
      }
    });
    return [...byLabel.values()];
  }

  function populateLocationPicker() {
    const cities = getAllKnownCities();
    els.indianHubsDatalist.innerHTML = cities
      .map((c) => `<option value="${c.label}"></option>`)
      .join("");

    els.manualCitySelect.innerHTML = [
      `<option value="">Choose starting city...</option>`,
      `<optgroup label="Major Metro &amp; Starting Hubs">${STARTING_HUBS.map(
        (h) => `<option value="${h.label}">${h.label}</option>`
      ).join("")}</optgroup>`,
      `<optgroup label="Destination Cities">${DESTINATIONS.map(
        (d) => `<option value="${d.name}, ${d.state}">${d.name}, ${d.state}</option>`
      ).join("")}</optgroup>`
    ].join("");
  }

  function setLocationPopover(open) {
    els.locationPopover.hidden = !open;
    els.locationPill.setAttribute("aria-expanded", String(open));
    if (open) {
      els.manualCityInput.focus();
    }
  }

  function applyLocationDisplay(label, coords, sourceNote) {
    els.locationPillText.textContent = label;
    els.locationPill.classList.add("located");
    els.locationPill.setAttribute("aria-label", `Current location: ${label}. Click to edit.`);
    state.userLocationLabel = label;

    if (coords && typeof coords.lat === "number" && typeof coords.lon === "number") {
      state.userCoords = { lat: coords.lat, lon: coords.lon };
      els.sortNearestOption.hidden = false;
    } else {
      state.userCoords = null;
      els.sortNearestOption.hidden = true;
      if (state.sortBy === "distance-asc") {
        state.sortBy = "recommended";
        els.sortSelect.value = "recommended";
      }
    }

    populateCalculatorOrigins();
    syncBookingOriginWithLocation();
    renderDestinations();
    updateCalculatorOutput();
    if (sourceNote) {
      showToast(sourceNote);
    }
  }

  function setLocationFallback(message) {
    els.locationPill.classList.remove("located");
    els.locationPillText.textContent = "Detect Location";
    els.locationPill.setAttribute("aria-label", "Detect or change starting location");
    if (message) {
      showToast(message);
    }
  }

  function formatBigDataCloudLabel(data) {
    const city = (data.city || data.locality || "").trim();
    const region = (data.principalSubdivision || data.countryName || "").trim();
    if (city && region && city.toLowerCase() !== region.toLowerCase()) {
      return `${city}, ${region}`;
    }
    return city || region;
  }

  async function fetchBigDataCloudLocation(lat, lon) {
    const url =
      typeof lat === "number" && typeof lon === "number"
        ? `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&localityLanguage=en`
        : "https://api.bigdatacloud.net/data/reverse-geocode-client?localityLanguage=en";

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return response.json();
  }

  async function fallbackToIpLocation(manual) {
    if (navigator.onLine === false) {
      setLocationFallback(manual ? "Offline: pick your starting city manually." : "");
      return;
    }

    try {
      const data = await fetchBigDataCloudLocation();
      const label = formatBigDataCloudLabel(data);
      if (!label) {
        setLocationFallback(manual ? "Could not detect city via IP—pick one manually." : "");
        return;
      }

      const ipCoords =
        typeof data.latitude === "number" && typeof data.longitude === "number"
          ? { lat: data.latitude, lon: data.longitude }
          : null;

      applyLocationDisplay(label, ipCoords, manual ? `Approximate location (IP): ${label}` : "");
    } catch (err) {
      console.warn("IP location lookup failed:", err && err.message ? err.message : err);
      setLocationFallback(manual ? "Location lookup unavailable—choose a city manually." : "");
    }
  }

  function requestUserLocation(options = {}) {
    const manual = Boolean(options.manual);
    if (manual) {
      localStorage.removeItem(STORAGE_KEYS.location);
      els.locationPillText.textContent = "Locating...";
    }

    if (!navigator.geolocation) {
      console.warn("Geolocation error (code 0): navigator.geolocation is unavailable in this browser.");
      fallbackToIpLocation(manual);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        state.userCoords = { lat, lon };
        els.sortNearestOption.hidden = false;
        renderDestinations();

        if (navigator.onLine === false) {
          setLocationFallback(manual ? "Offline: distances updated, pick city manually." : "");
          return;
        }

        try {
          const data = await fetchBigDataCloudLocation(lat, lon);
          const label = formatBigDataCloudLabel(data);
          if (!label) {
            await fallbackToIpLocation(manual);
            return;
          }
          applyLocationDisplay(label, { lat, lon }, manual ? `Location detected: ${label}` : "");
        } catch (err) {
          console.warn("Reverse geocoding failed:", err && err.message ? err.message : err);
          setLocationFallback(manual ? "Offline or geocoding unavailable—distances updated." : "");
        }
      },
      (error) => {
        console.warn(`Geolocation error (code ${error.code}): ${error.message}`);
        fallbackToIpLocation(manual);
      },
      {
        enableHighAccuracy: false,
        timeout: 8000,
        maximumAge: 300000
      }
    );
  }

  function selectManualCity(rawInput) {
    const query = rawInput.trim();
    if (!query) return;

    const cities = getAllKnownCities();
    const lower = query.toLowerCase();
    const match =
      cities.find((c) => c.label.toLowerCase() === lower) ||
      cities.find((c) => c.label.toLowerCase().startsWith(lower)) ||
      cities.find((c) => c.label.toLowerCase().includes(lower));

    const chosen = match
      ? { label: match.label, lat: match.lat, lon: match.lon }
      : { label: query, lat: null, lon: null };

    localStorage.setItem(STORAGE_KEYS.location, JSON.stringify(chosen));
    applyLocationDisplay(
      chosen.label,
      chosen.lat !== null ? { lat: chosen.lat, lon: chosen.lon } : null,
      `Starting city set to ${chosen.label}`
    );
    els.manualCityInput.value = "";
    els.manualCitySelect.value = match ? match.label : "";
    setLocationPopover(false);
  }

  function restoreOrDetectLocation() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.location);
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved && typeof saved.label === "string" && saved.label.trim()) {
          const coords =
            typeof saved.lat === "number" && typeof saved.lon === "number"
              ? { lat: saved.lat, lon: saved.lon }
              : null;
          applyLocationDisplay(saved.label, coords, "");
          return;
        }
      }
    } catch {
      // Ignore invalid saved location and auto-detect
    }
    requestUserLocation({ manual: false });
  }

  // ------------------------------------------------------------------------
  // 4b. Saved Favorites & Itineraries (UID-Scoped localStorage + Drawer)
  // ------------------------------------------------------------------------
  function getFavoritesStorageKey() {
    return state.currentUser
      ? `${STORAGE_KEYS.favorites}-${state.currentUser.uid}`
      : `${STORAGE_KEYS.favorites}-guest`;
  }

  function getItinerariesStorageKey() {
    return state.currentUser
      ? `${STORAGE_KEYS.itineraries}-${state.currentUser.uid}`
      : `${STORAGE_KEYS.itineraries}-guest`;
  }

  function safeReadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  function migrateLegacyGuestKey(legacyKey, guestKey) {
    if (!state.currentUser && !localStorage.getItem(guestKey) && localStorage.getItem(legacyKey)) {
      localStorage.setItem(guestKey, localStorage.getItem(legacyKey));
    }
  }

  function loadSavedData() {
    const favKey = getFavoritesStorageKey();
    const tripKey = getItinerariesStorageKey();
    migrateLegacyGuestKey(STORAGE_KEYS.favorites, favKey);
    migrateLegacyGuestKey(STORAGE_KEYS.itineraries, tripKey);

    const validIds = new Set(DESTINATIONS.map((d) => d.id));
    state.favorites = safeReadStorage(favKey, []).filter((id) => validIds.has(id));
    state.savedItineraries = safeReadStorage(tripKey, []).filter(
      (item) => item && typeof item.id === "string" && validIds.has(item.destId)
    );
    updateSavedCountBadges();
  }

  function persistFavorites() {
    localStorage.setItem(getFavoritesStorageKey(), JSON.stringify(state.favorites));
    updateSavedCountBadges();
  }

  function persistItineraries() {
    localStorage.setItem(getItinerariesStorageKey(), JSON.stringify(state.savedItineraries));
    updateSavedCountBadges();
  }

  // ------------------------------------------------------------------------
  // 4c. Modular Firebase Google Authentication, Fallback Alert & Welcome Modal
  // ------------------------------------------------------------------------
  let firebaseAuthClient = null;
  let firebaseInitErrorMessage = "";

  function showFirebaseFallbackAlert(message) {
    if (els.firebaseFallbackText && message) {
      els.firebaseFallbackText.textContent = message;
    }
    if (els.firebaseFallbackAlert) {
      els.firebaseFallbackAlert.hidden = false;
    }
  }

  async function initFirebaseAuth() {
    const firebaseConfig = {
      apiKey: "AIzaSyC0IAotEnM2Pbl2-wA9sTNYLfcx0_VjRO4",
      authDomain: "apexvoyages-auth.firebaseapp.com",
      projectId: "apexvoyages-auth",
      storageBucket: "apexvoyages-auth.firebasestorage.app",
      messagingSenderId: "637792137174",
      appId: "1:637792137174:web:9d716b4e75fbf4c8577e77",
      measurementId: "G-VV6RMRXJYD"
    };

    try {
      const [{ initializeApp }, authMod] = await Promise.all([
        import("https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js"),
        import("https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js")
      ]);

      const {
        getAuth,
        GoogleAuthProvider,
        signInWithPopup,
        signInWithRedirect,
        getRedirectResult,
        signOut,
        onAuthStateChanged
      } = authMod;

      const app = initializeApp(firebaseConfig);
      const auth = getAuth(app);
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });

      // Initialize Cloud Firestore for persistent cross-device support chat
      try {
        const firestoreMod = await import("https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js");
        initFirestoreHelpChat(app, firestoreMod);
      } catch (fsErr) {
        console.warn("Firestore SDK unavailable, keeping local support queue:", fsErr);
      }

      onAuthStateChanged(auth, (user) => {
        updateAuthUI(user);
      });

      // Handle redirect result if mobile browser fell back to signInWithRedirect
      getRedirectResult(auth)
        .then((redirectResult) => {
          if (redirectResult && redirectResult.user) {
            updateAuthUI(redirectResult.user);
            dismissWelcomeModal();
            showToast(`Signed in as ${redirectResult.user.displayName || "Google User"}!`);
          }
        })
        .catch((redirectErr) => {
          console.error("Firebase redirect sign-in error:", redirectErr);
        });

      firebaseAuthClient = {
        signInWithGoogle: () => signInWithPopup(auth, provider),
        signInWithGoogleRedirect: () => signInWithRedirect(auth, provider),
        signOutUser: () => signOut(auth)
      };
    } catch (err) {
      console.error("Firebase initialization error:", err);
      firebaseInitErrorMessage =
        "Google Sign-In is unavailable because Firebase failed to load. You can continue using TripTap in Guest mode.";
      showFirebaseFallbackAlert(firebaseInitErrorMessage);
    }
  }

  function buildAvatarFallback(name) {
    const initial = ((name || "T").trim()[0] || "T").toUpperCase();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="20" fill="#A100FF"/><text x="20" y="26" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="18" font-weight="700">${initial}</text></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function dismissWelcomeModal() {
    els.welcomeModal.hidden = true;
    els.welcomeAuthStatus.hidden = true;
    els.welcomeAuthStatus.textContent = "";
    localStorage.setItem(STORAGE_KEYS.welcomeSeen, "1");
  }

  function maybeShowWelcomeModal() {
    const seen = localStorage.getItem(STORAGE_KEYS.welcomeSeen) === "1";
    if (!seen && !state.currentUser) {
      els.welcomeModal.hidden = false;
      els.welcomeGoogleBtn.focus();
    }
  }

  function updateAuthUI(user) {
    if (user && user.uid) {
      const displayName = (user.displayName || user.email || "Google Traveler").trim();
      const fallbackAvatar = buildAvatarFallback(displayName);
      const avatarSrc = user.photoURL || fallbackAvatar;

      state.currentUser = {
        uid: user.uid,
        displayName,
        email: (user.email || "").trim(),
        photoURL: avatarSrc
      };

      if (els.helpSenderInput && !els.helpSenderInput.value.trim()) {
        els.helpSenderInput.value = user.email ? `${displayName} (${user.email})` : displayName;
      }

      if ((user.email || "").toLowerCase() === SUPPORT_EMAIL) {
        state.helpOwnerDeskOpen = true;
      }
      if (firebaseChatClient) {
        firebaseChatClient.refreshSubscriptions();
      }
      renderHelpChat();

      els.googleLoginBtn.hidden = true;
      els.navUserChip.hidden = false;
      els.navUserName.textContent = displayName;
      els.navUserAvatar.src = avatarSrc;
      els.navUserAvatar.alt = `${displayName} profile photo`;
      els.navUserAvatar.onerror = () => {
        els.navUserAvatar.src = fallbackAvatar;
      };

      els.mobileSigninBtn.hidden = true;
      els.mobileUserChip.hidden = false;
      els.mobileUserName.textContent = displayName;
      els.mobileUserAvatar.src = avatarSrc;
      els.mobileUserAvatar.alt = `${displayName} profile photo`;
      els.mobileUserAvatar.onerror = () => {
        els.mobileUserAvatar.src = fallbackAvatar;
      };

      els.savedScopeLabel.textContent = `Signed in as ${displayName}`;
      if (!els.welcomeModal.hidden) {
        dismissWelcomeModal();
      }
    } else {
      state.currentUser = null;
      els.googleLoginBtn.hidden = false;
      els.navUserChip.hidden = true;
      els.mobileSigninBtn.hidden = false;
      els.mobileUserChip.hidden = true;
      els.savedScopeLabel.textContent = "Guest Storage";
      if (firebaseChatClient) {
        firebaseChatClient.refreshSubscriptions();
      }
    }

    loadSavedData();
    renderDestinations();
    if (!els.savedDrawerBackdrop.hidden) {
      renderSavedDrawer();
    }
  }

  async function handleGoogleSignIn(fromWelcome = false) {
    els.welcomeAuthStatus.hidden = true;

    if (!firebaseAuthClient) {
      const msg =
        firebaseInitErrorMessage ||
        "Firebase failed to load. You can continue using TripTap in Guest mode.";
      showFirebaseFallbackAlert(msg);
      if (fromWelcome) {
        els.welcomeAuthStatus.textContent = msg;
        els.welcomeAuthStatus.hidden = false;
      } else {
        showToast(msg);
      }
      return;
    }

    try {
      const result = await firebaseAuthClient.signInWithGoogle();
      if (result && result.user) {
        updateAuthUI(result.user);
        dismissWelcomeModal();
        showToast(`Signed in as ${result.user.displayName || "Google User"}!`);
      }
    } catch (err) {
      console.error("Google Sign-In error:", err);
      const code = err && err.code ? err.code : "";

      if (
        code === "auth/popup-blocked" ||
        code === "auth/operation-not-supported-in-this-environment"
      ) {
        const redirectMsg = "Popup blocked by browser—redirecting to Google Sign-In...";
        if (fromWelcome) {
          els.welcomeAuthStatus.textContent = redirectMsg;
          els.welcomeAuthStatus.hidden = false;
        } else {
          showToast(redirectMsg);
        }
        try {
          await firebaseAuthClient.signInWithGoogleRedirect();
          return;
        } catch (redirectErr) {
          console.error("Google Sign-In redirect fallback error:", redirectErr);
        }
      }

      let message = "Google Sign-In could not be completed.";
      if (code === "auth/popup-closed-by-user") {
        message = "Sign-in popup was closed. You can try again or continue as guest.";
      } else if (code === "auth/cancelled-popup-request") {
        message = "Another sign-in window is already open. Please complete or close it.";
      } else if (code === "auth/unauthorized-domain") {
        message = `Domain "${window.location.hostname}" is not authorized in Firebase Authentication settings.`;
      } else if (code === "auth/network-request-failed") {
        message = "Network error during Google Sign-In. Check your connection and try again.";
      } else if (err && err.message) {
        message = err.message;
      }

      if (fromWelcome) {
        els.welcomeAuthStatus.textContent = message;
        els.welcomeAuthStatus.hidden = false;
      } else {
        showToast(message);
      }
    }
  }

  async function handleSignOut() {
    try {
      if (firebaseAuthClient) {
        await firebaseAuthClient.signOutUser();
      }
    } catch (err) {
      console.error("Sign out error:", err);
    }
    updateAuthUI(null);
    setMobileMenu(false);
    showToast("Signed out. Switched to Guest storage.");
  }

  function updateSavedCountBadges() {
    const favCount = state.favorites.length;
    const tripCount = state.savedItineraries.length;
    const total = favCount + tripCount;

    els.savedCountBadge.textContent = String(total);
    els.mobileSavedCount.textContent = String(total);
    els.tabCountAll.textContent = String(total);
    els.tabCountFavorites.textContent = String(favCount);
    els.tabCountItineraries.textContent = String(tripCount);
    els.clearSavedBtn.hidden = total === 0;
  }

  function isFavorite(destId) {
    return state.favorites.includes(destId);
  }

  function toggleFavorite(destId) {
    const dest = DESTINATIONS.find((d) => d.id === destId);
    if (!dest) return;

    if (isFavorite(destId)) {
      state.favorites = state.favorites.filter((id) => id !== destId);
      showToast(`Removed ${dest.name} from My Saved Trips.`);
    } else {
      state.favorites = [destId, ...state.favorites];
      showToast(`Saved ${dest.name} to favorites!`);
    }

    persistFavorites();
    renderDestinations();
    if (!els.savedDrawerBackdrop.hidden) {
      renderSavedDrawer();
    }
  }

  function saveCurrentItinerary() {
    if (!currentCalculatedPlan) return;

    const duplicate = state.savedItineraries.find(
      (t) =>
        t.destId === currentCalculatedPlan.destId &&
        t.days === currentCalculatedPlan.days &&
        t.travelers === currentCalculatedPlan.travelers &&
        t.tier === currentCalculatedPlan.tier &&
        t.useEcoTransit === currentCalculatedPlan.useEcoTransit &&
        t.useOffpeak === currentCalculatedPlan.useOffpeak
    );

    if (duplicate) {
      showToast(`${currentCalculatedPlan.destName} (${currentCalculatedPlan.days}d) is already in My Saved Trips.`);
      openSavedDrawer("itineraries");
      return;
    }

    const entry = {
      ...currentCalculatedPlan,
      id: `trip-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      savedAt: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short" })
    };

    state.savedItineraries = [entry, ...state.savedItineraries];
    persistItineraries();
    if (!els.savedDrawerBackdrop.hidden) {
      renderSavedDrawer();
    }
    showToast(`Saved ${entry.destName} (${entry.days} Days) to My Saved Trips!`);
  }

  function loadSavedItinerary(tripId) {
    const trip = state.savedItineraries.find((t) => t.id === tripId);
    if (!trip) return;

    if (trip.originValue && [...els.calcOrigin.options].some((o) => o.value === trip.originValue)) {
      els.calcOrigin.value = trip.originValue;
      state.calcOriginOverride = true;
    }
    els.calcDest.value = trip.destId;
    els.calcDays.value = String(trip.days);
    els.calcTravelers.value = String(trip.travelers);
    const tierRadio = document.querySelector(`input[name="budgetTier"][value="${trip.tier}"]`);
    if (tierRadio) tierRadio.checked = true;
    if (trip.travelMode) {
      const modeRadio = document.querySelector(`input[name="travelMode"][value="${trip.travelMode}"]`);
      if (modeRadio) modeRadio.checked = true;
    }
    els.prefEcoTransit.checked = Boolean(trip.useEcoTransit);
    els.prefOffpeak.checked = Boolean(trip.useOffpeak);

    updateCalculatorOutput();
    closeSavedDrawer();
    setPlannerVisibility(true, { scroll: true, syncFromBooking: false });
    showToast(`Loaded ${trip.destName} (${trip.days} Days) into planner.`);
  }

  function deleteSavedItinerary(tripId) {
    state.savedItineraries = state.savedItineraries.filter((t) => t.id !== tripId);
    persistItineraries();
    renderSavedDrawer();
    showToast("Removed saved itinerary.");
  }

  function clearAllSaved() {
    state.favorites = [];
    state.savedItineraries = [];
    persistFavorites();
    persistItineraries();
    renderDestinations();
    renderSavedDrawer();
    showToast("Cleared all saved destinations and itineraries.");
  }

  function renderSavedDrawer() {
    const showFavorites = state.drawerTab === "all" || state.drawerTab === "favorites";
    const showItineraries = state.drawerTab === "all" || state.drawerTab === "itineraries";
    const favDestinations = state.favorites
      .map((id) => DESTINATIONS.find((d) => d.id === id))
      .filter(Boolean);

    const blocks = [];

    if (showFavorites) {
      const favMarkup = favDestinations.length
        ? `<div class="saved-list">
            ${favDestinations
              .map((dest) => {
                const crowd = getCrowdMeta(dest.crowdPercent);
                return `
                  <article class="saved-item-card">
                    <div class="saved-item-top">
                      <div>
                        <strong>${dest.name}, ${dest.state}</strong>
                        <p class="saved-item-meta">${crowd.label} (${dest.crowdPercent}%) &bull; Eco ${dest.ecoScore.toFixed(1)}/5</p>
                      </div>
                      <span class="saved-item-price">From ${formatINR(getMinDailyCost(dest))}/d</span>
                    </div>
                    <div class="saved-item-actions">
                      <button type="button" class="btn btn-primary btn-sm" data-drawer-plan="${dest.id}">Plan Trip</button>
                      <button type="button" class="btn btn-secondary btn-sm" data-drawer-insight="${dest.id}">Insights</button>
                      <button type="button" class="btn btn-secondary btn-sm" data-drawer-unfav="${dest.id}">Remove</button>
                    </div>
                  </article>
                `;
              })
              .join("")}
          </div>`
        : `<div class="saved-empty">No favorite destinations yet. Tap the heart icon on any destination card to save it here.</div>`;

      blocks.push(`<section><h3 class="saved-section-title">Favorite Destinations (${favDestinations.length})</h3>${favMarkup}</section>`);
    }

    if (showItineraries) {
      const tripMarkup = state.savedItineraries.length
        ? `<div class="saved-list">
            ${state.savedItineraries
              .map(
                (trip) => `
                  <article class="saved-item-card">
                    <div class="saved-item-top">
                      <div>
                        <strong>${trip.destName} &bull; ${trip.days} Days</strong>
                        <p class="saved-item-meta">${trip.travelers} ${trip.travelers === 1 ? "Guest" : "Guests"} &bull; ${trip.tierLabel} &bull; Saved ${trip.savedAt}</p>
                      </div>
                      <span class="saved-item-price">${formatINR(trip.grandTotal)}</span>
                    </div>
                    <div class="saved-item-actions">
                      <button type="button" class="btn btn-primary btn-sm" data-load-trip="${trip.id}">Load in Calculator</button>
                      <button type="button" class="btn btn-secondary btn-sm" data-delete-trip="${trip.id}">Delete</button>
                    </div>
                  </article>
                `
              )
              .join("")}
          </div>`
        : `<div class="saved-empty">No saved itineraries yet. Configure a trip in the INR Calculator and click <strong>Save Trip</strong>.</div>`;

      blocks.push(`<section><h3 class="saved-section-title">Saved Itineraries (${state.savedItineraries.length})</h3>${tripMarkup}</section>`);
    }

    els.savedDrawerBody.innerHTML = blocks.join("");
  }

  function openSavedDrawer(tab) {
    if (tab) {
      state.drawerTab = tab;
      els.savedDrawerTabs.forEach((btn) => {
        const isMatch = btn.dataset.drawerTab === tab;
        btn.classList.toggle("active", isMatch);
        btn.setAttribute("aria-selected", String(isMatch));
      });
    }
    renderSavedDrawer();
    els.savedDrawerBackdrop.hidden = false;
    els.savedTripsBtn.setAttribute("aria-expanded", "true");
    els.savedDrawerClose.focus();
  }

  function closeSavedDrawer() {
    els.savedDrawerBackdrop.hidden = true;
    els.savedTripsBtn.setAttribute("aria-expanded", "false");
  }

  // ------------------------------------------------------------------------
  // 5. Region/State Dropdown, Filtering, Telemetry & Rendering
  // ------------------------------------------------------------------------
  function populateRegionStateFilter() {
    const regionCounts = {};
    DESTINATIONS.forEach((d) => {
      regionCounts[d.region] = (regionCounts[d.region] || 0) + 1;
    });

    const uniqueStates = [...new Set(DESTINATIONS.map((d) => d.state))].sort((a, b) =>
      a.localeCompare(b)
    );

    const regionOptions = REGION_ORDER.filter((r) => regionCounts[r])
      .map((r) => `<option value="region:${r}">${r} India (${regionCounts[r]})</option>`)
      .join("");

    const stateOptions = uniqueStates
      .map((st) => `<option value="state:${st}">${st}</option>`)
      .join("");

    els.regionStateFilter.innerHTML = `
      <option value="all">All Regions &amp; States (${DESTINATIONS.length})</option>
      <optgroup label="By Region">${regionOptions}</optgroup>
      <optgroup label="By State / Union Territory">${stateOptions}</optgroup>
    `;
  }

  function getFilteredDestinations() {
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = DESTINATIONS.filter((dest) => {
      if (state.category !== "all" && dest.category !== state.category) {
        return false;
      }

      if (state.regionOrState !== "all") {
        const [kind, val] = state.regionOrState.split(":");
        if (kind === "region" && dest.region !== val) return false;
        if (kind === "state" && dest.state !== val) return false;
      }

      const crowdMeta = getCrowdMeta(dest.crowdPercent);
      if (state.crowdFilter !== "all" && crowdMeta.level !== state.crowdFilter) {
        return false;
      }

      if (query) {
        const haystack = [
          dest.name,
          dest.state,
          dest.region,
          dest.categoryLabel,
          dest.summary,
          dest.ecoHighlight,
          ...dest.tags
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }

      return true;
    });

    const sorted = [...filtered];
    switch (state.sortBy) {
      case "eco-desc":
        sorted.sort((a, b) => b.ecoScore - a.ecoScore);
        break;
      case "crowd-asc":
        sorted.sort((a, b) => a.crowdPercent - b.crowdPercent);
        break;
      case "budget-asc":
        sorted.sort((a, b) => getMinDailyCost(a) - getMinDailyCost(b));
        break;
      case "distance-asc":
        sorted.sort((a, b) => {
          const da = getDistanceToDestination(a);
          const db = getDistanceToDestination(b);
          if (da === null && db === null) return 0;
          if (da === null) return 1;
          if (db === null) return -1;
          return da - db;
        });
        break;
      case "name-asc":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        sorted.sort((a, b) => (b.ecoScore * 20 - b.crowdPercent) - (a.ecoScore * 20 - a.crowdPercent));
    }

    return sorted;
  }

  function updateTelemetrySummary() {
    const lowCrowdPlaces = DESTINATIONS.filter((d) => d.crowdPercent <= 40);
    els.metricLowCrowd.textContent = String(lowCrowdPlaces.length);

    if (lowCrowdPlaces.length > 0) {
      const topQuiet = [...lowCrowdPlaces].sort((a, b) => a.crowdPercent - b.crowdPercent).slice(0, 2);
      els.telemetryTip.textContent = `${topQuiet.map((d) => d.name).join(" & ")} currently report ≤${Math.max(...topQuiet.map((d) => d.crowdPercent))}% occupancy across ${DESTINATIONS.length} tracked hubs.`;
    } else {
      els.telemetryTip.textContent = "All tracked hubs are moderately busy—try early morning windows before 9:00 AM.";
    }
  }

  function renderDestinations() {
    if (!state.resultsVisible) {
      els.heroSection.classList.add("hero-minimal");
      els.destinationsSection.hidden = true;
      els.destinationsGrid.hidden = true;
      els.emptyState.hidden = true;
      els.destinationsGrid.innerHTML = "";
      return;
    }

    els.heroSection.classList.remove("hero-minimal");
    els.destinationsSection.hidden = false;

    const items = getFilteredDestinations();
    const categoryNames = {
      all: "All Categories",
      heritage: "Heritage",
      hills: "Hill Stations",
      spiritual: "Spiritual",
      beaches: "Beaches",
      wildlife: "Wildlife",
      adventure: "Adventure"
    };

    const headingParts = [];
    if (state.searchQuery.trim()) {
      headingParts.push(`"${state.searchQuery.trim()}"`);
    } else if (state.category !== "all") {
      headingParts.push(categoryNames[state.category] || "Filtered");
    } else {
      headingParts.push("All India");
    }
    els.resultsHeading.textContent = `${headingParts.join(" • ")} Destinations`;
    els.resultsCount.textContent = `Showing ${items.length} of ${DESTINATIONS.length} smart destinations`;

    if (items.length === 0) {
      els.destinationsGrid.innerHTML = "";
      els.destinationsGrid.hidden = true;
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    els.destinationsGrid.hidden = false;
    els.destinationsGrid.innerHTML = items
      .map((dest) => {
        const crowd = getCrowdMeta(dest.crowdPercent);
        const minDaily = getMinDailyCost(dest);
        const favorited = isFavorite(dest.id);
        const imgUri = buildScenicImageUri(dest);
        const distanceKm = getDistanceToDestination(dest);
        const distanceHtml =
          distanceKm !== null
            ? `<div class="dest-distance-row">${PIN_SVG}<span>~${distanceKm.toLocaleString("en-IN")} km from you</span></div>`
            : "";

        return `
          <article class="dest-card" data-id="${dest.id}">
            <div class="dest-visual">
              <img
                src="${imgUri}"
                alt="${dest.name}, ${dest.state} scenic illustration"
                loading="lazy"
                onerror="this.style.display='none'"
              />
              <div class="dest-badges-top">
                <span class="badge badge-live" title="Simulated real-time crowd occupancy">
                  <span class="badge-dot" style="background:${crowd.dotColor}"></span>
                  ${crowd.label} &bull; ${dest.crowdPercent}%
                </span>
                <span class="badge badge-eco" title="Sustainability score out of 5">
                  ${ECO_LEAF_SVG} Eco ${dest.ecoScore.toFixed(1)}/5
                </span>
              </div>
              <span class="dest-state-chip">${dest.state} &bull; ${dest.region}</span>
              <button
                type="button"
                class="fav-toggle-btn"
                data-fav-dest="${dest.id}"
                aria-pressed="${favorited}"
                aria-label="${favorited ? `Remove ${dest.name} from favorites` : `Save ${dest.name} to favorites`}"
                title="${favorited ? "Saved in My Saved Trips" : "Save to My Saved Trips"}"
              >
                ${HEART_SVG}
              </button>
            </div>

            <div class="dest-body">
              <div class="dest-title-row">
                <h3>${dest.name}</h3>
                <span class="dest-price">From ${formatINR(minDaily)}/day</span>
              </div>

              <p class="dest-summary">${dest.summary}</p>

              <div class="dest-crowd-row">
                <span>Best: <strong>${dest.bestSeason}</strong></span>
                <span class="badge ${crowd.className}">${dest.categoryLabel}</span>
              </div>

              ${distanceHtml}

              <p class="dest-eco-note">${dest.ecoHighlight}</p>

              <div class="dest-tags">
                ${dest.tags.map((tag) => `<span class="dest-tag">${tag}</span>`).join("")}
              </div>

              <div class="dest-actions">
                <button type="button" class="btn btn-primary btn-sm" data-plan-dest="${dest.id}">Plan Trip (&#8377;)</button>
                <button type="button" class="btn btn-secondary btn-sm" data-insight-dest="${dest.id}">View Smart Insights</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function simulateLiveCrowdFeed() {
    els.refreshCrowdBtn.classList.add("spinning");
    setTimeout(() => els.refreshCrowdBtn.classList.remove("spinning"), 600);

    DESTINATIONS.forEach((dest) => {
      const delta = Math.floor(Math.random() * 11) - 5;
      dest.crowdPercent = Math.min(92, Math.max(15, dest.crowdPercent + delta));
    });

    const now = new Date();
    const timeStr = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
    els.metricLastSync.textContent = timeStr;

    updateTelemetrySummary();
    renderDestinations();
    updateCalculatorOutput();
    showToast(`Live crowd telemetry synced across all ${DESTINATIONS.length} destinations.`);
  }

  function revealResults(options = {}) {
    state.resultsVisible = true;
    renderDestinations();
    if (options.scroll && els.destinationsSection) {
      els.destinationsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function resetAllFilters() {
    state.searchQuery = "";
    state.category = "all";
    state.regionOrState = "all";
    state.crowdFilter = "all";
    state.sortBy = "recommended";
    state.resultsVisible = true;

    els.heroSearchInput.value = "";
    els.clearSearchBtn.hidden = true;
    els.regionStateFilter.value = "all";
    els.crowdFilter.value = "all";
    els.sortSelect.value = "recommended";
    els.categoryPills.forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.category === "all");
    });

    renderDestinations();
  }

  function resetToHomeView() {
    state.searchQuery = "";
    state.category = "all";
    state.regionOrState = "all";
    state.crowdFilter = "all";
    state.sortBy = "recommended";
    state.resultsVisible = false;

    els.heroSearchInput.value = "";
    els.clearSearchBtn.hidden = true;
    els.regionStateFilter.value = "all";
    els.crowdFilter.value = "all";
    els.sortSelect.value = "recommended";
    els.categoryPills.forEach((pill) => {
      pill.classList.remove("active");
    });

    renderDestinations();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ------------------------------------------------------------------------
  // 6. Interactive INR Trip & Budget Calculator + Itinerary Generator
  // ------------------------------------------------------------------------
  function populateCalculatorOrigins() {
    const prevValue = els.calcOrigin.value;
    const options = [];

    if (state.userLocationLabel && state.userCoords) {
      options.push(
        `<option value="__detected__">Current Location (${state.userLocationLabel})</option>`
      );
    }

    if (state.customOriginHub) {
      options.push(
        `<option value="__custom__">${state.customOriginHub.label}</option>`
      );
    }

    options.push(
      `<optgroup label="Major Indian Starting Cities">${STARTING_HUBS.map(
        (hub) => `<option value="${hub.label}">${hub.label}</option>`
      ).join("")}</optgroup>`
    );

    els.calcOrigin.innerHTML = options.join("");

    if (
      state.calcOriginOverride &&
      prevValue &&
      [...els.calcOrigin.options].some((o) => o.value === prevValue)
    ) {
      els.calcOrigin.value = prevValue;
    } else if (state.userLocationLabel && state.userCoords) {
      els.calcOrigin.value = "__detected__";
    } else {
      els.calcOrigin.value = STARTING_HUBS[0].label;
    }
  }

  function getSelectedOrigin() {
    const val = els.calcOrigin.value;
    if (val === "__detected__" && state.userCoords) {
      return {
        value: "__detected__",
        label: state.userLocationLabel || "Current Location",
        shortName: (state.userLocationLabel || "Your City").split(",")[0].trim(),
        lat: state.userCoords.lat,
        lon: state.userCoords.lon
      };
    }

    if (val === "__custom__" && state.customOriginHub) {
      return {
        value: "__custom__",
        label: state.customOriginHub.label,
        shortName: state.customOriginHub.label.split(",")[0].trim(),
        lat: state.customOriginHub.lat,
        lon: state.customOriginHub.lon
      };
    }

    const hub = STARTING_HUBS.find((h) => h.label === val) || STARTING_HUBS[0];
    return {
      value: hub.label,
      label: hub.label,
      shortName: hub.label.split(",")[0].trim(),
      lat: hub.lat,
      lon: hub.lon
    };
  }

  function getSelectedTravelMode() {
    const checked = document.querySelector('input[name="travelMode"]:checked');
    return checked ? checked.value : "train";
  }

  function computeTravelOptions(routeKm, straightKm, tier, travelers, dest) {
    const isSameCity = routeKm < 25;
    if (isSameCity) {
      const zero = { perPerson: 0, total: 0 };
      return {
        train: zero,
        car: zero,
        flight: zero,
        recommended: "car",
        advice: `Same-city origin (${routeKm} km) — no intercity round-trip transit required.`
      };
    }

    const isIsland = dest.id === "andaman-nicobar";

    // Train / Bus (3AC / Volvo / Chair Car / Sleeper) round-trip
    const trainRatePerKm = tier === "backpacker" ? 1.35 : tier === "luxury" ? 4.1 : 2.35;
    const trainPerPerson = isIsland ? 0 : Math.max(500, Math.round(routeKm * 2 * trainRatePerKm));
    const trainTotal = trainPerPerson * travelers;

    // Car / Road Trip (shared per vehicle for up to 4 guests)
    const vehRatePerKm = tier === "backpacker" ? 9.5 : tier === "luxury" ? 18 : 13;
    const vehicles = Math.ceil(travelers / 4);
    const carTotal = isIsland ? 0 : Math.max(1200, Math.round(routeKm * 2 * vehRatePerKm * vehicles));
    const carPerPerson = isIsland ? 0 : Math.round(carTotal / travelers);

    // Flight (domestic round-trip airfare model)
    const flightTierMult = tier === "backpacker" ? 0.85 : tier === "luxury" ? 1.7 : 1.0;
    const flightPerPerson = Math.round((3800 + straightKm * 4.2) * flightTierMult);
    const flightTotal = flightPerPerson * travelers;

    // 3AC benchmark for clear long-haul comparison
    const train3AcBenchmark = Math.max(500, Math.round(routeKm * 2 * 2.35));

    let recommended = "train";
    let advice = "";

    if (isIsland) {
      recommended = "flight";
      advice = `Island Route (${routeKm.toLocaleString("en-IN")} km): Flight recommended (~${formatINR(flightPerPerson)}/pp round-trip to Port Blair); mainland train/road unavailable.`;
    } else if (routeKm < 500) {
      recommended = "train";
      advice = `Short Haul (<500 km • ${routeKm.toLocaleString("en-IN")} km route): Train / Bus (~${formatINR(trainPerPerson)}/pp) or Car Road Trip (~${formatINR(carPerPerson)}/pp) is faster door-to-door than flying.`;
    } else if (routeKm <= 950) {
      recommended = "train";
      const diff = Math.max(0, flightPerPerson - train3AcBenchmark);
      advice = `Mid-Distance (${routeKm.toLocaleString("en-IN")} km): Overnight 3AC Train (~${formatINR(train3AcBenchmark)}/pp) saves ~${formatINR(diff)}/pp vs Flight (~${formatINR(flightPerPerson)}/pp).`;
    } else {
      recommended = "flight";
      advice = `Long-Haul Comparison (${routeKm.toLocaleString("en-IN")} km): Flight (~${formatINR(flightPerPerson)}/pp round-trip, ~2.5–4 hrs) vs 3AC Train (~${formatINR(train3AcBenchmark)}/pp round-trip, ~24–40 hrs).`;
    }

    return {
      train: { perPerson: trainPerPerson, total: trainTotal },
      car: { perPerson: carPerPerson, total: carTotal },
      flight: { perPerson: flightPerPerson, total: flightTotal },
      recommended,
      advice
    };
  }

  function populateCalculatorDestinations() {
    els.calcDest.innerHTML = REGION_ORDER.map((region) => {
      const groupItems = DESTINATIONS.filter((d) => d.region === region);
      if (groupItems.length === 0) return "";
      const options = groupItems
        .map(
          (dest) =>
            `<option value="${dest.id}">${dest.name}, ${dest.state} (Eco ${dest.ecoScore.toFixed(1)}/5)</option>`
        )
        .join("");
      return `<optgroup label="${region} India">${options}</optgroup>`;
    }).join("");

    if (DESTINATIONS.some((d) => d.id === "jaipur")) {
      els.calcDest.value = "jaipur";
    }
  }

  function getSelectedTier() {
    const checked = document.querySelector('input[name="budgetTier"]:checked');
    return checked ? checked.value : "comfort";
  }

  function buildDayPlan(dest, dayIndex, totalDays, tier, useEcoTransit, useOffpeak) {
    const isExtended = dayIndex >= dest.days.length;
    const extendedPool = [
      {
        title: `Offbeat ${dest.name} Villages & Artisan Trail`,
        morning: `Morning cycle or electric shuttle to quiet neighboring hamlets outside ${dest.name}'s main hub.`,
        afternoon: `Interactive local craft & culinary studio visit supporting community-run cooperatives.`,
        evening: `Unwind at a low-footfall sunset ridge away from commercial viewpoints.`,
        crowdTip: `Surrounding rural circuits typically see under 25% of central town footfall.`
      },
      {
        title: `Slow Nature Reserve & Wellness Loop`,
        morning: `Guided dawn biodiversity walk with a local naturalist along lesser-known buffer trails.`,
        afternoon: `Farm-to-table regional lunch and unhurried afternoon reading/rest at your stay.`,
        evening: `Stargazing or cultural storytelling evening hosted by local residents.`,
        crowdTip: `Dawn nature trails between 6:15–8:30 AM offer maximum wildlife and stillness.`
      },
      {
        title: `Hidden Heritage & Scenic Backroads`,
        morning: `Explore lesser-visited heritage shrines, stepwells, or valley lookouts around ${dest.state}.`,
        afternoon: `Slow lunch tasting regional seasonal produce and zero-waste eco-cafe treats.`,
        evening: `Evening bazaar stroll to pick up GI-tagged local crafts before packing.`,
        crowdTip: `Backroad circuits stay fluid even during peak holiday afternoons.`
      }
    ];

    const template = isExtended
      ? extendedPool[(dayIndex - dest.days.length) % extendedPool.length]
      : dest.days[dayIndex];

    let title = template.title;
    if (dayIndex === 0) {
      title = `Arrival & ${template.title}`;
    } else if (dayIndex === totalDays - 1) {
      title = `${template.title} & Departure`;
    }

    const tierFoodNote =
      tier === "backpacker"
        ? "local street eateries & community dhabas"
        : tier === "luxury"
          ? "curated heritage courtyard dining"
          : "regional boutique cafes & slow-food kitchens";

    const transitNote = useEcoTransit
      ? "Use shared EVs, metro, or cycles where available."
      : "Point-to-point cab/auto transfers included.";

    const afternoon = isExtended
      ? `${template.afternoon} Dining highlight: ${tierFoodNote}.`
      : template.afternoon;

    const tip = useOffpeak
      ? `Beat-the-Crowd Tip: ${template.crowdTip} ${transitNote}`
      : `Smart Tip: ${transitNote}`;

    return {
      dayNumber: dayIndex + 1,
      title,
      morning: template.morning,
      afternoon,
      evening: template.evening,
      tip
    };
  }

  function updateCalculatorOutput() {
    if (DESTINATIONS.length === 0) return;

    const origin = getSelectedOrigin();
    const destId = els.calcDest.value;
    const dest = DESTINATIONS.find((d) => d.id === destId) || DESTINATIONS[0];
    const days = Number(els.calcDays.value);
    const travelers = Number(els.calcTravelers.value);
    const tier = getSelectedTier();
    let travelMode = getSelectedTravelMode();
    const useEcoTransit = els.prefEcoTransit.checked;
    const useOffpeak = els.prefOffpeak.checked;

    els.daysDisplay.textContent = `${days} ${days === 1 ? "Day" : "Days"}`;
    els.travelersDisplay.textContent = `${travelers} ${travelers === 1 ? "Guest" : "Guests"}`;

    const { straightKm, routeKm } =
      typeof dest.lat === "number" && typeof dest.lon === "number"
        ? calcRouteDistanceKm(origin.lat, origin.lon, dest.lat, dest.lon, 1.22)
        : { straightKm: 0, routeKm: 0 };

    const travelOptions = computeTravelOptions(routeKm, straightKm, tier, travelers, dest);

    // Highlight Smart Pick badge on the recommended travel mode card
    document.querySelectorAll("[data-smart-badge]").forEach((badge) => {
      badge.hidden = badge.dataset.smartBadge !== travelOptions.recommended;
    });

    // Island destination fallback if user had train/car selected
    if (dest.id === "andaman-nicobar" && travelMode !== "flight") {
      travelMode = "flight";
      const flightRadio = document.querySelector('input[name="travelMode"][value="flight"]');
      if (flightRadio) flightRadio.checked = true;
    }

    els.modeSmartAdvice.textContent = travelOptions.advice;

    const selectedTransit = travelOptions[travelMode] || travelOptions.train;
    const roundTripTransitTotal = selectedTransit.total;

    const rates = dest.tierRates[tier];
    const stayFactor = tier === "backpacker" ? travelers : Math.ceil(travelers / 2) * 1.15;
    const transitSharingFactor = useEcoTransit ? Math.max(1, travelers * 0.65) : Math.ceil(travelers / 3) * 1.1;

    const stayTotal = rates.stay * days * stayFactor;
    const foodTotal = rates.food * days * travelers;
    const stayAndMealsTotal = stayTotal + foodTotal;

    const localTransitTotal = rates.transit * days * transitSharingFactor * (useEcoTransit ? 0.85 : 1);
    const activityTotal = rates.activity * days * travelers;
    const localSightseeingTotal = localTransitTotal + activityTotal;

    const grandTotal = roundTripTransitTotal + stayAndMealsTotal + localSightseeingTotal;
    const perPerson = grandTotal / travelers;
    const dailyInDestTotal = (stayAndMealsTotal + localSightseeingTotal) / days;

    const tierNames = {
      backpacker: "Backpacker",
      comfort: "Smart Comfort",
      luxury: "Heritage Luxury"
    };

    const modeNames = {
      train: "Train / Bus",
      car: "Car / Road Trip",
      flight: "Flight"
    };

    const routeSummaryLabel = `${origin.shortName} → ${dest.name} • ${days} Days • ${travelers} ${travelers === 1 ? "Guest" : "Guests"}`;
    els.summaryDestTag.textContent = routeSummaryLabel;
    els.totalBudgetDisplay.textContent = formatINR(grandTotal);
    els.perPersonDisplay.textContent = `${formatINR(perPerson)} per person • ${tierNames[tier]} • ${modeNames[travelMode]}`;

    if (els.budgetCompactRoute) {
      els.budgetCompactRoute.textContent = routeSummaryLabel;
    }
    if (els.budgetCompactTitle) {
      els.budgetCompactTitle.textContent = `Trip Budget & Cost Breakdown — ${formatINR(grandTotal)} (${formatINR(perPerson)}/person)`;
    }

    if (els.travelModeCompactStatus) {
      els.travelModeCompactStatus.textContent =
        travelMode === travelOptions.recommended
          ? `Smart Pick Active • ${routeKm.toLocaleString("en-IN")} km`
          : `Selected • ${routeKm.toLocaleString("en-IN")} km`;
    }
    if (els.travelModeCompactTitle) {
      els.travelModeCompactTitle.textContent = `Round-Trip Travel Mode: ${modeNames[travelMode]} • ${formatINR(selectedTransit.perPerson)}/pp`;
    }
    if (els.travelModeCompactSub) {
      els.travelModeCompactSub.textContent =
        travelMode === travelOptions.recommended
          ? "Best value for this route — click Change → to switch mode"
          : `Suggested: ${modeNames[travelOptions.recommended]} — click Change → to switch`;
    }

    const tierCompactMeta = {
      backpacker: { status: "Value Focus Active", sub: "Hostels, local dhabas & shared buses" },
      comfort: { status: "Popular Tier Active", sub: "Eco-boutiques, cafes & EV/cab" },
      luxury: { status: "Premium Tier Active", sub: "Palace stays, curated dining & private SUV" }
    }[tier];
    if (els.budgetTierCompactStatus) {
      els.budgetTierCompactStatus.textContent = tierCompactMeta.status;
    }
    if (els.budgetTierCompactTitle) {
      els.budgetTierCompactTitle.textContent = `Budget Tier: ${tierNames[tier]} (Per Person / Day Base)`;
    }
    if (els.budgetTierCompactSub) {
      els.budgetTierCompactSub.textContent = tierCompactMeta.sub;
    }

    const effectiveEco = Math.min(5.0, dest.ecoScore + (useEcoTransit ? 0.2 : 0) + (travelMode === "train" ? 0.1 : 0)).toFixed(1);
    els.ecoImpactText.textContent = useEcoTransit
      ? `Eco Score ${effectiveEco}/5 • ~28% less CO₂`
      : `Eco Score ${effectiveEco}/5`;

    els.routeSummaryBanner.innerHTML = `
      <span>
        <strong>${origin.shortName} &rarr; ${dest.name}</strong>
        (${routeKm.toLocaleString("en-IN")} km route &bull; 1.22&times; Haversine)
      </span>
      <span class="route-pill-tag">
        Round-Trip ${modeNames[travelMode]}: ${formatINR(selectedTransit.perPerson)}/pp
      </span>
    `;

    const barSegments = [
      { key: "Round-Trip Transit Cost", amount: roundTripTransitTotal, color: "var(--chart-transit)" },
      { key: "Stay & Meals", amount: stayAndMealsTotal, color: "var(--chart-stay)" },
      { key: "Local Sightseeing & Entry Fees", amount: localSightseeingTotal, color: "var(--chart-activity)" }
    ];

    els.costStackedBar.innerHTML = barSegments
      .map((c) => {
        const pct = grandTotal > 0 ? ((c.amount / grandTotal) * 100).toFixed(1) : "0";
        return `<div class="bar-segment" style="width:${pct}%;background:${c.color}" title="${c.key}: ${formatINR(c.amount)} (${pct}%)"></div>`;
      })
      .join("");

    const routePairText = `${origin.shortName} &rarr; ${dest.name}`;
    const breakdownItems = [
      {
        key: "Round-Trip Transit Cost",
        sub: `${modeNames[travelMode]} • ${formatINR(selectedTransit.perPerson)}/pp`,
        amount: roundTripTransitTotal,
        color: "var(--chart-transit)",
        isTransit: true
      },
      {
        key: "Stay & Meals",
        sub: `${days}d × ${travelers} ${travelers === 1 ? "guest" : "guests"} • ${tierNames[tier]}`,
        amount: stayAndMealsTotal,
        color: "var(--chart-stay)"
      },
      {
        key: "Local Sightseeing & Entry Fees",
        sub: "Local EV/cab + entry tickets",
        amount: localSightseeingTotal,
        color: "var(--chart-activity)"
      },
      {
        key: "Grand Total",
        sub: `${formatINR(perPerson)} per person`,
        amount: grandTotal,
        color: "var(--chart-food)",
        isTotal: true
      }
    ];

    els.breakdownGrid.innerHTML = breakdownItems
      .map((c) => {
        if (c.isTransit) {
          return `
            <div class="breakdown-item breakdown-item--transit">
              <div class="breakdown-transit-main">
                <div class="breakdown-meta">
                  <span class="breakdown-label">
                    <span class="swatch" style="background:${c.color}"></span>
                    ${c.key}
                  </span>
                  <span class="breakdown-sub">${c.sub}</span>
                </div>
                <span class="breakdown-amount">${formatINR(c.amount)}</span>
              </div>
              <div class="route-inline-cta">
                <div class="route-cta-meta">
                  <span class="route-cta-chip">${routePairText}</span>
                  <small class="route-cta-note">${modeNames[travelMode]} &bull; ${routeKm.toLocaleString("en-IN")} km route</small>
                </div>
                <button
                  id="budget-confirm-route-btn"
                  type="button"
                  class="btn btn-sm route-cta-btn"
                >
                  Confirm Route &amp; Plan &rarr;
                </button>
              </div>
            </div>
          `;
        }
        const totalClass = c.isTotal ? " breakdown-item--total" : "";
        return `
          <div class="breakdown-item${totalClass}">
            <div class="breakdown-meta">
              <span class="breakdown-label">
                <span class="swatch" style="background:${c.color}"></span>
                ${c.key}
              </span>
              <span class="breakdown-sub">${c.sub}</span>
            </div>
            <span class="breakdown-amount">${formatINR(c.amount)}</span>
          </div>
        `;
      })
      .join("");

    const crowd = getCrowdMeta(dest.crowdPercent);
    els.calcCrowdNote.textContent = `Live Crowd in ${dest.name}: ${crowd.label} (${dest.crowdPercent}%) • Best window ${dest.quietWindow}`;
    const daysPlannedLabel = `${days} Days Planned`;
    els.itineraryCountBadge.textContent = daysPlannedLabel;

    if (els.itineraryCompactBadge) {
      els.itineraryCompactBadge.textContent = daysPlannedLabel;
    }
    if (els.itineraryCompactCost) {
      els.itineraryCompactCost.textContent = `${origin.shortName} → ${dest.name} (${routeKm.toLocaleString("en-IN")} km) • ${formatINR(grandTotal)}`;
    }
    if (els.itineraryCostStrip) {
      const costStripItems = [
        {
          label: "Route & Distance",
          value: `${origin.shortName} → ${dest.name} (${routeKm.toLocaleString("en-IN")} km)`
        },
        {
          label: `Round-Trip ${modeNames[travelMode]}`,
          value: `${formatINR(roundTripTransitTotal)} (${formatINR(selectedTransit.perPerson)}/pp)`
        },
        {
          label: "Stay & Meals",
          value: `${formatINR(stayAndMealsTotal)} (${days}d × ${travelers}g)`
        },
        {
          label: "Sightseeing & Entry",
          value: formatINR(localSightseeingTotal)
        },
        {
          label: "Grand Total (INR)",
          value: `${formatINR(grandTotal)} (${formatINR(perPerson)}/pp)`
        }
      ];

      els.itineraryCostStrip.innerHTML = costStripItems
        .map(
          (item) => `
            <div class="cost-strip-item">
              <small>${item.label}</small>
              <strong>${item.value}</strong>
            </div>
          `
        )
        .join("");
    }

    const dayPlans = [];
    for (let i = 0; i < days; i++) {
      dayPlans.push(buildDayPlan(dest, i, days, tier, useEcoTransit, useOffpeak));
    }

    els.itineraryList.innerHTML = dayPlans
      .map(
        (day) => `
          <article class="day-card">
            <div class="day-card-head">
              <div class="day-title">
                <span class="day-num">Day ${day.dayNumber}</span>
                <span>${day.title}</span>
              </div>
              <span class="day-cost">~${formatINR(dailyInDestTotal)} / day on-ground</span>
            </div>
            <div class="day-slots">
              <div class="day-slot"><strong>Morning:</strong> ${day.morning}</div>
              <div class="day-slot"><strong>Afternoon:</strong> ${day.afternoon}</div>
              <div class="day-slot"><strong>Evening:</strong> ${day.evening}</div>
            </div>
            ${
              day.dayNumber === 1
                ? `
              <div class="day-transit-partner">
                <div class="route-cta-meta">
                  <span class="route-cta-chip">${routePairText} (${routeKm.toLocaleString("en-IN")} km)</span>
                  <small class="route-cta-note">${modeNames[travelMode]} &bull; Day 1 arrival &amp; transit</small>
                </div>
                <button
                  id="itinerary-day1-confirm-btn"
                  type="button"
                  class="btn btn-sm route-cta-btn"
                >
                  Book Tickets &rarr;
                </button>
              </div>
            `
                : ""
            }
            <p class="day-tip">${day.tip}</p>
          </article>
        `
      )
      .join("");

    currentCalculatedPlan = {
      originValue: origin.value,
      originLabel: origin.shortName,
      destId: dest.id,
      destName: dest.name,
      state: dest.state,
      days,
      travelers,
      tier,
      tierLabel: tierNames[tier],
      travelMode,
      routeKm,
      useEcoTransit,
      useOffpeak,
      grandTotal: Math.round(grandTotal),
      perPerson: Math.round(perPerson)
    };

    lastGeneratedPlanText = [
      `TripTap — Smart India Itinerary`,
      `Route: ${origin.shortName} → ${dest.name}, ${dest.state} (${routeKm.toLocaleString("en-IN")} km via ${modeNames[travelMode]})`,
      `Duration: ${days} Days | Travelers: ${travelers} | Tier: ${tierNames[tier]}`,
      `Grand Total: ${formatINR(grandTotal)} (${formatINR(perPerson)} per person)`,
      `Breakdown: Round-Trip Transit ${formatINR(roundTripTransitTotal)}, Stay & Meals ${formatINR(stayAndMealsTotal)}, Local Sightseeing & Entry ${formatINR(localSightseeingTotal)}`,
      ``,
      ...dayPlans.map(
        (d) =>
          `Day ${d.dayNumber}: ${d.title}\n  - Morning: ${d.morning}\n  - Afternoon: ${d.afternoon}\n  - Evening: ${d.evening}\n  - ${d.tip}`
      )
    ].join("\n");
  }

  // ------------------------------------------------------------------------
  // 7. Destination Insights Modal (Weather, Currency Converter & Crowd)
  // ------------------------------------------------------------------------
  function cToF(celsius) {
    return Math.round((celsius * 9) / 5 + 32);
  }

  function formatTempRange(minC, maxC, unit) {
    if (unit === "F") {
      return `${cToF(minC)}°–${cToF(maxC)}°F`;
    }
    return `${minC}°–${maxC}°C`;
  }

  function formatConvertedCurrency(inrAmount, code) {
    const meta = CURRENCY_RATES[code] || CURRENCY_RATES.USD;
    const converted = (Number(inrAmount) || 0) * meta.rate;
    const digits = code === "JPY" ? 0 : 2;
    return `${meta.symbol}${converted.toLocaleString("en-US", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    })}`;
  }

  function openInsightsModal(destId) {
    const dest = DESTINATIONS.find((d) => d.id === destId);
    if (!dest) return;

    const crowd = getCrowdMeta(dest.crowdPercent);
    const hours = ["6 AM", "9 AM", "12 PM", "3 PM", "6 PM", "9 PM"];
    const weather = dest.weather || {
      humidity: "55%",
      terrain: dest.state,
      seasons: {
        peak: { label: `Peak (${dest.bestSeason})`, minC: 15, maxC: 28, cond: "Pleasant", note: "Ideal sightseeing window." }
      }
    };

    const seasonKeys = Object.keys(weather.seasons);
    let selectedSeasonKey = seasonKeys[0] || "peak";

    const comfortDaily =
      dest.tierRates.comfort.stay +
      dest.tierRates.comfort.food +
      dest.tierRates.comfort.transit +
      dest.tierRates.comfort.activity;
    const backpackerDaily = getMinDailyCost(dest);
    const luxuryDaily =
      dest.tierRates.luxury.stay +
      dest.tierRates.luxury.food +
      dest.tierRates.luxury.transit +
      dest.tierRates.luxury.activity;

    const favorited = isFavorite(dest.id);

    // Sync calculator with clicked destination so distance-based INR trip calculation updates live
    if (els.calcDest && els.calcDest.value !== dest.id) {
      els.calcDest.value = dest.id;
      updateCalculatorOutput();
    }

    const origin = getSelectedOrigin();
    const routeInfo =
      typeof dest.lat === "number" && typeof dest.lon === "number"
        ? calcRouteDistanceKm(origin.lat, origin.lon, dest.lat, dest.lon, 1.22)
        : null;
    const distanceBadgeHtml = routeInfo
      ? `<span class="badge badge-live">${PIN_SVG} ${routeInfo.routeKm.toLocaleString("en-IN")} km from ${origin.shortName}</span>`
      : "";

    els.modalBody.innerHTML = `
      <span class="eyebrow">${dest.state} &bull; ${dest.region} India &bull; ${dest.categoryLabel}</span>
      <div class="modal-header-actions">
        <h2 id="modal-title">${dest.name} Smart Insights</h2>
        <button
          type="button"
          class="modal-fav-btn"
          id="modal-fav-btn"
          aria-pressed="${favorited}"
        >
          ${HEART_SVG}
          <span>${favorited ? "Saved" : "Save Destination"}</span>
        </button>
      </div>

      <div class="modal-meta-row">
        <span class="badge ${crowd.className}">${crowd.label} (${dest.crowdPercent}%)</span>
        <span class="badge badge-eco">${ECO_LEAF_SVG} Eco Rating ${dest.ecoScore.toFixed(1)}/5</span>
        <span class="badge badge-live">Best Season: ${dest.bestSeason}</span>
        ${distanceBadgeHtml}
      </div>

      <p style="color:var(--text-secondary);margin-bottom:8px;">${dest.summary}</p>

      <!-- Interactive Weather & Currency Widgets -->
      <div class="insight-widgets-grid">
        <section class="insight-widget" aria-label="Interactive weather outlook">
          <div class="widget-head">
            <h3>Weather Outlook</h3>
            <div class="unit-toggle-group" role="group" aria-label="Temperature unit">
              <button type="button" class="unit-btn ${state.tempUnit === "C" ? "active" : ""}" data-temp-unit="C">&deg;C</button>
              <button type="button" class="unit-btn ${state.tempUnit === "F" ? "active" : ""}" data-temp-unit="F">&deg;F</button>
            </div>
          </div>

          <div class="weather-main-row">
            <span class="weather-temp" id="modal-weather-temp"></span>
            <span class="weather-cond" id="modal-weather-cond"></span>
          </div>

          <div class="season-pills" role="group" aria-label="Select season">
            ${Object.entries(weather.seasons)
              .map(
                ([key, s]) =>
                  `<button type="button" class="season-pill ${key === selectedSeasonKey ? "active" : ""}" data-season-key="${key}">${s.label.split(" ")[0]}</button>`
              )
              .join("")}
          </div>

          <p class="weather-meta-note" id="modal-weather-note"></p>
        </section>

        <section class="insight-widget" aria-label="Interactive INR currency converter">
          <div class="widget-head">
            <h3>INR (&#8377;) Currency Converter</h3>
            <span class="currency-rate-note">${weather.terrain}</span>
          </div>

          <div class="currency-controls">
            <input
              id="modal-inr-input"
              type="number"
              min="0"
              step="100"
              value="${comfortDaily}"
              aria-label="Amount in Indian Rupees"
            />
            <select id="modal-currency-select" aria-label="Target currency">
              ${Object.entries(CURRENCY_RATES)
                .map(
                  ([code, meta]) =>
                    `<option value="${code}" ${code === state.modalCurrency ? "selected" : ""}>${code} (${meta.symbol})</option>`
                )
                .join("")}
            </select>
          </div>

          <div class="currency-result-box">
            <span class="currency-converted-val" id="modal-converted-val"></span>
            <span class="currency-rate-note" id="modal-rate-note"></span>
          </div>

          <div class="currency-presets" aria-label="Daily tier INR presets">
            <button type="button" class="preset-btn" data-inr-preset="${backpackerDaily}">Backpacker ${formatINR(backpackerDaily)}</button>
            <button type="button" class="preset-btn" data-inr-preset="${comfortDaily}">Comfort ${formatINR(comfortDaily)}</button>
            <button type="button" class="preset-btn" data-inr-preset="${luxuryDaily}">Luxury ${formatINR(luxuryDaily)}</button>
          </div>
        </section>
      </div>

      <h3 style="font-size:1rem;">Typical Hourly Crowd Pattern</h3>
      <div class="hourly-chart" aria-label="Hourly crowd occupancy bar chart">
        ${dest.hourlyCrowd
          .map(
            (val, idx) => `
              <div class="hour-col">
                <div class="hour-bar" style="height:${Math.max(12, val)}%;" title="${hours[idx]}: ~${val}% occupancy"></div>
                <span class="hour-label">${hours[idx]}</span>
              </div>
            `
          )
          .join("")}
      </div>

      <h3 style="font-size:1rem;margin-top:12px;">Responsible &amp; Low-Crowd Tips</h3>
      <ul class="modal-list">
        ${dest.ecoInsights.map((tip) => `<li>${tip}</li>`).join("")}
      </ul>

      <button type="button" class="btn btn-primary btn-full" id="modal-plan-btn">
        Build INR (&#8377;) Itinerary for ${dest.name}
      </button>
    `;

    const weatherTempEl = document.getElementById("modal-weather-temp");
    const weatherCondEl = document.getElementById("modal-weather-cond");
    const weatherNoteEl = document.getElementById("modal-weather-note");
    const inrInputEl = document.getElementById("modal-inr-input");
    const currencySelectEl = document.getElementById("modal-currency-select");
    const convertedValEl = document.getElementById("modal-converted-val");
    const rateNoteEl = document.getElementById("modal-rate-note");
    const modalFavBtn = document.getElementById("modal-fav-btn");

    function updateWeatherWidget() {
      const season = weather.seasons[selectedSeasonKey];
      weatherTempEl.textContent = formatTempRange(season.minC, season.maxC, state.tempUnit);
      weatherCondEl.textContent = `${season.cond} • RH ${weather.humidity}`;
      weatherNoteEl.textContent = `${season.label}: ${season.note}`;
    }

    function updateCurrencyWidget() {
      const code = currencySelectEl.value;
      state.modalCurrency = code;
      const inrVal = Math.max(0, Number(inrInputEl.value) || 0);
      const rateMeta = CURRENCY_RATES[code];
      convertedValEl.textContent = formatConvertedCurrency(inrVal, code);
      rateNoteEl.textContent = `${formatINR(inrVal)} ≈ ${convertedValEl.textContent} (1 INR ≈ ${rateMeta.rate} ${code}, ref. rate)`;
    }

    updateWeatherWidget();
    updateCurrencyWidget();

    els.modalBody.querySelectorAll("[data-temp-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tempUnit = btn.dataset.tempUnit;
        els.modalBody.querySelectorAll("[data-temp-unit]").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        updateWeatherWidget();
      });
    });

    els.modalBody.querySelectorAll("[data-season-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedSeasonKey = btn.dataset.seasonKey;
        els.modalBody.querySelectorAll("[data-season-key]").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        updateWeatherWidget();
      });
    });

    inrInputEl.addEventListener("input", updateCurrencyWidget);
    currencySelectEl.addEventListener("change", updateCurrencyWidget);

    els.modalBody.querySelectorAll("[data-inr-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        inrInputEl.value = btn.dataset.inrPreset;
        updateCurrencyWidget();
      });
    });

    modalFavBtn.addEventListener("click", () => {
      toggleFavorite(dest.id);
      const nowFav = isFavorite(dest.id);
      modalFavBtn.setAttribute("aria-pressed", String(nowFav));
      modalFavBtn.querySelector("span").textContent = nowFav ? "Saved" : "Save Destination";
    });

    els.modalBackdrop.hidden = false;
    els.modalCloseBtn.focus();

    document.getElementById("modal-plan-btn").addEventListener("click", () => {
      closeInsightsModal();
      selectDestinationInCalculator(dest.id);
    });
  }

  function closeInsightsModal() {
    els.modalBackdrop.hidden = true;
  }

  function selectDestinationInCalculator(destId) {
    els.calcDest.value = destId;
    setPlannerVisibility(true, { scroll: true, syncFromBooking: false });
    showToast(`Loaded ${els.calcDest.options[els.calcDest.selectedIndex].text.split(",")[0]} into the INR planner.`);
  }

  // ------------------------------------------------------------------------
  // 8. Event Wiring & Initialization
  // ------------------------------------------------------------------------
  function bindEvents() {
    els.themeToggle.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    els.locationPill.addEventListener("click", () => {
      const isOpen = !els.locationPopover.hidden;
      setLocationPopover(!isOpen);
      if (!isOpen) {
        requestUserLocation({ manual: true });
      }
    });

    els.autoDetectLocationBtn.addEventListener("click", () => {
      setLocationPopover(false);
      requestUserLocation({ manual: true });
    });

    els.manualLocationForm.addEventListener("submit", (e) => {
      e.preventDefault();
      selectManualCity(els.manualCityInput.value);
    });

    els.manualCitySelect.addEventListener("change", () => {
      if (els.manualCitySelect.value) {
        selectManualCity(els.manualCitySelect.value);
      }
    });

    document.addEventListener("click", (e) => {
      if (!els.locationPopover.hidden && !els.locationWrap.contains(e.target)) {
        setLocationPopover(false);
      }
    });

    els.mobileMenuBtn.addEventListener("click", () => {
      const isOpen = els.mobileMenuBtn.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isOpen);
    });

    els.mobileDrawer.addEventListener("click", (e) => {
      if (e.target.matches("a")) {
        setMobileMenu(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1180) {
        setMobileMenu(false);
      }
    });

    // Smooth scroll to top for brand & footer "Back to top" links
    document.querySelectorAll('a[href="#top"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        setMobileMenu(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // Navbar "Plan Trip / INR Budget & Itinerary" links reveal planner cleanly
    document.querySelectorAll('a[href="#calculator"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        setMobileMenu(false);
        setPlannerVisibility(true, { scroll: true, syncFromBooking: true });
      });
    });

    // Direct In-App Route & Ticket Planning Widget
    if (els.bookingFromInput) {
      els.bookingFromInput.addEventListener("input", () => {
        state.bookingFromEdited = els.bookingFromInput.value.trim().length > 0;
      });
    }

    if (els.bookingSwapBtn) {
      els.bookingSwapBtn.addEventListener("click", () => {
        if (!els.bookingFromInput || !els.bookingToInput) return;
        const fromVal = els.bookingFromInput.value;
        els.bookingFromInput.value = els.bookingToInput.value;
        els.bookingToInput.value = fromVal;
        state.bookingFromEdited = els.bookingFromInput.value.trim().length > 0;
      });
    }

    if (els.busBookingForm) {
      els.busBookingForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fromVal = (els.bookingFromInput ? els.bookingFromInput.value : "").trim();
        const toVal = (els.bookingToInput ? els.bookingToInput.value : "").trim();
        const dateVal = els.bookingDateInput ? els.bookingDateInput.value : "";

        if (!fromVal) {
          showToast("Please select or enter your Starting From city.");
          if (els.bookingFromInput) els.bookingFromInput.focus();
          return;
        }
        if (!toVal) {
          showToast("Please select or enter a Destination city.");
          if (els.bookingToInput) els.bookingToInput.focus();
          return;
        }

        let formattedDate = "your selected date";
        if (dateVal) {
          const parsedDate = new Date(`${dateVal}T00:00:00`);
          if (!Number.isNaN(parsedDate.getTime())) {
            formattedDate = parsedDate.toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric"
            });
          }
        }

        const shortFrom = fromVal.split(",")[0].trim();
        const shortTo = toVal.split(",")[0].trim();
        setPlannerVisibility(true, { scroll: true, syncFromBooking: true });
        setSectionExpanded(els.budgetCompactCard, els.budgetExpandedPanel, true);
        setSectionExpanded(els.itineraryCompactCard, els.itineraryExpandedPanel, true);
        showToast(`Route selected: ${shortFrom} → ${shortTo} on ${formattedDate}`);
      });
    }

    if (els.breakdownGrid) {
      els.breakdownGrid.addEventListener("click", (e) => {
        if (e.target.closest("#budget-confirm-route-btn")) {
          setSectionExpanded(els.itineraryCompactCard, els.itineraryExpandedPanel, true);
          if (els.itineraryExpandedPanel) {
            els.itineraryExpandedPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
          showToast("Day-Wise Smart Itinerary synced for your route.");
        }
      });
    }

    if (els.itineraryList) {
      els.itineraryList.addEventListener("click", (e) => {
        if (e.target.closest("#itinerary-day1-confirm-btn")) {
          setSectionExpanded(els.budgetCompactCard, els.budgetExpandedPanel, true);
          if (els.budgetExpandedPanel) {
            els.budgetExpandedPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
          showToast("Transit & full INR route breakdown ready.");
        }
      });
    }

    if (els.itineraryConfirmRouteBtn) {
      els.itineraryConfirmRouteBtn.addEventListener("click", () => {
        const origin = getSelectedOrigin();
        const dest = DESTINATIONS.find((d) => d.id === els.calcDest.value) || DESTINATIONS[0];
        setSectionExpanded(els.budgetCompactCard, els.budgetExpandedPanel, true);
        if (els.budgetExpandedPanel) {
          els.budgetExpandedPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        showToast(`Route confirmed: ${origin.shortName} → ${dest.name}`);
      });
    }

    if (els.openPlannerBtn) {
      els.openPlannerBtn.addEventListener("click", () => {
        setPlannerVisibility(true, { scroll: true, syncFromBooking: true });
      });
    }

    if (els.backToBookingBtn) {
      els.backToBookingBtn.addEventListener("click", () => {
        setPlannerVisibility(false, { scroll: true });
      });
    }

    // Navbar "Destinations" links reveal all 51 cards cleanly
    document.querySelectorAll('a[href="#destinations"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        if (!state.resultsVisible) {
          state.category = "all";
          els.categoryPills.forEach((p) => p.classList.toggle("active", p.dataset.category === "all"));
          revealResults({ scroll: true });
        } else {
          els.destinationsSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    // Hero Search (reveals matching destination cards as soon as user interacts)
    els.heroSearchInput.addEventListener("input", () => {
      state.searchQuery = els.heroSearchInput.value;
      els.clearSearchBtn.hidden = state.searchQuery.length === 0;
      if (state.searchQuery.trim().length > 0) {
        revealResults({ scroll: false });
      } else if (state.resultsVisible) {
        renderDestinations();
      }
    });

    els.clearSearchBtn.addEventListener("click", () => {
      state.searchQuery = "";
      els.heroSearchInput.value = "";
      els.clearSearchBtn.hidden = true;
      renderDestinations();
      els.heroSearchInput.focus();
    });

    els.heroSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      state.searchQuery = els.heroSearchInput.value;
      if (state.category === "all") {
        els.categoryPills.forEach((p) => p.classList.toggle("active", p.dataset.category === "all"));
      }
      revealResults({ scroll: true });
    });

    els.quickChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const term = chip.dataset.quickSearch || "";
        els.heroSearchInput.value = term;
        state.searchQuery = term;
        els.clearSearchBtn.hidden = false;
        state.category = "all";
        state.regionOrState = "all";
        els.regionStateFilter.value = "all";
        els.categoryPills.forEach((p) => p.classList.toggle("active", p.dataset.category === "all"));
        revealResults({ scroll: true });
      });
    });

    els.refreshCrowdBtn.addEventListener("click", simulateLiveCrowdFeed);

    // Filter controls
    els.categoryPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        state.category = pill.dataset.category;
        els.categoryPills.forEach((p) => p.classList.toggle("active", p === pill));
        revealResults({ scroll: true });
      });
    });

    els.regionStateFilter.addEventListener("change", () => {
      state.regionOrState = els.regionStateFilter.value;
      revealResults({ scroll: false });
    });

    els.crowdFilter.addEventListener("change", () => {
      state.crowdFilter = els.crowdFilter.value;
      revealResults({ scroll: false });
    });

    els.sortSelect.addEventListener("change", () => {
      state.sortBy = els.sortSelect.value;
      revealResults({ scroll: false });
    });

    els.backToHomeBtn.addEventListener("click", resetToHomeView);
    els.emptyResetBtn.addEventListener("click", resetAllFilters);
    els.emptyHomeBtn.addEventListener("click", resetToHomeView);

    // Destination card actions
    els.destinationsGrid.addEventListener("click", (e) => {
      const favBtn = e.target.closest("[data-fav-dest]");
      if (favBtn) {
        toggleFavorite(favBtn.dataset.favDest);
        return;
      }
      const planBtn = e.target.closest("[data-plan-dest]");
      if (planBtn) {
        selectDestinationInCalculator(planBtn.dataset.planDest);
        return;
      }
      const insightBtn = e.target.closest("[data-insight-dest]");
      if (insightBtn) {
        openInsightsModal(insightBtn.dataset.insightDest);
        return;
      }
      const cardVisualOrTitle = e.target.closest(".dest-visual, .dest-title-row h3");
      if (cardVisualOrTitle) {
        const card = cardVisualOrTitle.closest(".dest-card");
        if (card && card.dataset.id) {
          openInsightsModal(card.dataset.id);
        }
      }
    });

    // Calculator live updates
    els.calcOrigin.addEventListener("change", () => {
      state.calcOriginOverride = els.calcOrigin.value !== "__detected__";
      updateCalculatorOutput();
    });

    [els.calcDest, els.calcDays, els.calcTravelers, els.prefEcoTransit, els.prefOffpeak].forEach((input) => {
      input.addEventListener("input", updateCalculatorOutput);
      input.addEventListener("change", updateCalculatorOutput);
    });

    els.modeRadios.forEach((radio) => {
      radio.addEventListener("change", updateCalculatorOutput);
    });

    els.tierRadios.forEach((radio) => {
      radio.addEventListener("change", updateCalculatorOutput);
    });

    els.calcForm.addEventListener("submit", (e) => {
      e.preventDefault();
      updateCalculatorOutput();
      setSectionExpanded(els.itineraryCompactCard, els.itineraryExpandedPanel, true);
      if (els.itineraryExpandedPanel) {
        els.itineraryExpandedPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      showToast("Custom INR itinerary updated.");
    });

    bindCollapsiblePanel({
      compactCard: els.travelModeCompactCard,
      expandBtn: els.travelModeExpandBtn,
      expandedPanel: els.travelModeExpandedPanel,
      backBtns: [els.travelModeBackTopBtn, els.travelModeBackBottomBtn]
    });

    bindCollapsiblePanel({
      compactCard: els.budgetTierCompactCard,
      expandBtn: els.budgetTierExpandBtn,
      expandedPanel: els.budgetTierExpandedPanel,
      backBtns: [els.budgetTierBackTopBtn, els.budgetTierBackBottomBtn]
    });

    bindCollapsiblePanel({
      compactCard: els.budgetCompactCard,
      expandBtn: els.budgetExpandBtn,
      expandedPanel: els.budgetExpandedPanel,
      backBtns: [els.budgetBackTopBtn, els.budgetBackBottomBtn]
    });

    bindCollapsiblePanel({
      compactCard: els.itineraryCompactCard,
      expandBtn: els.itineraryExpandBtn,
      expandedPanel: els.itineraryExpandedPanel,
      backBtns: [els.itineraryBackTopBtn, els.itineraryBackBottomBtn]
    });

    bindCollapsiblePanel({
      compactCard: els.helpCompactCard,
      expandBtn: els.helpExpandBtn,
      expandedPanel: els.helpExpandedPanel,
      backBtns: [els.helpBackBtn]
    });

    if (els.supportEmailLink) {
      els.supportEmailLink.addEventListener("click", (e) => {
        e.stopPropagation();
      });
    }

    document.querySelectorAll('a[href="#help-contact"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        setMobileMenu(false);
        setSectionExpanded(els.helpCompactCard, els.helpExpandedPanel, true);
        const helpEl = document.getElementById("help-contact");
        if (helpEl) {
          helpEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    // Save, Copy & Print itinerary
    async function copyGeneratedPlan() {
      try {
        await navigator.clipboard.writeText(lastGeneratedPlanText);
        showToast("Itinerary copied to clipboard!");
      } catch {
        showToast("Copy unavailable in this context—use Print / PDF.");
      }
    }

    [els.saveItineraryBtn, els.itinerarySaveBtn].forEach((btn) => {
      if (btn) btn.addEventListener("click", saveCurrentItinerary);
    });

    [els.copyItineraryBtn, els.itineraryCopyBtn].forEach((btn) => {
      if (btn) btn.addEventListener("click", copyGeneratedPlan);
    });

    els.printItineraryBtn.addEventListener("click", () => {
      window.print();
    });

    // Direct Help, Email Copy & On-Website Chat
    if (els.copySupportEmailBtn) {
      els.copySupportEmailBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(SUPPORT_EMAIL);
          showToast(`Copied ${SUPPORT_EMAIL} to clipboard!`);
        } catch {
          showToast(`Email: ${SUPPORT_EMAIL}`);
        }
      });
    }

    if (els.helpOwnerToggleBtn) {
      els.helpOwnerToggleBtn.addEventListener("click", () => {
        state.helpOwnerDeskOpen = !state.helpOwnerDeskOpen;
        if (firebaseChatClient) {
          firebaseChatClient.refreshSubscriptions();
        }
        renderHelpChat();
      });
    }

    if (els.ownerThreadSelect) {
      els.ownerThreadSelect.addEventListener("change", () => {
        state.activeOwnerThreadId = els.ownerThreadSelect.value;
        if (firebaseChatClient) {
          firebaseChatClient.subscribeActiveThread(state.activeOwnerThreadId);
        }
      });
    }

    if (els.ownerAvailabilityBtn) {
      els.ownerAvailabilityBtn.addEventListener("click", async () => {
        const nextAvail = !state.helpOwnerAvailable;
        state.helpOwnerAvailable = nextAvail;
        persistHelpChatState({ broadcast: true });
        renderHelpChat();
        if (firebaseChatClient && state.chatStorageMode === "firestore") {
          await firebaseChatClient.setAvailability(nextAvail);
        }
        showToast(
          nextAvail
            ? "Support status set to Available Now."
            : "Support status set to Away (new messages marked Pending)."
        );
      });
    }

    if (els.ownerClearChatBtn) {
      els.ownerClearChatBtn.addEventListener("click", async () => {
        state.helpMessages = [buildDefaultHelpGreeting()];
        persistHelpChatState({ broadcast: true });
        renderHelpChat();
        if (firebaseChatClient && state.chatStorageMode === "firestore") {
          await firebaseChatClient.clearThread(getTargetChatThreadId());
        }
        showToast("Help chat thread reset.");
      });
    }

    if (els.helpChatForm) {
      els.helpChatForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const messageText = (els.helpMessageInput ? els.helpMessageInput.value : "").trim();
        if (!messageText) {
          showToast("Please type a message before sending.");
          if (els.helpMessageInput) els.helpMessageInput.focus();
          return;
        }

        const senderVal =
          (els.helpSenderInput ? els.helpSenderInput.value : "").trim() ||
          (state.currentUser ? state.currentUser.displayName : "Traveler");

        if (els.helpMessageInput) {
          els.helpMessageInput.value = "";
        }

        if (firebaseChatClient && state.chatStorageMode === "firestore") {
          const savedCloud = await firebaseChatClient.sendVisitorMessage({
            threadId: getActiveVisitorThreadId(),
            sender: senderVal,
            email: state.currentUser ? state.currentUser.email || "" : "",
            text: messageText
          });
          if (!savedCloud) {
            state.helpMessages.push({
              id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              role: "visitor",
              sender: senderVal,
              text: messageText,
              createdAt: new Date().toISOString(),
              status: "pending"
            });
            persistHelpChatState({ broadcast: true });
            renderHelpChat({ scrollToBottom: true });
          }
        } else {
          state.helpMessages.push({
            id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            role: "visitor",
            sender: senderVal,
            text: messageText,
            createdAt: new Date().toISOString(),
            status: "pending"
          });
          persistHelpChatState({ broadcast: true });
          renderHelpChat({ scrollToBottom: true });
        }

        showToast(
          state.helpOwnerAvailable
            ? "Message sent directly to Ankleshwar — waiting for reply."
            : "Message marked Pending — Ankleshwar will reply here when available."
        );
      });
    }

    if (els.helpOwnerReplyForm) {
      els.helpOwnerReplyForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const replyText = (els.ownerReplyInput ? els.ownerReplyInput.value : "").trim();
        if (!replyText) {
          showToast("Please enter a reply first.");
          if (els.ownerReplyInput) els.ownerReplyInput.focus();
          return;
        }

        if (els.ownerReplyInput) {
          els.ownerReplyInput.value = "";
        }

        if (firebaseChatClient && state.chatStorageMode === "firestore") {
          const repliedCloud = await firebaseChatClient.sendOwnerReply({
            threadId: getTargetChatThreadId(),
            text: replyText
          });
          if (!repliedCloud) {
            applyLocalOwnerReply(replyText);
          }
        } else {
          applyLocalOwnerReply(replyText);
        }

        showToast("Reply posted directly in chat — pending messages resolved.");
      });
    }

    if (helpBroadcastChannel) {
      helpBroadcastChannel.addEventListener("message", () => {
        loadHelpChatState();
        renderHelpChat({ scrollToBottom: true });
      });
    }

    window.addEventListener("storage", (e) => {
      if (e.key === STORAGE_KEYS.helpChat) {
        loadHelpChatState();
        renderHelpChat({ scrollToBottom: true });
      }
    });

    // Saved Trips Drawer
    els.savedTripsBtn.addEventListener("click", () => openSavedDrawer());
    els.mobileSavedTripsBtn.addEventListener("click", () => {
      setMobileMenu(false);
      openSavedDrawer();
    });
    els.savedDrawerClose.addEventListener("click", closeSavedDrawer);
    els.savedDrawerBackdrop.addEventListener("click", (e) => {
      if (e.target === els.savedDrawerBackdrop) {
        closeSavedDrawer();
      }
    });
    els.savedDrawerTabs.forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        openSavedDrawer(tabBtn.dataset.drawerTab);
      });
    });
    els.clearSavedBtn.addEventListener("click", clearAllSaved);

    els.savedDrawerBody.addEventListener("click", (e) => {
      const planBtn = e.target.closest("[data-drawer-plan]");
      if (planBtn) {
        closeSavedDrawer();
        selectDestinationInCalculator(planBtn.dataset.drawerPlan);
        return;
      }
      const insightBtn = e.target.closest("[data-drawer-insight]");
      if (insightBtn) {
        closeSavedDrawer();
        openInsightsModal(insightBtn.dataset.drawerInsight);
        return;
      }
      const unfavBtn = e.target.closest("[data-drawer-unfav]");
      if (unfavBtn) {
        toggleFavorite(unfavBtn.dataset.drawerUnfav);
        return;
      }
      const loadTripBtn = e.target.closest("[data-load-trip]");
      if (loadTripBtn) {
        loadSavedItinerary(loadTripBtn.dataset.loadTrip);
        return;
      }
      const deleteTripBtn = e.target.closest("[data-delete-trip]");
      if (deleteTripBtn) {
        deleteSavedItinerary(deleteTripBtn.dataset.deleteTrip);
      }
    });

    // Auth, Fallback Alert & Welcome Modal
    els.googleLoginBtn.addEventListener("click", () => handleGoogleSignIn(false));
    els.navSignoutBtn.addEventListener("click", handleSignOut);
    els.mobileSigninBtn.addEventListener("click", () => {
      setMobileMenu(false);
      handleGoogleSignIn(false);
    });
    els.mobileSignoutBtn.addEventListener("click", handleSignOut);
    els.firebaseAlertClose.addEventListener("click", () => {
      els.firebaseFallbackAlert.hidden = true;
    });

    els.welcomeGoogleBtn.addEventListener("click", () => handleGoogleSignIn(true));
    els.welcomeGuestBtn.addEventListener("click", dismissWelcomeModal);
    els.welcomeCloseBtn.addEventListener("click", dismissWelcomeModal);
    els.welcomeModal.addEventListener("click", (e) => {
      if (e.target === els.welcomeModal) {
        dismissWelcomeModal();
      }
    });

    // Scroll to Top floating button
    function updateScrollTopBtn() {
      if (!els.scrollTopBtn) return;
      els.scrollTopBtn.classList.toggle("is-visible", window.scrollY > 300);
    }

    window.addEventListener("scroll", updateScrollTopBtn, { passive: true });
    updateScrollTopBtn();

    if (els.scrollTopBtn) {
      els.scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Modal closing
    els.modalCloseBtn.addEventListener("click", closeInsightsModal);
    els.modalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.modalBackdrop) {
        closeInsightsModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!els.welcomeModal.hidden) {
          dismissWelcomeModal();
        }
        if (!els.locationPopover.hidden) {
          setLocationPopover(false);
        }
        if (!els.savedDrawerBackdrop.hidden) {
          closeSavedDrawer();
        }
        if (!els.modalBackdrop.hidden) {
          closeInsightsModal();
        }
        if (!els.mobileDrawer.hidden) {
          setMobileMenu(false);
        }
      }
    });
  }

  function setSectionExpanded(compactCard, expandedPanel, expanded, { scrollBack = false } = {}) {
    if (!expandedPanel || !compactCard) return;
    const isExpanded = Boolean(expanded);
    expandedPanel.hidden = !isExpanded;
    compactCard.hidden = isExpanded;
    compactCard.setAttribute("aria-expanded", String(isExpanded));

    if (!isExpanded && scrollBack) {
      compactCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function bindCollapsiblePanel({ compactCard, expandBtn, expandedPanel, backBtns = [] }) {
    if (compactCard) {
      compactCard.addEventListener("click", () => {
        setSectionExpanded(compactCard, expandedPanel, true);
      });
      compactCard.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setSectionExpanded(compactCard, expandedPanel, true);
        }
      });
    }

    if (expandBtn) {
      expandBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setSectionExpanded(compactCard, expandedPanel, true);
      });
    }

    backBtns.forEach((btn) => {
      if (btn) {
        btn.addEventListener("click", () => {
          setSectionExpanded(compactCard, expandedPanel, false, { scrollBack: true });
        });
      }
    });
  }

  function formatLocalDateISO(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function populateBookingDatalists() {
    const seenFrom = new Set();
    const fromOptions = [];
    const addFromCity = (label) => {
      const clean = (label || "").trim();
      if (!clean || seenFrom.has(clean.toLowerCase())) return;
      seenFrom.add(clean.toLowerCase());
      fromOptions.push(`<option value="${clean}"></option>`);
    };

    if (state.userLocationLabel) {
      addFromCity(state.userLocationLabel);
    }
    STARTING_HUBS.forEach((hub) => addFromCity(hub.label));
    DESTINATIONS.forEach((dest) => addFromCity(`${dest.name}, ${dest.state}`));

    if (els.bookingFromDatalist) {
      els.bookingFromDatalist.innerHTML = fromOptions.join("");
    }

    const seenTo = new Set();
    const toOptions = [];
    const addToCity = (label) => {
      const clean = (label || "").trim();
      if (!clean || seenTo.has(clean.toLowerCase())) return;
      seenTo.add(clean.toLowerCase());
      toOptions.push(`<option value="${clean}"></option>`);
    };

    DESTINATIONS.forEach((dest) => addToCity(`${dest.name}, ${dest.state}`));
    STARTING_HUBS.forEach((hub) => addToCity(hub.label));

    if (els.bookingToDatalist) {
      els.bookingToDatalist.innerHTML = toOptions.join("");
    }
  }

  function syncBookingOriginWithLocation() {
    populateBookingDatalists();
    if (!els.bookingFromInput) return;
    if (!state.bookingFromEdited) {
      els.bookingFromInput.value = state.userLocationLabel || STARTING_HUBS[0].label;
    }
  }

  function initBookingWidget() {
    populateBookingDatalists();
    if (els.bookingFromInput && !els.bookingFromInput.value.trim()) {
      els.bookingFromInput.value = state.userLocationLabel || STARTING_HUBS[0].label;
    }
    if (els.bookingDateInput) {
      const today = new Date();
      const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
      els.bookingDateInput.min = formatLocalDateISO(today);
      if (!els.bookingDateInput.value) {
        els.bookingDateInput.value = formatLocalDateISO(tomorrow);
      }
    }
  }

  function syncBookingFieldsToCalculator() {
    const rawFrom = (els.bookingFromInput ? els.bookingFromInput.value : "").trim();
    const rawTo = (els.bookingToInput ? els.bookingToInput.value : "").trim();

    if (rawFrom && els.calcOrigin) {
      const fromLower = rawFrom.toLowerCase();
      const fromShort = rawFrom.split(",")[0].trim().toLowerCase();

      if (
        state.userLocationLabel &&
        state.userCoords &&
        (state.userLocationLabel.toLowerCase() === fromLower ||
          state.userLocationLabel.split(",")[0].trim().toLowerCase() === fromShort)
      ) {
        if ([...els.calcOrigin.options].some((o) => o.value === "__detected__")) {
          els.calcOrigin.value = "__detected__";
          state.calcOriginOverride = false;
        }
      } else {
        const hubMatch =
          STARTING_HUBS.find((h) => h.label.toLowerCase() === fromLower) ||
          STARTING_HUBS.find((h) => h.label.split(",")[0].trim().toLowerCase() === fromShort) ||
          STARTING_HUBS.find((h) => h.label.toLowerCase().includes(fromShort));

        if (hubMatch) {
          els.calcOrigin.value = hubMatch.label;
          state.calcOriginOverride = true;
        } else {
          const destAsOrigin = DESTINATIONS.find(
            (d) =>
              `${d.name}, ${d.state}`.toLowerCase() === fromLower ||
              d.name.toLowerCase() === fromShort
          );
          if (destAsOrigin && typeof destAsOrigin.lat === "number" && typeof destAsOrigin.lon === "number") {
            state.customOriginHub = {
              label: `${destAsOrigin.name}, ${destAsOrigin.state}`,
              lat: destAsOrigin.lat,
              lon: destAsOrigin.lon
            };
            state.calcOriginOverride = true;
            populateCalculatorOrigins();
            els.calcOrigin.value = "__custom__";
          }
        }
      }
    }

    if (rawTo && els.calcDest) {
      const toLower = rawTo.toLowerCase();
      const toShort = rawTo.split(",")[0].trim().toLowerCase();
      const destMatch =
        DESTINATIONS.find((d) => `${d.name}, ${d.state}`.toLowerCase() === toLower) ||
        DESTINATIONS.find((d) => d.name.toLowerCase() === toLower || d.name.toLowerCase() === toShort) ||
        DESTINATIONS.find(
          (d) => d.name.toLowerCase().includes(toShort) || d.state.toLowerCase() === toShort
        );

      if (destMatch) {
        els.calcDest.value = destMatch.id;
      }
    }
  }

  function setPlannerVisibility(visible, { scroll = true, syncFromBooking = false } = {}) {
    if (!els.calculatorSection) return;
    const isOpen = Boolean(visible);

    if (isOpen && syncFromBooking) {
      syncBookingFieldsToCalculator();
    }

    els.calculatorSection.hidden = !isOpen;

    if (isOpen) {
      updateCalculatorOutput();
      if (scroll) {
        els.calculatorSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else if (scroll) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildDefaultHelpGreeting() {
    return {
      id: "msg-welcome",
      role: "owner",
      sender: "Ankleshwar",
      text: `Hi! Ask anything about TripTap routes, fares, or INR plans. If I am available I will reply directly here; otherwise your message stays Pending until I return (${SUPPORT_EMAIL}).`,
      createdAt: new Date().toISOString(),
      status: "replied"
    };
  }

  function loadHelpChatState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.helpChat);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          state.helpOwnerAvailable = Boolean(parsed.ownerAvailable);
          state.helpMessages =
            Array.isArray(parsed.messages) && parsed.messages.length > 0
              ? parsed.messages
              : [buildDefaultHelpGreeting()];
          return;
        }
      }
    } catch {
      // Fall back to fresh default chat state
    }
    state.helpOwnerAvailable = false;
    state.helpMessages = [buildDefaultHelpGreeting()];
  }

  function persistHelpChatState({ broadcast = false } = {}) {
    try {
      localStorage.setItem(
        STORAGE_KEYS.helpChat,
        JSON.stringify({
          ownerAvailable: state.helpOwnerAvailable,
          messages: state.helpMessages
        })
      );
      if (broadcast && helpBroadcastChannel) {
        helpBroadcastChannel.postMessage({ type: "help-sync", ts: Date.now() });
      }
    } catch {
      // Ignore storage quota errors
    }
  }

  function formatHelpTimestamp(isoStr) {
    const dt = isoStr ? new Date(isoStr) : null;
    if (!dt || Number.isNaN(dt.getTime())) return "Just now";
    return dt.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  }

  let firebaseChatClient = null;

  function getOrCreateGuestChatId() {
    try {
      const existing = localStorage.getItem(STORAGE_KEYS.helpClientId);
      if (existing && existing.trim()) return existing.trim();
      const created = `guest_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
      localStorage.setItem(STORAGE_KEYS.helpClientId, created);
      return created;
    } catch {
      return `guest_session_${Date.now().toString(36)}`;
    }
  }

  function getActiveVisitorThreadId() {
    if (
      state.currentUser &&
      state.currentUser.uid &&
      (state.currentUser.email || "").toLowerCase() !== SUPPORT_EMAIL
    ) {
      return `user_${state.currentUser.uid}`;
    }
    return getOrCreateGuestChatId();
  }

  function getTargetChatThreadId() {
    if (state.helpOwnerDeskOpen && state.activeOwnerThreadId) {
      return state.activeOwnerThreadId;
    }
    return getActiveVisitorThreadId();
  }

  function applyLocalOwnerReply(replyText) {
    state.helpMessages = state.helpMessages.map((msg) =>
      msg.role === "visitor" && msg.status === "pending"
        ? { ...msg, status: "replied" }
        : msg
    );
    state.helpMessages.push({
      id: `reply-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      role: "owner",
      sender: "Ankleshwar",
      text: replyText,
      createdAt: new Date().toISOString(),
      status: "replied"
    });
    persistHelpChatState({ broadcast: true });
    renderHelpChat({ scrollToBottom: true });
  }

  function initFirestoreHelpChat(app, firestoreMod) {
    const {
      getFirestore,
      doc,
      collection,
      addDoc,
      setDoc,
      getDocs,
      query,
      orderBy,
      where,
      onSnapshot,
      writeBatch,
      increment
    } = firestoreMod;

    const db = getFirestore(app);
    let unsubStatus = null;
    let unsubMessages = null;
    let unsubOwnerThreads = null;
    let subscribedThreadId = "";

    function fallbackToLocal(reason) {
      state.chatStorageMode = "local";
      if (reason) {
        console.info("Help chat using local backup:", reason);
      }
      loadHelpChatState();
      renderHelpChat();
    }

    function subscribeStatus() {
      if (unsubStatus) unsubStatus();
      const statusRef = doc(db, "supportConfig", "status");
      unsubStatus = onSnapshot(
        statusRef,
        (snap) => {
          state.chatStorageMode = "firestore";
          if (snap.exists()) {
            const data = snap.data();
            state.helpOwnerAvailable = Boolean(data.available);
          }
          renderHelpChat();
        },
        (err) => {
          fallbackToLocal(err && err.code ? err.code : "status-listener-error");
        }
      );
    }

    function subscribeActiveThread(threadId) {
      const targetId = threadId || getActiveVisitorThreadId();
      if (subscribedThreadId === targetId && unsubMessages) return;
      if (unsubMessages) {
        unsubMessages();
        unsubMessages = null;
      }
      subscribedThreadId = targetId;

      const msgsRef = collection(db, "supportThreads", targetId, "messages");
      const q = query(msgsRef, orderBy("createdAtMs", "asc"));
      unsubMessages = onSnapshot(
        q,
        (snapshot) => {
          state.chatStorageMode = "firestore";
          const cloudMsgs = snapshot.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              role: data.role === "owner" ? "owner" : "visitor",
              sender: data.sender || (data.role === "owner" ? "Ankleshwar" : "Traveler"),
              text: data.text || "",
              createdAt: data.createdAtMs ? new Date(data.createdAtMs).toISOString() : new Date().toISOString(),
              status: data.status === "replied" ? "replied" : "pending"
            };
          });
          state.helpMessages = cloudMsgs.length > 0 ? cloudMsgs : [buildDefaultHelpGreeting()];
          renderHelpChat({ scrollToBottom: true });
        },
        (err) => {
          fallbackToLocal(err && err.code ? err.code : "thread-listener-error");
        }
      );
    }

    function subscribeOwnerThreads() {
      const isSignedOwner = (state.currentUser?.email || "").toLowerCase() === SUPPORT_EMAIL;
      if (!isSignedOwner) {
        if (unsubOwnerThreads) {
          unsubOwnerThreads();
          unsubOwnerThreads = null;
        }
        state.ownerThreads = [];
        return;
      }
      if (unsubOwnerThreads) return;

      const threadsQuery = query(collection(db, "supportThreads"), orderBy("lastMessageAtMs", "desc"));
      unsubOwnerThreads = onSnapshot(
        threadsQuery,
        (snapshot) => {
          state.ownerThreads = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
          if (!state.activeOwnerThreadId || !state.ownerThreads.some((t) => t.id === state.activeOwnerThreadId)) {
            const firstPending = state.ownerThreads.find((t) => (t.pendingCount || 0) > 0);
            state.activeOwnerThreadId = (firstPending || state.ownerThreads[0] || {}).id || "";
          }
          if (state.activeOwnerThreadId) {
            subscribeActiveThread(state.activeOwnerThreadId);
          }
          renderHelpChat();
        },
        (err) => {
          console.info("Owner thread inbox requires Firestore owner rules:", err && err.code ? err.code : err);
        }
      );
    }

    async function sendVisitorMessage({ threadId, sender, email, text }) {
      try {
        const now = Date.now();
        const threadRef = doc(db, "supportThreads", threadId);
        await setDoc(
          threadRef,
          {
            threadId,
            visitorName: sender,
            visitorEmail: email,
            pendingCount: increment(1),
            lastMessage: text,
            lastMessageAtMs: now
          },
          { merge: true }
        );
        await addDoc(collection(db, "supportThreads", threadId, "messages"), {
          role: "visitor",
          sender,
          text,
          status: "pending",
          createdAtMs: now
        });
        return true;
      } catch (err) {
        fallbackToLocal(err && err.code ? err.code : "send-visitor-error");
        return false;
      }
    }

    async function sendOwnerReply({ threadId, text }) {
      try {
        const now = Date.now();
        const msgsRef = collection(db, "supportThreads", threadId, "messages");
        const pendingSnap = await getDocs(query(msgsRef, where("status", "==", "pending")));
        const batch = writeBatch(db);
        pendingSnap.forEach((msgDoc) => {
          batch.update(msgDoc.ref, { status: "replied" });
        });
        const newReplyRef = doc(msgsRef);
        batch.set(newReplyRef, {
          role: "owner",
          sender: "Ankleshwar",
          text,
          status: "replied",
          createdAtMs: now
        });
        batch.set(
          doc(db, "supportThreads", threadId),
          {
            pendingCount: 0,
            lastMessage: text,
            lastMessageAtMs: now
          },
          { merge: true }
        );
        await batch.commit();
        return true;
      } catch (err) {
        fallbackToLocal(err && err.code ? err.code : "send-owner-error");
        return false;
      }
    }

    async function setAvailability(available) {
      try {
        await setDoc(
          doc(db, "supportConfig", "status"),
          {
            available: Boolean(available),
            updatedAtMs: Date.now(),
            updatedBy: SUPPORT_EMAIL
          },
          { merge: true }
        );
        return true;
      } catch (err) {
        fallbackToLocal(err && err.code ? err.code : "availability-error");
        return false;
      }
    }

    async function clearThread(threadId) {
      try {
        const msgsRef = collection(db, "supportThreads", threadId, "messages");
        const snap = await getDocs(msgsRef);
        const batch = writeBatch(db);
        snap.forEach((d) => batch.delete(d.ref));
        batch.set(
          doc(db, "supportThreads", threadId),
          { pendingCount: 0, lastMessage: "", lastMessageAtMs: Date.now() },
          { merge: true }
        );
        await batch.commit();
        return true;
      } catch (err) {
        fallbackToLocal(err && err.code ? err.code : "clear-thread-error");
        return false;
      }
    }

    firebaseChatClient = {
      refreshSubscriptions() {
        subscribeStatus();
        subscribeActiveThread(getTargetChatThreadId());
        subscribeOwnerThreads();
      },
      subscribeActiveThread,
      sendVisitorMessage,
      sendOwnerReply,
      setAvailability,
      clearThread
    };

    firebaseChatClient.refreshSubscriptions();
  }

  function renderHelpChat({ scrollToBottom = false } = {}) {
    const threadPending = state.helpMessages.filter(
      (msg) => msg.role === "visitor" && msg.status === "pending"
    ).length;
    const ownerTotalPending =
      state.ownerThreads.length > 0
        ? state.ownerThreads.reduce((sum, t) => sum + (Number(t.pendingCount) || 0), 0)
        : threadPending;
    const pendingCount = state.helpOwnerDeskOpen && state.ownerThreads.length > 0 ? ownerTotalPending : threadPending;

    if (els.helpAvailabilityBadge) {
      els.helpAvailabilityBadge.classList.toggle("is-available", state.helpOwnerAvailable);
    }
    if (els.helpAvailabilityText) {
      els.helpAvailabilityText.textContent = state.helpOwnerAvailable
        ? "Available Now • Live Replies"
        : "Away • Replies Marked Pending";
    }
    if (els.helpPendingSummary) {
      els.helpPendingSummary.textContent = `${pendingCount} Pending`;
    }
    if (els.helpChatStatusPill) {
      els.helpChatStatusPill.textContent = state.helpOwnerAvailable
        ? "Available Now"
        : "Pending Queue Active";
    }
    if (els.helpOwnerPanel) {
      els.helpOwnerPanel.hidden = !state.helpOwnerDeskOpen;
    }
    if (els.helpOwnerToggleBtn) {
      els.helpOwnerToggleBtn.setAttribute("aria-expanded", String(state.helpOwnerDeskOpen));
      els.helpOwnerToggleBtn.textContent = state.helpOwnerDeskOpen ? "Close Owner Desk" : "Owner Desk →";
    }
    if (els.ownerAvailabilityBtn) {
      els.ownerAvailabilityBtn.textContent = state.helpOwnerAvailable
        ? "Switch to Away (Pending)"
        : "Set Available Now";
    }
    if (els.ownerPendingCount) {
      els.ownerPendingCount.textContent =
        pendingCount === 1 ? "1 Pending Reply" : `${pendingCount} Pending Replies`;
    }
    if (els.helpStorageStatus) {
      const isCloud = state.chatStorageMode === "firestore";
      els.helpStorageStatus.classList.toggle("is-cloud", isCloud);
      els.helpStorageStatus.textContent = isCloud
        ? "Cloud Sync: Firebase Firestore"
        : "Local Backup (Enable Firestore Rules)";
    }
    if (els.ownerThreadRow && els.ownerThreadSelect) {
      const showThreads = state.helpOwnerDeskOpen && state.ownerThreads.length > 0;
      els.ownerThreadRow.hidden = !showThreads;
      if (showThreads) {
        els.ownerThreadSelect.innerHTML = state.ownerThreads
          .map((t) => {
            const pCount = Number(t.pendingCount) || 0;
            const statusTag = pCount > 0 ? `${pCount} Pending` : "Replied";
            const label = `${t.visitorName || "Traveler"} (${statusTag}) — ${(t.lastMessage || "").slice(0, 28)}`;
            const selected = t.id === state.activeOwnerThreadId ? " selected" : "";
            return `<option value="${escapeHtml(t.id)}"${selected}>${escapeHtml(label)}</option>`;
          })
          .join("");
      }
    }

    if (els.helpChatMessages) {
      els.helpChatMessages.innerHTML = state.helpMessages
        .map((msg) => {
          const isVisitor = msg.role === "visitor";
          const statusBadge = isVisitor
            ? `<span class="help-msg-badge ${msg.status === "pending" ? "is-pending" : "is-replied"}">${
                msg.status === "pending" ? "Pending" : "Replied"
              }</span>`
            : "";
          return `
            <div class="help-msg ${isVisitor ? "help-msg--visitor" : "help-msg--owner"}">
              <div class="help-msg-meta">
                <span><strong>${escapeHtml(msg.sender || (isVisitor ? "Traveler" : "Ankleshwar"))}</strong> &bull; ${formatHelpTimestamp(msg.createdAt)}</span>
                ${statusBadge}
              </div>
              <p class="help-msg-text">${escapeHtml(msg.text)}</p>
            </div>
          `;
        })
        .join("");

      if (scrollToBottom) {
        els.helpChatMessages.scrollTop = els.helpChatMessages.scrollHeight;
      }
    }
  }

  function init() {
    initTheme();
    loadSavedData();
    loadHelpChatState();
    populateLocationPicker();
    populateRegionStateFilter();
    populateCalculatorOrigins();
    populateCalculatorDestinations();
    initBookingWidget();
    updateTelemetrySummary();
    renderDestinations();
    updateCalculatorOutput();
    renderHelpChat();
    setSectionExpanded(els.travelModeCompactCard, els.travelModeExpandedPanel, false);
    setSectionExpanded(els.budgetTierCompactCard, els.budgetTierExpandedPanel, false);
    setSectionExpanded(els.budgetCompactCard, els.budgetExpandedPanel, false);
    setSectionExpanded(els.itineraryCompactCard, els.itineraryExpandedPanel, false);
    setSectionExpanded(els.helpCompactCard, els.helpExpandedPanel, false);
    setPlannerVisibility(false, { scroll: false });
    bindEvents();
    restoreOrDetectLocation();
    maybeShowWelcomeModal();
    initFirebaseAuth();
  }

  init();
})();
