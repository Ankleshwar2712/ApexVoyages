# ApexVoyages — Smart & Sustainable India Tourism Planner

**ApexVoyages** is a responsive, zero-dependency Smart Tourism web application for India built with pure HTML, CSS, and JavaScript so it works directly on **GitHub Pages** or any static web server without build tools.

## Key Features

- **51 Curated Destinations Across Every Region of India**: Covers North & Himalayas, South, West, Central, East, and Northeast India inside `destinations.js`, featuring bespoke inline SVG scenic cards with zero external broken-image risk.
- **Live Crowd Telemetry & Eco-Ratings**: Simulated real-time occupancy badges (`Low Crowd`, `Moderate`, `High Crowd`), quiet visiting windows, sustainability scores out of `5.0`, and an interactive **Sync Feed** snapshot (`ApexVoyages Smart Index`).
- **Multi-Dimensional Discovery**: Live search bar by city, state, or vibe, **Category** pills (`All`, `Heritage`, `Hill Stations`, `Spiritual`, `Beaches`, `Wildlife`, `Adventure`), **State / Region** dropdown (`#region-state-filter`), crowd-level filter, and multi-option sorting.
- **View Smart Insights Modal**: Interactive **Weather Outlook** (`°C / °F` toggle + seasonal climate tabs), **INR (`₹`) Currency Converter** (`USD`, `EUR`, `GBP`, `JPY`, `AUD` + tier presets), hourly crowd pattern chart, and responsible travel tips.
- **Interactive INR (`₹`) Trip & Budget Calculator**: Computes itemized Stay, Food, Local Transport, and Experiences estimates in Indian Rupees based on destination, duration (`2–10` days), guests (`1–8`), budget tier (`Backpacker`, `Smart Comfort`, `Heritage Luxury`), and eco-transit / off-peak toggles, generating a custom day-wise itinerary with copy & print support.
- **Google Sign-In (Modular Firebase Web SDK CDN)**: Uses `<script type="module" src="script.js">` with modular CDN imports (`firebase-app.js` and `firebase-auth.js` from `https://www.gstatic.com/firebasejs/`), a hardcoded `#google-login-btn` navbar button, `signInWithPopup` with automatic `signInWithRedirect` fallback if a mobile browser blocks popups, a first-visit welcome modal (**Continue with Google** / **Continue as Guest**), a visible fallback alert if Firebase fails to load, and `uid`-scoped `localStorage` (`apexvoyages-favorites-<uid>`, `apexvoyages-itineraries-<uid>`).
- **My Saved Trips (`localStorage`)**: Favorite destinations and saved itineraries persist locally under the signed-in Google `uid` (or `guest` mode), accessible from the **My Saved Trips** slide-over drawer.
- **Live Geolocation, IP Fallback & Starting City Picker**: Uses `navigator.geolocation.getCurrentPosition()` (`enableHighAccuracy: false`, `timeout: 8000`, `maximumAge: 300000`) with automatic HTTPS IP-based fallback via BigDataCloud (`https://api.bigdatacloud.net/data/reverse-geocode-client?localityLanguage=en`, no API key required) to show `City, State` in the top navbar pill, compute approximate `km` distances across all 51 destination cards, and unlock **Nearest to Me** sorting. Click the location pill anytime to type or select a starting city manually.
- **Dark / Light Mode & Mobile Navigation**: Persisted theme toggle respecting `prefers-color-scheme` and a responsive hamburger drawer for mobile viewports.

## Project Structure

```text
Smart_tourism_web/
├── index.html        # Semantic markup, filters, INR calculator, insights modal & saved trips drawer
├── style.css         # Responsive light/dark theme styling and print-ready itinerary layout
├── destinations.js   # 51-destination pan-India smart tourism dataset (window.INDIA_DESTINATIONS)
├── script.js         # Filtering, telemetry, INR budget & itinerary engine, localStorage & modal logic
└── README.md         # Project overview and GitHub Pages setup
```

## Running Locally or on GitHub Pages

1. **GitHub Pages**: Push all files (`index.html`, `style.css`, `destinations.js`, `script.js`, `README.md`) to your repository and enable GitHub Pages from the `main` branch root.
2. **Local Preview**:
   ```bash
   python3 -m http.server 8765
   ```
   Then open `http://localhost:8765` in your browser.

> **Geolocation Permission Note**: Modern browsers only allow `navigator.geolocation` on `https://` URLs (such as GitHub Pages) or `localhost`. When opened there, Chrome or Safari prompts `"Allow ApexVoyages to know your location?"` — choosing **Allow** displays your `City, State` and per-card `km` distances; choosing **Block** keeps the clickable **Detect Location** fallback.
