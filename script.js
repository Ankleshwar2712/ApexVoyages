/* ==========================================================================
   YatraPulse India — Interactive Smart Tourism Application (Pure JS)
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

  const STORAGE_KEYS = {
    theme: "yatrapulse-theme",
    favorites: "yatrapulse-favorites",
    itineraries: "yatrapulse-itineraries"
  };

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
    modalCurrency: "USD"
  };

  const els = {
    html: document.documentElement,
    themeToggle: document.getElementById("theme-toggle"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    mobileDrawer: document.getElementById("mobile-drawer"),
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
    resultsCount: document.getElementById("results-count"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    emptyResetBtn: document.getElementById("empty-reset-btn"),
    destinationsGrid: document.getElementById("destinations-grid"),
    emptyState: document.getElementById("empty-state"),

    // Calculator
    calcForm: document.getElementById("trip-calculator-form"),
    calcDest: document.getElementById("calc-destination"),
    calcDays: document.getElementById("calc-days"),
    daysDisplay: document.getElementById("days-display"),
    calcTravelers: document.getElementById("calc-travelers"),
    travelersDisplay: document.getElementById("travelers-display"),
    tierRadios: document.querySelectorAll('input[name="budgetTier"]'),
    prefEcoTransit: document.getElementById("pref-eco-transit"),
    prefOffpeak: document.getElementById("pref-offpeak"),
    summaryDestTag: document.getElementById("summary-dest-tag"),
    totalBudgetDisplay: document.getElementById("total-budget-display"),
    perPersonDisplay: document.getElementById("per-person-display"),
    ecoImpactText: document.getElementById("eco-impact-text"),
    costStackedBar: document.getElementById("cost-stacked-bar"),
    breakdownGrid: document.getElementById("breakdown-grid"),
    calcCrowdNote: document.getElementById("calc-crowd-note"),
    itineraryCountBadge: document.getElementById("itinerary-count-badge"),
    itineraryList: document.getElementById("itinerary-list"),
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

    // Modal & Toast
    modalBackdrop: document.getElementById("insight-modal"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    modalBody: document.getElementById("modal-body"),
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
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(savedTheme || (prefersDark ? "dark" : "light"));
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
  // 4b. Saved Favorites & Itineraries (localStorage + Drawer)
  // ------------------------------------------------------------------------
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

  function loadSavedData() {
    const validIds = new Set(DESTINATIONS.map((d) => d.id));
    state.favorites = safeReadStorage(STORAGE_KEYS.favorites, []).filter((id) => validIds.has(id));
    state.savedItineraries = safeReadStorage(STORAGE_KEYS.itineraries, []).filter(
      (item) => item && typeof item.id === "string" && validIds.has(item.destId)
    );
    updateSavedCountBadges();
  }

  function persistFavorites() {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(state.favorites));
    updateSavedCountBadges();
  }

  function persistItineraries() {
    localStorage.setItem(STORAGE_KEYS.itineraries, JSON.stringify(state.savedItineraries));
    updateSavedCountBadges();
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

    els.calcDest.value = trip.destId;
    els.calcDays.value = String(trip.days);
    els.calcTravelers.value = String(trip.travelers);
    const tierRadio = document.querySelector(`input[name="budgetTier"][value="${trip.tier}"]`);
    if (tierRadio) tierRadio.checked = true;
    els.prefEcoTransit.checked = Boolean(trip.useEcoTransit);
    els.prefOffpeak.checked = Boolean(trip.useOffpeak);

    updateCalculatorOutput();
    closeSavedDrawer();
    document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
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
    const items = getFilteredDestinations();
    const hasActiveFilters =
      state.searchQuery.trim() !== "" ||
      state.category !== "all" ||
      state.regionOrState !== "all" ||
      state.crowdFilter !== "all" ||
      state.sortBy !== "recommended";

    els.resetFiltersBtn.hidden = !hasActiveFilters;
    els.resultsCount.textContent = `Showing ${items.length} of ${DESTINATIONS.length} smart destinations`;

    if (items.length === 0) {
      els.destinationsGrid.innerHTML = "";
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    els.destinationsGrid.innerHTML = items
      .map((dest) => {
        const crowd = getCrowdMeta(dest.crowdPercent);
        const minDaily = getMinDailyCost(dest);
        const favorited = isFavorite(dest.id);
        const imgUri = buildScenicImageUri(dest);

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

  function resetAllFilters() {
    state.searchQuery = "";
    state.category = "all";
    state.regionOrState = "all";
    state.crowdFilter = "all";
    state.sortBy = "recommended";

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

  // ------------------------------------------------------------------------
  // 6. Interactive INR Trip & Budget Calculator + Itinerary Generator
  // ------------------------------------------------------------------------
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

    const destId = els.calcDest.value;
    const dest = DESTINATIONS.find((d) => d.id === destId) || DESTINATIONS[0];
    const days = Number(els.calcDays.value);
    const travelers = Number(els.calcTravelers.value);
    const tier = getSelectedTier();
    const useEcoTransit = els.prefEcoTransit.checked;
    const useOffpeak = els.prefOffpeak.checked;

    els.daysDisplay.textContent = `${days} ${days === 1 ? "Day" : "Days"}`;
    els.travelersDisplay.textContent = `${travelers} ${travelers === 1 ? "Guest" : "Guests"}`;

    const rates = dest.tierRates[tier];

    const stayFactor = tier === "backpacker" ? travelers : Math.ceil(travelers / 2) * 1.15;
    const transitSharingFactor = useEcoTransit ? Math.max(1, travelers * 0.65) : Math.ceil(travelers / 3) * 1.1;

    const stayTotal = rates.stay * days * stayFactor;
    const foodTotal = rates.food * days * travelers;
    const transitTotal = rates.transit * days * transitSharingFactor * (useEcoTransit ? 0.85 : 1);
    const activityTotal = rates.activity * days * travelers;

    const grandTotal = stayTotal + foodTotal + transitTotal + activityTotal;
    const perPerson = grandTotal / travelers;
    const dailyTotal = grandTotal / days;

    const tierNames = {
      backpacker: "Backpacker",
      comfort: "Smart Comfort",
      luxury: "Heritage Luxury"
    };

    els.summaryDestTag.textContent = `${dest.name} (${dest.region}) • ${days} Days • ${travelers} ${travelers === 1 ? "Guest" : "Guests"}`;
    els.totalBudgetDisplay.textContent = formatINR(grandTotal);
    els.perPersonDisplay.textContent = `${formatINR(perPerson)} per person • ${tierNames[tier]} tier`;

    const effectiveEco = Math.min(5.0, dest.ecoScore + (useEcoTransit ? 0.2 : 0)).toFixed(1);
    els.ecoImpactText.textContent = useEcoTransit
      ? `Eco Score ${effectiveEco}/5 • ~28% less CO₂`
      : `Eco Score ${effectiveEco}/5`;

    const categories = [
      { key: "Stay & Lodging", amount: stayTotal, color: "var(--chart-stay)" },
      { key: "Food & Local Dining", amount: foodTotal, color: "var(--chart-food)" },
      { key: "Local Transport", amount: transitTotal, color: "var(--chart-transit)" },
      { key: "Experiences & Entry", amount: activityTotal, color: "var(--chart-activity)" }
    ];

    els.costStackedBar.innerHTML = categories
      .map((c) => {
        const pct = ((c.amount / grandTotal) * 100).toFixed(1);
        return `<div class="bar-segment" style="width:${pct}%;background:${c.color}" title="${c.key}: ${formatINR(c.amount)} (${pct}%)"></div>`;
      })
      .join("");

    els.breakdownGrid.innerHTML = categories
      .map(
        (c) => `
          <div class="breakdown-item">
            <span class="breakdown-label">
              <span class="swatch" style="background:${c.color}"></span>
              ${c.key}
            </span>
            <span class="breakdown-amount">${formatINR(c.amount)}</span>
          </div>
        `
      )
      .join("");

    const crowd = getCrowdMeta(dest.crowdPercent);
    els.calcCrowdNote.textContent = `Live Crowd in ${dest.name}: ${crowd.label} (${dest.crowdPercent}%) • Best window ${dest.quietWindow}`;
    els.itineraryCountBadge.textContent = `${days} Days Planned`;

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
              <span class="day-cost">~${formatINR(dailyTotal)} / day</span>
            </div>
            <div class="day-slots">
              <div class="day-slot"><strong>Morning:</strong> ${day.morning}</div>
              <div class="day-slot"><strong>Afternoon:</strong> ${day.afternoon}</div>
              <div class="day-slot"><strong>Evening:</strong> ${day.evening}</div>
            </div>
            <p class="day-tip">${day.tip}</p>
          </article>
        `
      )
      .join("");

    currentCalculatedPlan = {
      destId: dest.id,
      destName: dest.name,
      state: dest.state,
      days,
      travelers,
      tier,
      tierLabel: tierNames[tier],
      useEcoTransit,
      useOffpeak,
      grandTotal: Math.round(grandTotal),
      perPerson: Math.round(perPerson)
    };

    lastGeneratedPlanText = [
      `YatraPulse India — Smart Itinerary`,
      `Destination: ${dest.name}, ${dest.state} (${dest.region} India)`,
      `Duration: ${days} Days | Travelers: ${travelers} | Tier: ${tierNames[tier]}`,
      `Estimated Total: ${formatINR(grandTotal)} (${formatINR(perPerson)} per person)`,
      `Breakdown: Stay ${formatINR(stayTotal)}, Food ${formatINR(foodTotal)}, Transport ${formatINR(transitTotal)}, Activities ${formatINR(activityTotal)}`,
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
    updateCalculatorOutput();
    document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
    showToast(`Loaded ${els.calcDest.options[els.calcDest.selectedIndex].text.split(",")[0]} into the INR planner.`);
  }

  // ------------------------------------------------------------------------
  // 8. Event Wiring & Initialization
  // ------------------------------------------------------------------------
  function bindEvents() {
    els.themeToggle.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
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
      if (window.innerWidth > 880) {
        setMobileMenu(false);
      }
    });

    // Hero Search
    els.heroSearchInput.addEventListener("input", () => {
      state.searchQuery = els.heroSearchInput.value;
      els.clearSearchBtn.hidden = state.searchQuery.length === 0;
      renderDestinations();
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
      renderDestinations();
      document.getElementById("destinations").scrollIntoView({ behavior: "smooth" });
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
        renderDestinations();
        document.getElementById("destinations").scrollIntoView({ behavior: "smooth" });
      });
    });

    els.refreshCrowdBtn.addEventListener("click", simulateLiveCrowdFeed);

    // Filter controls
    els.categoryPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        state.category = pill.dataset.category;
        els.categoryPills.forEach((p) => p.classList.toggle("active", p === pill));
        renderDestinations();
      });
    });

    els.regionStateFilter.addEventListener("change", () => {
      state.regionOrState = els.regionStateFilter.value;
      renderDestinations();
    });

    els.crowdFilter.addEventListener("change", () => {
      state.crowdFilter = els.crowdFilter.value;
      renderDestinations();
    });

    els.sortSelect.addEventListener("change", () => {
      state.sortBy = els.sortSelect.value;
      renderDestinations();
    });

    els.resetFiltersBtn.addEventListener("click", resetAllFilters);
    els.emptyResetBtn.addEventListener("click", resetAllFilters);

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
      }
    });

    // Calculator live updates
    [els.calcDest, els.calcDays, els.calcTravelers, els.prefEcoTransit, els.prefOffpeak].forEach((input) => {
      input.addEventListener("input", updateCalculatorOutput);
      input.addEventListener("change", updateCalculatorOutput);
    });

    els.tierRadios.forEach((radio) => {
      radio.addEventListener("change", updateCalculatorOutput);
    });

    els.calcForm.addEventListener("submit", (e) => {
      e.preventDefault();
      updateCalculatorOutput();
      document.getElementById("itinerary-list").scrollIntoView({ behavior: "smooth", block: "nearest" });
      showToast("Custom INR itinerary updated.");
    });

    // Save, Copy & Print itinerary
    els.saveItineraryBtn.addEventListener("click", saveCurrentItinerary);

    els.copyItineraryBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(lastGeneratedPlanText);
        showToast("Itinerary copied to clipboard!");
      } catch {
        showToast("Copy unavailable in this context—use Print / PDF.");
      }
    });

    els.printItineraryBtn.addEventListener("click", () => {
      window.print();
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

    // Modal closing
    els.modalCloseBtn.addEventListener("click", closeInsightsModal);
    els.modalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.modalBackdrop) {
        closeInsightsModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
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

  function init() {
    initTheme();
    loadSavedData();
    populateRegionStateFilter();
    populateCalculatorDestinations();
    updateTelemetrySummary();
    renderDestinations();
    updateCalculatorOutput();
    bindEvents();
  }

  init();
})();
