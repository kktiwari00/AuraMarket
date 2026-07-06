# AuraMarket - Premium React + Tailwind CSS E-Commerce Application

AuraMarket is a visually stunning, fully responsive, and highly interactive E-Commerce web application built using **React JS** and **Tailwind CSS**. It incorporates curated modern aesthetics (glassmorphic overlays, vibrant color gradients, and micro-animations) along with real-life interactive features including high-accuracy GPS Geolocation, address reverse lookup, simulated multi-step payment gateways, global search routing, and session persistence.

---

## 🌟 Key Features

1. **Precision GPS Geolocation**:
   - Integrated with the browser's HTML5 Geolocation API (`navigator.geolocation`) with high-accuracy mode enabled.
   - Decodes GPS coordinates using OpenStreetMap's Nominatim API to fetch and display detailed, real-time delivery addresses (street, town, state, and postal code).
2. **Indian Rupees (₹) Pricing**:
   - Fully converted catalog database with 250 premium retail products priced in Indian Rupees (₹).
   - Structured checkout subtotaling, dynamic tax rates, and free delivery thresholds set at **₹999** (with a fallback delivery fee of **₹99**).
3. **Interactive Mock Authentication**:
   - Captures user email addresses securely, persisting active user profiles locally using `localStorage`.
   - Links order confirmations to the registered user's email for invoice receipts.
4. **Robust Cart Operations**:
   - Slide-over cart panel tracking quantities, taxes, and dynamic delivery cost limits.
   - Dynamic indicators calculate how much more is needed to reach the **FREE Delivery** tier.
5. **Rich Multi-Step Checkout**:
   - Shipping verification (pre-filled from geolocator).
   - Multi-option payment gateway simulations:
     - **Credit Cards** (validated 16-digit spacing, expiry calendar formats, CVVs).
     - **UPI/VPAs** (validated formats like user@bank).
     - **Cash on Delivery (COD)**.
   - Processing spinner delay with order success receipt generators.
   - **Confetti celebration** (`canvas-confetti`) triggered on successful payments.
6. **Universal Category Search & Navigation**:
   - Sticky, scrollable horizontal category pills ribbon on the Shop page that stays fixed at `top-20` right below the main header, visible *every time* you scroll.
   - Dual-point category select options using the desktop sidebar and categories pills.
   - Global search bar in the glassmorphic header (desktop and mobile) that redirects to the catalog and clears filters.
   - 10 distinct categories with **at least 25 items** in each (total of 250 items), all pointing to active, high-resolution Unsplash retail photos.
7. **"About Us" Chronicles**:
   - Interactive milestone timelines, team profiles, and value disclosures.
8. **Premium Styling**:
   - Glassmorphic panels, dark mode toggle support, custom scrollbar components, and responsive mobile drawers.

---

## 🏗️ Project Architecture

```
aura-market/
├── src/
│   ├── components/
│   │   ├── Header.jsx           # Fixed sticky glassmorphic navigation with search input
│   │   ├── Footer.jsx           # Core pillars & newsletter form
│   │   ├── LocationFetcher.jsx  # High-precision GPS address lookup panel
│   │   ├── LoginModal.jsx       # Interactive mock authentication
│   │   ├── ProductCard.jsx      # Animated retail cards with Rupee formatting
│   │   ├── ProductModal.jsx     # Detail specifications & reviews dialog
│   │   ├── CartDrawer.jsx       # Slide-over cart dashboard with Indian delivery tiers
│   │   └── CheckoutModal.jsx    # Shipping & Payment simulation wizard with email billing
│   ├── data/
│   │   └── products.js          # Main 250-item product catalog database
│   ├── pages/
│   │   ├── Home.jsx             # Hero slider & promo banners page
│   │   ├── Shop.jsx             # Advanced catalog search with sticky ribbon & sidebar
│   │   └── About.jsx            # Journey milestones and details
│   ├── App.jsx                  # Main state container (Theme, Cart, Session, Search)
│   ├── index.css                # Tailwind directives and custom animation presets
│   └── main.jsx                 # StrictMode bootstrap
├── tailwind.config.js           # Theme overrides & animation definitions
├── postcss.config.js            # Build processor plugins
├── package.json                 # Project dependencies
└── README.md                    # System documentation
```

---

## ⚡ Setup & Launch Instructions

Follow these steps to run AuraMarket on your local development machine:

### Prerequisites
Make sure you have **Node.js** (v18 or higher) installed on your system.

### Installation
1. Navigate to the project root directory:
   ```bash
   cd aura-market
   ```
2. Install all necessary dependencies:
   ```bash
   npm install
   ```

### Running Locally
To launch the hot-reloading development server:
```bash
npm run dev
```
Once started, open your browser and navigate to the address shown in your terminal (usually [http://localhost:5173](http://localhost:5173)).

### Building for Production
To bundle a minified, production-ready release folder:
```bash
npm run build
```
This generates output inside the `/dist` directory which can be hosted on platforms like Netlify, Vercel, or Firebase.
