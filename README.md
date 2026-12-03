# FASHIONISTA — Editorial E-Commerce Fashion Storefront

> **1st-Year B.Tech AI & ML — Web Development I Capstone Project**

A responsive, production-grade editorial fashion e-commerce web application built using **pure Semantic HTML5, Modern CSS3, and Vanilla JavaScript (ES6+)** with zero external frameworks or build tools required.

---

## Theme & Design Aesthetic
Inspired by **Zara** and **NewMe**, **FASHIONISTA** balances clean editorial whitespace with high-contrast Gen-Z streetwear energy:
- **Canvas:** Crisp White (`#FFFFFF`) with subtle surface dividers (`#EAEAEA`)
- **Typography & Dark Surfaces:** Deep Obsidian (`#111111`) paired with **Plus Jakarta Sans** (`400, 600, 700, 800`) for UI clarity and **Playfair Display** (`600, 700`) for editorial headlines
- **Urgency Accents:** Vibrant Coral-Red (`#FF3B4E`) flash-sale tickers, active badges, and call-to-action highlights

---

## Implemented Sections & Interactive Features

1. **Top Promo Strip & Sticky Navigation Header (`<header>` & `<nav>`)**
   - Brand wordmark (`FASHIONISTA.`), live pill-shaped search input with instant dropdown product suggestions, Wishlist drawer trigger with live counter badge, Shopping Bag drawer trigger with live counter badge, Profile icon, and Member Login modal trigger.
   - Accessible **"Skip to main content"** link.
2. **Full-Width Editorial Hero Banner (`<section>`)**
   - High-impact fashion editorial banner with gradient scrim, keyframe entrance animation (`heroFadeUp` / `heroImageZoom`), *"Summer Sale is Here!"* headline, and smooth-scroll CTA buttons.
3. **Live Flash Sale Ticker Bar**
   - Full-width `#FF3B4E` countdown bar ticking live every second (`02 : 15 : 42`) plus one-click promo code copy & apply (`NEWME20`).
4. **Main Storefront Catalog (`<aside>` + Product Grid)**
   - **Left Sticky Filter Sidebar:** Functional multi-select filters for Category (*Women, Men, Accessories, Streetwear*), Price (*Under $50, $50–$100, $100+*), an interactive Max Price Cap range slider, Color Swatches (*Black, White, Blue, Beige, Red*), and a *Clear All Filters* reset control.
   - **Shop by Category Cards:** 3-column circular-thumbnail department cards (*Men, Women, Accessories*) synced directly with sidebar filters.
   - **Sorting & Toolbar:** Live item count readout, removable active filter chips, and sorting dropdown (*Featured, Price: Low to High, Price: High to Low, Newest Arrivals*).
   - **12 Curated `<article>` Product Cards:** Hover image zoom + quick preview badge, wishlist heart toggle, star ratings, strikethrough & sale pricing, card-level interactive size selector pills (`XS`–`XL`) and color dots, *Add to Bag*, and *Quick View*.
5. **Product Quick-View Modal & Slide-Out Cart / Wishlist Drawers**
   - **Quick-View Modal:** Fabric & fit specifications, expandable Size Chart measurement table, size/color selectors, quantity stepper, and wishlist toggle.
   - **Shopping Bag Drawer:** Real-time free shipping progress tracker (`$120` threshold), `+/-` quantity controls, remove action, promo code engine (`NEWME20` for 20% off, `SUMMER10` for 10% off), and dynamic subtotal/discount/total math persisted in `localStorage`.
6. **Customer Testimonials (`<section>`)**
   - 3-column verified buyer review cards with portrait avatars and 5-star ratings.
7. **Newsletter Banner (`<section>`)**
   - Dark rounded VIP signup container with accessible `<label>`, regex email validation, and instant confirmation feedback.
8. **Multi-Column Dark Footer (`<footer>`)**
   - 4-column layout (*Account, Help, Policies, Follow Us*) with crisp inline SVG social icons and copyright notice.

---

## CSS Layout Techniques & Responsive Breakpoints

- **CSS Custom Properties (`:root`)**: Centralized design tokens for palette, spacing, radii, shadows, and `0.25s ease` transitions.
- **Relative Units**: Built with `rem`, `em`, `%`, `vw`, and fluid `clamp()` typography.
- **Flexbox & CSS Grid**: Flexbox drives header bars, toolbars, and drawer layouts; CSS Grid drives the 2-column storefront layout, 3-column category & testimonial grids, product grid, and 4-column footer.
- **Breakpoints:**
  - **Desktop (`>= 1024px`)**: Sticky filter sidebar (`16.75rem`) alongside 3-column product grid.
  - **Tablet (`<= 1023px` / `~768px`)**: Sidebar transforms into an accessible slide-out filter drawer; product and testimonial grids adapt to 2 columns.
  - **Mobile (`<= 600px`, tested down to `375px`)**: Header cleanly stacks into 2 rows with a full-width search bar; all grids (Categories, Products, Testimonials, Footer) collapse cleanly to single-column (`1fr`) with zero horizontal overflow.

---

## Local & GitHub Pages Setup

### Run Locally
1. Clone or download this folder containing `index.html`, `style.css`, `script.js`, and `README.md`.
2. Open `index.html` directly in any modern browser, or serve locally with Python / Node for clean static hosting:
   ```bash
   python -m http.server 8080
   ```
   Then visit `http://localhost:8080`.

### Deploy to GitHub Pages
1. Push `index.html`, `style.css`, `script.js`, and `README.md` to the root of a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
4. Your live storefront will be published at `https://<your-username>.github.io/<repository-name>/`.
