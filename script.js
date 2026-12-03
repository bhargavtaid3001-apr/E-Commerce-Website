/**
 * FASHIONISTA — Interactive Storefront Engine
 * Vanilla JS architecture managing product state, live search, multi-facet filtering,
 * flash countdown timer, quick-view modal, wishlist, slide-out shopping bag,
 * Google sign-in, member dashboard, checkout, currency switching & concierge chat.
 */

'use strict';

/* ==========================================================================
   1. Curated Catalog Data
   ========================================================================== */
const PRODUCTS = [
  {
    id: 'oversized-linen-blazer',
    title: 'Oversized Linen Blazer',
    categories: ['women'],
    primaryCategory: 'Women',
    price: 88.0,
    originalPrice: 125.0,
    badge: '-30%',
    badgeType: 'sale',
    rating: 4.9,
    reviews: 128,
    colors: ['Beige', 'Black', 'White'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    newestOrder: 11,
    featuredOrder: 1,
    fabric: '100% European Flax Linen • Breathable Twill Lining',
    fit: "Relaxed Boxy Fit • Model is 5'9\" wearing size S",
    description:
      'Architectural double-breasted blazer cut from airy flax linen with crisp structured shoulders and horn-effect buttons.',
    image:
      'https://images.unsplash.com/photo-1712898281212-ca67f6349644?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ribbed-corset-top',
    title: 'Ribbed Corset Top',
    categories: ['women'],
    primaryCategory: 'Women',
    price: 34.0,
    originalPrice: 48.0,
    badge: 'TRENDING',
    badgeType: 'trending',
    rating: 4.8,
    reviews: 214,
    colors: ['White', 'Black', 'Red'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    newestOrder: 12,
    featuredOrder: 2,
    fabric: '94% Organic Cotton Rib • 6% Elastane Recovery Blend',
    fit: 'Contoured Cropped Fit • Flexible boning seams',
    description:
      'Sculpting bustier-inspired ribbed knit top designed for effortless high-waisted denim or layered suiting.',
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'cargo-parachute-pants',
    title: 'Cargo Parachute Pants',
    categories: ['streetwear', 'women'],
    primaryCategory: 'Streetwear',
    price: 64.0,
    originalPrice: 85.0,
    badge: 'NEW',
    badgeType: 'new',
    rating: 4.7,
    reviews: 96,
    colors: ['Beige', 'Black', 'Blue'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    newestOrder: 10,
    featuredOrder: 3,
    fabric: '100% Matte Ripstop Nylon • Water-Repellent Finish',
    fit: 'Wide Baggy Silhouette • Adjustable toggle waist & cuffs',
    description:
      'Utilitarian parachute cargos engineered with pleated knee darts, oversized flap pockets, and bungee cord hems.',
    image:
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'minimalist-crossbody-bag',
    title: 'Minimalist Crossbody Bag',
    categories: ['accessories'],
    primaryCategory: 'Accessories',
    price: 46.0,
    originalPrice: 65.0,
    badge: '-30%',
    badgeType: 'sale',
    rating: 4.9,
    reviews: 164,
    colors: ['Black', 'Beige', 'Red'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    newestOrder: 8,
    featuredOrder: 4,
    fabric: 'Pebbled Vegan Leather • Brushed Gunmetal Hardware',
    fit: 'Adjustable 42" Strap • Fits phone, wallet & daily essentials',
    description:
      'Sleek geometric camera silhouette crafted in butter-soft vegan leather with a magnetic flap closure and interior card slots.',
    image:
      'https://images.unsplash.com/photo-1569484221992-2a453658fff3?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'vintage-wash-denim-jacket',
    title: 'Vintage Wash Denim Jacket',
    categories: ['men', 'streetwear'],
    primaryCategory: 'Men',
    price: 112.0,
    originalPrice: 148.0,
    badge: 'TRENDING',
    badgeType: 'trending',
    rating: 4.9,
    reviews: 183,
    colors: ['Blue', 'Black'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    newestOrder: 9,
    featuredOrder: 5,
    fabric: '13.5oz Japanese Indigo Cotton Denim • Enzyme Washed',
    fit: "Drop-Shoulder Boxy Cut • Model is 6'1\" wearing size L",
    description:
      'Authentic sun-faded trucker silhouette with contrast tobacco stitching, matte silver shanks, and deep welt pockets.',
    image:
      'https://images.unsplash.com/photo-1753877439268-6263fc86fdf2?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'monochrome-trench-coat',
    title: 'Monochrome Trench Coat',
    categories: ['women', 'men'],
    primaryCategory: 'Women',
    price: 145.0,
    originalPrice: 195.0,
    badge: 'NEW',
    badgeType: 'new',
    rating: 5.0,
    reviews: 74,
    colors: ['Black', 'Beige'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    newestOrder: 12,
    featuredOrder: 6,
    fabric: 'Bonded Cotton Gabardine • Storm-Shield Finish',
    fit: 'Longline Tailored Drape • Includes detachable waist belt',
    description:
      'Runway-grade storm trench featuring sweeping raglan sleeves, gun flap detailing, and crisp minimal lapels.',
    image:
      'https://images.unsplash.com/photo-1558007300-d95d2f31ca90?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'chunky-loafers',
    title: 'Chunky Penny Loafers',
    categories: ['accessories', 'men'],
    primaryCategory: 'Accessories',
    price: 94.0,
    originalPrice: 120.0,
    badge: '-22%',
    badgeType: 'sale',
    rating: 4.8,
    reviews: 112,
    colors: ['Black', 'Red'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    newestOrder: 6,
    featuredOrder: 7,
    fabric: 'Spazzolato Gloss Leather Upper • Cushioned EVA Lug Sole',
    fit: 'True to Size • 40mm architectural cleated platform',
    description:
      'High-shine contemporary penny loafers anchored on a lightweight lug sole for all-day urban elevation.',
    image:
      'https://images.unsplash.com/photo-1533867617858-e7d97e0afd8b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'structured-tote',
    title: 'Structured Architectural Tote',
    categories: ['accessories', 'women'],
    primaryCategory: 'Accessories',
    price: 78.0,
    originalPrice: 110.0,
    badge: '-30%',
    badgeType: 'sale',
    rating: 4.9,
    reviews: 156,
    colors: ['Beige', 'Black', 'White'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    newestOrder: 7,
    featuredOrder: 8,
    fabric: 'Heavyweight Canvas & Full-Grain Trim • Cotton Twill Interior',
    fit: 'Fits 15" Laptop • Reinforced upright base',
    description:
      'Minimalist gallery carryall engineered to stand upright on its own with clean contrast piping and zipped pouch.',
    image:
      'https://images.unsplash.com/photo-1605733513597-a8f8341084e6?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'boxy-heavyweight-hoodie',
    title: 'Boxy Heavyweight Hoodie',
    categories: ['streetwear', 'men'],
    primaryCategory: 'Streetwear',
    price: 58.0,
    originalPrice: 75.0,
    badge: 'NEW',
    badgeType: 'new',
    rating: 4.7,
    reviews: 142,
    colors: ['Black', 'White', 'Red'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    newestOrder: 11,
    featuredOrder: 9,
    fabric: '480gsm French Terry Cotton • Double-Lined Hood',
    fit: 'Oversized Streetwear Block • Dropped shoulder seam',
    description:
      'Ultra-dense loopback fleece hoodie with a clean no-drawstring hood and crisp ribbed cuffs.',
    image:
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'tailored-pleated-trousers',
    title: 'Tailored Pleated Trousers',
    categories: ['men', 'women'],
    primaryCategory: 'Men',
    price: 48.0,
    originalPrice: 68.0,
    badge: '-30%',
    badgeType: 'sale',
    rating: 4.8,
    reviews: 89,
    colors: ['Black', 'Beige', 'Blue'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    newestOrder: 5,
    featuredOrder: 10,
    fabric: 'Recycled Suiting Viscose Blend • Crease-Resistant',
    fit: 'High-Rise Relaxed Straight Leg • Double front pleats',
    description:
      'Fluid suiting trousers designed to move seamlessly from campus lectures to evening rooftop sets.',
    image:
      'https://images.unsplash.com/photo-1590033951589-f66de432968d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'cropped-moto-leather-jacket',
    title: 'Cropped Moto Leather Jacket',
    categories: ['streetwear', 'women'],
    primaryCategory: 'Streetwear',
    price: 138.0,
    originalPrice: 180.0,
    badge: 'TRENDING',
    badgeType: 'trending',
    rating: 4.9,
    reviews: 204,
    colors: ['Black', 'Red'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    newestOrder: 10,
    featuredOrder: 11,
    fabric: 'Supple Lambskin-Effect Eco Leather • Satin Viscose Lining',
    fit: 'Cropped Asymmetric Cut • Silver zip hardware',
    description:
      'Rebellious editorial biker jacket featuring sculpted lapels, zipped cuffs, and a sharp cropped waistline.',
    image:
      'https://images.unsplash.com/photo-1590647382686-820f2f7be8f3?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'mens-urban-biker-jacket',
    title: 'Obsidian Atelier Biker Jacket',
    categories: ['men', 'streetwear'],
    primaryCategory: 'Men',
    price: 129.0,
    originalPrice: 165.0,
    badge: '-22%',
    badgeType: 'sale',
    rating: 4.8,
    reviews: 95,
    colors: ['Black', 'Blue'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    newestOrder: 9,
    featuredOrder: 12,
    fabric: 'Heavy Matte Grain Vegan Hide • Quilted Interior',
    fit: 'Structured Tailored Shoulders • True to size',
    description:
      'Clean architectural leather jacket paired effortlessly over monochrome tees or crisp poplin shirting.',
    image:
      'https://images.unsplash.com/photo-1628416505867-a4ec95a24b5e?auto=format&fit=crop&w=800&q=80',
  },
];

const COLOR_HEX_MAP = {
  Black: '#151517',
  White: '#ffffff',
  Blue: '#2f5d8c',
  Beige: '#d8c3a5',
  Red: '#d92d3a',
};

const PROMO_CODES = {
  NEWME20: { discount: 20, type: 'percent', minOrder: 0, desc: '20% off everything', label: 'Promo (NEWME20 -20%)' },
  FASHIONISTA20: { discount: 20, type: 'percent', minOrder: 0, desc: '20% off sitewide flash drop', label: 'Promo (FASHIONISTA20 -20%)' },
  SUMMER10: { discount: 10, type: 'percent', minOrder: 50, desc: '10% off orders over $50', label: 'Promo (SUMMER10 -10%)' },
  WELCOME15: { discount: 15, type: 'percent', minOrder: 0, desc: '15% welcome discount for new members', label: 'Promo (WELCOME15 -15%)' },
  FLASH25: { discount: 25, type: 'percent', minOrder: 100, desc: '25% off orders over $100 — flash exclusive', label: 'Promo (FLASH25 -25%)' },
  FRIEND20: { discount: 20, type: 'flat', minOrder: 0, desc: '$20 flat off — referral reward', label: 'Referral (FRIEND20 -$20)' },
  LOYAL30: { discount: 30, type: 'percent', minOrder: 150, desc: '30% off orders over $150 — loyalty perk', label: 'Loyalty (LOYAL30 -30%)' },
  VIP40: { discount: 40, type: 'percent', minOrder: 200, desc: '40% off orders over $200 — VIP exclusive', label: 'VIP (VIP40 -40%)' },
  BIRTHDAY25: { discount: 25, type: 'percent', minOrder: 0, desc: '25% birthday discount', label: 'Birthday (BIRTHDAY25 -25%)' },
  FREESHIP: { discount: 0, type: 'shipping', minOrder: 0, desc: 'Free Express Shipping on any order', label: 'Free Express Shipping (FREESHIP)' },
};

const FREE_SHIPPING_THRESHOLD = 120;
const SHIPPING_FEE = 12;

/* ==========================================================================
   2. Currency System
   ========================================================================== */
const CURRENCIES = {
  USD: { symbol: '$', rate: 1, name: 'US Dollar', decimals: 2 },
  EUR: { symbol: '€', rate: 0.92, name: 'Euro', decimals: 2 },
  GBP: { symbol: '£', rate: 0.79, name: 'British Pound', decimals: 2 },
  INR: { symbol: '₹', rate: 83.5, name: 'Indian Rupee', decimals: 0 },
  AED: { symbol: 'د.إ ', rate: 3.67, name: 'UAE Dirham', decimals: 2 },
  CAD: { symbol: 'C$', rate: 1.38, name: 'Canadian Dollar', decimals: 2 },
  AUD: { symbol: 'A$', rate: 1.54, name: 'Australian Dollar', decimals: 2 },
  JPY: { symbol: '¥', rate: 154, name: 'Japanese Yen', decimals: 0 },
};

/* ==========================================================================
   3. Avatar Presets
   ========================================================================== */
const AVATAR_PRESETS = [
  { id: 'coral', gradient: 'linear-gradient(135deg, #ff3b4e, #e6a817)' },
  { id: 'ocean', gradient: 'linear-gradient(135deg, #2f5d8c, #34A853)' },
  { id: 'purple', gradient: 'linear-gradient(135deg, #7c3aed, #ec4899)' },
  { id: 'dark', gradient: 'linear-gradient(135deg, #111, #4a4a50)' },
  { id: 'mint', gradient: 'linear-gradient(135deg, #34A853, #e6a817)' },
  { id: 'sky', gradient: 'linear-gradient(135deg, #4285F4, #7c3aed)' },
];

/* ==========================================================================
   4. Google Demo Accounts
   ========================================================================== */
const GOOGLE_DEMO_ACCOUNTS = [
  { name: 'Aria Sharma', email: 'aria.sharma@gmail.com' },
  { name: 'Dev Patel', email: 'dev.patel@gmail.com' },
  { name: 'Zara Kapoor', email: 'zara.k@gmail.com' },
];

/* ==========================================================================
   5. FAQ Data
   ========================================================================== */
const FAQ_DATA = [
  { q: 'How long does standard shipping take?', a: 'Standard shipping takes 5-7 business days within the US. Express shipping (free on orders over $120) delivers in 2-3 business days.' },
  { q: 'What is the return policy?', a: 'We offer a 30-day complimentary return on all unworn pieces with original tags attached. Open a support ticket or click Request Return in Order History for a prepaid label.' },
  { q: 'How do promo codes work?', a: 'Enter your promo code in the Shopping Bag drawer, pick one at Checkout, or click Apply to Bag inside My Coupons. Try NEWME20 or FASHIONISTA20 for 20% off!' },
  { q: 'Can I cancel or change my order?', a: 'Orders in "Processing" status can be cancelled directly inside Order History or modified via our concierge within 2 hours of placing your order.' },
  { q: 'How does Google Sign-In work?', a: 'Click "Continue with Google" on the login screen. Select a Google account or enter your Gmail. Your FASHIONISTA profile, addresses, coupons, and orders stay synced!' },
  { q: 'How do I track my order?', a: 'Go to your Member Dashboard → Order History and click "Track Order" on any purchase to see its live 4-step fulfillment timeline.' },
  { q: 'How do I change the store currency?', a: 'Use the Currency selector in the top navigation bar (USD, EUR, GBP, INR, AED, CAD, AUD, JPY) to convert all catalog, cart, wishlist, and checkout prices instantly.' },
  { q: 'How does the referral program work?', a: 'Share your unique referral code from Invite Friends. Friends get 20% off their first order, and you unlock a $20 reward coupon as soon as they join!' },
];

/* ==========================================================================
   6. Concierge Responses
   ========================================================================== */
const CONCIERGE_RESPONSES = {
  greeting: "Hi there! 👋 I'm your FASHIONISTA Style Concierge. Ask me about your orders, coupons, sizing, shipping, or returns!",
  shipping: "Standard shipping: 5-7 business days. Express (free over $120 equivalent): 2-3 business days. Check Order History anytime for live package tracking!",
  return: "We offer 30-day complimentary returns on unworn items with tags. Click 'Request Return' on any delivered order or open a support ticket below.",
  size: "Check the Size Chart inside any product's Quick View for exact Chest/Waist/Hip measurements (XS–XL). You can save your default size inside Edit Profile!",
  default: "Thanks for reaching out! You can also open a Support Ticket right below for 2-hour concierge follow-up. Ask me about orders, coupons, shipping, sizing, or returns!",
};

/* ==========================================================================
   7. Application State & Persistence
   ========================================================================== */
const STORAGE_KEYS = {
  CART: 'fashionista_cart_v1',
  WISHLIST: 'fashionista_wishlist_v1',
  PROMO: 'fashionista_promo_v1',
  USER: 'fashionista_user_v1',
  ACCOUNTS: 'fashionista_accounts_v1',
  GOOGLE_ACCOUNTS: 'fashionista_google_accounts_v1',
  CURRENCY: 'fashionista_currency_v1',
  ADDRESSES: 'fashionista_addresses_v1',
  ORDERS: 'fashionista_orders_v1',
  COUPONS: 'fashionista_coupons_v1',
  INVITES: 'fashionista_invites_v1',
  REFERRAL_CODE: 'fashionista_ref_code_v1',
  TICKETS: 'fashionista_tickets_v1',
  ISSUES: 'fashionista_issues_v1',
};

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Gracefully ignore private mode / quota errors
  }
}

function getInitialAddresses() {
  const saved = loadStorage(STORAGE_KEYS.ADDRESSES, null);
  if (saved !== null) return saved;
  return [
    {
      id: 'ADDR-HOME',
      label: 'Home',
      recipient: 'Aria Sharma',
      phone: '+1 (555) 234-8910',
      street: '245 Mercer St, Apt 4B',
      city: 'New York',
      state: 'NY',
      zip: '10012',
      country: 'United States',
      isDefault: true,
    },
    {
      id: 'ADDR-STUDIO',
      label: 'Studio',
      recipient: 'Aria Sharma',
      phone: '+1 (555) 891-4420',
      street: '88 Crosby St, Floor 3',
      city: 'New York',
      state: 'NY',
      zip: '10012',
      country: 'United States',
      isDefault: false,
    },
  ];
}

function getInitialCoupons() {
  const saved = loadStorage(STORAGE_KEYS.COUPONS, null);
  if (saved) return saved;
  return [
    { code: 'NEWME20', discount: 20, type: 'percent', minOrder: 0, status: 'available', desc: '20% off everything' },
    { code: 'FASHIONISTA20', discount: 20, type: 'percent', minOrder: 0, status: 'available', desc: '20% off sitewide flash drop' },
    { code: 'SUMMER10', discount: 10, type: 'percent', minOrder: 50, status: 'available', desc: '10% off orders over $50' },
    { code: 'WELCOME15', discount: 15, type: 'percent', minOrder: 0, status: 'available', desc: '15% welcome discount for new members' },
    { code: 'FLASH25', discount: 25, type: 'percent', minOrder: 100, status: 'available', desc: '25% off orders over $100 — flash exclusive' },
    { code: 'FREESHIP', discount: 0, type: 'shipping', minOrder: 0, status: 'available', desc: 'Free Express Shipping on any order' },
  ];
}

function getInitialOrders() {
  const saved = loadStorage(STORAGE_KEYS.ORDERS, null);
  if (saved) return saved;
  return [
    {
      id: 'FS-7K2M4X', date: '2026-11-25', status: 'Delivered',
      payment: 'Card ending in •••• 4242',
      trackingNumber: 'FSH9928410NY',
      address: { label: 'Home', recipient: 'Aria Sharma', street: '245 Mercer St, Apt 4B', city: 'New York', state: 'NY', zip: '10012' },
      items: [
        { productId: 'oversized-linen-blazer', title: 'Oversized Linen Blazer', size: 'M', color: 'Beige', quantity: 1, price: 88 },
        { productId: 'ribbed-corset-top', title: 'Ribbed Corset Top', size: 'S', color: 'White', quantity: 2, price: 34 },
      ],
      subtotal: 156, discount: 0, shipping: 0, total: 156,
    },
    {
      id: 'FS-9P3N8R', date: '2026-11-28', status: 'In Transit',
      payment: 'Google Pay',
      trackingNumber: 'FSH9941205LA',
      address: { label: 'Studio', recipient: 'Aria Sharma', street: '88 Crosby St, Floor 3', city: 'New York', state: 'NY', zip: '10012' },
      items: [
        { productId: 'vintage-wash-denim-jacket', title: 'Vintage Wash Denim Jacket', size: 'L', color: 'Blue', quantity: 1, price: 112 },
      ],
      subtotal: 112, discount: 0, shipping: 12, total: 124,
    },
  ];
}

const state = {
  // Existing
  searchQuery: '',
  selectedCategories: new Set(),
  selectedPriceRanges: new Set(),
  selectedColors: new Set(),
  maxPriceCap: 200,
  sortBy: 'featured',
  cardSelections: {},
  cart: loadStorage(STORAGE_KEYS.CART, []),
  wishlist: loadStorage(STORAGE_KEYS.WISHLIST, []),
  activePromoCode: loadStorage(STORAGE_KEYS.PROMO, null),
  user: loadStorage(STORAGE_KEYS.USER, null),
  accounts: loadStorage(STORAGE_KEYS.ACCOUNTS, {}),
  customGoogleAccounts: loadStorage(STORAGE_KEYS.GOOGLE_ACCOUNTS, []),
  quickView: {
    productId: null,
    selectedSize: 'M',
    selectedColor: 'Black',
    quantity: 1,
  },
  lastFocusedElement: null,
  // New
  currency: loadStorage(STORAGE_KEYS.CURRENCY, 'USD'),
  dashboardTab: 'overview',
  pendingDashboardTab: null,
  addresses: getInitialAddresses(),
  orders: getInitialOrders(),
  coupons: getInitialCoupons(),
  invites: loadStorage(STORAGE_KEYS.INVITES, []),
  referralCode: loadStorage(STORAGE_KEYS.REFERRAL_CODE, ''),
  tickets: loadStorage(STORAGE_KEYS.TICKETS, []),
  issues: loadStorage(STORAGE_KEYS.ISSUES, []),
  conciergeMessages: [],
  orderFilter: 'all',
  orderSearch: '',
  expandedOrderId: null,
  expandedOrderMode: null,
  couponFilter: 'available',
};

// Initialize per-card default size & color
PRODUCTS.forEach((product) => {
  state.cardSelections[product.id] = {
    size: product.sizes.includes('M') ? 'M' : product.sizes[0],
    color: product.colors[0],
  };
});

/* ==========================================================================
   8. DOM References
   ========================================================================== */
const dom = {
  // Existing
  searchInput: document.getElementById('search-input'),
  searchClearBtn: document.getElementById('search-clear-btn'),
  searchDropdown: document.getElementById('search-dropdown'),
  wishlistNavBtn: document.getElementById('wishlist-nav-btn'),
  wishlistCount: document.getElementById('wishlist-count'),
  cartNavBtn: document.getElementById('cart-nav-btn'),
  cartCount: document.getElementById('cart-count'),
  profileNavBtn: document.getElementById('profile-nav-btn'),
  loginNavBtn: document.getElementById('login-nav-btn'),

  timerHours: document.getElementById('timer-hours'),
  timerMinutes: document.getElementById('timer-minutes'),
  timerSeconds: document.getElementById('timer-seconds'),
  copyPromoBtn: document.getElementById('copy-promo-btn'),

  filterSidebar: document.getElementById('filter-sidebar'),
  mobileFilterBtn: document.getElementById('mobile-filter-btn'),
  closeFiltersBtn: document.getElementById('close-filters-btn'),
  clearFiltersBtn: document.getElementById('clear-filters-btn'),
  emptyResetBtn: document.getElementById('empty-reset-btn'),
  priceRangeSlider: document.getElementById('price-range-slider'),
  priceRangeValue: document.getElementById('price-range-value'),

  categoryCards: document.querySelectorAll('[data-category-trigger]'),
  resetCategoryCardBtn: document.getElementById('reset-category-card-btn'),
  resultsCount: document.getElementById('results-count'),
  sortSelect: document.getElementById('sort-select'),
  activeFiltersBar: document.getElementById('active-filters-bar'),
  productGrid: document.getElementById('product-grid'),
  emptyCatalogState: document.getElementById('empty-catalog-state'),

  newsletterForm: document.getElementById('newsletter-form'),
  newsletterEmail: document.getElementById('newsletter-email'),
  newsletterFeedback: document.getElementById('newsletter-feedback'),

  overlayBackdrop: document.getElementById('overlay-backdrop'),

  quickViewModal: document.getElementById('quick-view-modal'),
  qvCloseBtn: document.getElementById('qv-close-btn'),
  qvImage: document.getElementById('qv-image'),
  qvBadge: document.getElementById('qv-badge'),
  qvCategory: document.getElementById('qv-category'),
  qvRating: document.getElementById('qv-rating'),
  qvTitle: document.getElementById('qv-title'),
  qvPrice: document.getElementById('qv-price'),
  qvOriginalPrice: document.getElementById('qv-original-price'),
  qvSavings: document.getElementById('qv-savings'),
  qvDescription: document.getElementById('qv-description'),
  qvFabric: document.getElementById('qv-fabric'),
  qvFit: document.getElementById('qv-fit'),
  qvSelectedColor: document.getElementById('qv-selected-color'),
  qvColorOptions: document.getElementById('qv-color-options'),
  qvSelectedSize: document.getElementById('qv-selected-size'),
  qvSizeOptions: document.getElementById('qv-size-options'),
  toggleSizeChartBtn: document.getElementById('toggle-size-chart-btn'),
  qvSizeChart: document.getElementById('qv-size-chart'),
  qvQtyMinus: document.getElementById('qv-qty-minus'),
  qvQtyPlus: document.getElementById('qv-qty-plus'),
  qvQtyValue: document.getElementById('qv-qty-value'),
  qvAddToCartBtn: document.getElementById('qv-add-to-cart-btn'),
  qvWishlistBtn: document.getElementById('qv-wishlist-btn'),

  cartDrawer: document.getElementById('cart-drawer'),
  cartCloseBtn: document.getElementById('cart-close-btn'),
  cartDrawerSubtitle: document.getElementById('cart-drawer-subtitle'),
  shippingProgressText: document.getElementById('shipping-progress-text'),
  shippingProgressFill: document.getElementById('shipping-progress-fill'),
  cartItemsContainer: document.getElementById('cart-items-container'),
  cartFooter: document.getElementById('cart-footer'),
  promoForm: document.getElementById('promo-form'),
  promoCodeInput: document.getElementById('promo-code-input'),
  promoFeedback: document.getElementById('promo-feedback'),
  cartSubtotal: document.getElementById('cart-subtotal'),
  cartDiscountRow: document.getElementById('cart-discount-row'),
  cartDiscountLabel: document.getElementById('cart-discount-label'),
  cartDiscountAmount: document.getElementById('cart-discount-amount'),
  cartShipping: document.getElementById('cart-shipping'),
  cartTotal: document.getElementById('cart-total'),
  checkoutBtn: document.getElementById('checkout-btn'),

  wishlistDrawer: document.getElementById('wishlist-drawer'),
  wishlistCloseBtn: document.getElementById('wishlist-close-btn'),
  wishlistDrawerSubtitle: document.getElementById('wishlist-drawer-subtitle'),
  wishlistItemsContainer: document.getElementById('wishlist-items-container'),

  loginModal: document.getElementById('login-modal'),
  loginCloseBtn: document.getElementById('login-close-btn'),
  loginGuestView: document.getElementById('login-guest-view'),
  loginForm: document.getElementById('login-form'),
  loginName: document.getElementById('login-name'),
  loginEmail: document.getElementById('login-email'),
  loginPassword: document.getElementById('login-password'),
  loginFeedback: document.getElementById('login-feedback'),

  toastContainer: document.getElementById('toast-container'),

  // New – Currency
  currencySelect: document.getElementById('currency-select'),

  // New – Google Auth
  googleLoginBtn: document.getElementById('google-login-btn'),
  googleAuthModal: document.getElementById('google-auth-modal'),
  googleAuthCloseBtn: document.getElementById('google-auth-close-btn'),
  googleAccountsList: document.getElementById('google-accounts-list'),
  googleUseAnotherBtn: document.getElementById('google-use-another-btn'),
  googleBackToLoginBtn: document.getElementById('google-back-to-login-btn'),
  googleChooserView: document.getElementById('google-chooser-view'),
  googleCustomView: document.getElementById('google-custom-view'),
  googleLoadingView: document.getElementById('google-loading-view'),
  googleCustomForm: document.getElementById('google-custom-form'),
  googleCustomBackBtn: document.getElementById('google-custom-back-btn'),
  googleCustomName: document.getElementById('google-custom-name'),
  googleCustomEmail: document.getElementById('google-custom-email'),
  googleCustomFeedback: document.getElementById('google-custom-feedback'),
  googleLoadingText: document.getElementById('google-loading-text'),

  // New – Dashboard
  dashboardModal: document.getElementById('dashboard-modal'),
  dashboardCloseBtn: document.getElementById('dashboard-close-btn'),
  dashSidebarAvatar: document.getElementById('dash-sidebar-avatar'),
  dashUserName: document.getElementById('dash-user-name'),
  dashUserEmail: document.getElementById('dash-user-email'),
  dashAuthBadge: document.getElementById('dash-auth-badge'),
  dashTierPill: document.getElementById('dash-tier-pill'),
  dashEditProfileShortcut: document.getElementById('dash-edit-profile-shortcut'),
  dashLogoutBtn: document.getElementById('dash-logout-btn'),
  dashContinueShoppingBtn: document.getElementById('dash-continue-shopping-btn'),
  dashOverviewGreeting: document.getElementById('dash-overview-greeting'),
  dashOverviewContent: document.getElementById('dash-overview-content'),

  // Dashboard – Profile
  dashProfileForm: document.getElementById('dash-profile-form'),
  profileNameInput: document.getElementById('profile-name-input'),
  profileEmailInput: document.getElementById('profile-email-input'),
  profilePhoneInput: document.getElementById('profile-phone-input'),
  profileDobInput: document.getElementById('profile-dob-input'),
  profileSizeSelect: document.getElementById('profile-size-select'),
  profileDeptSelect: document.getElementById('profile-dept-select'),
  profileBioInput: document.getElementById('profile-bio-input'),
  profilePrefDrops: document.getElementById('profile-pref-drops'),
  profilePrefSms: document.getElementById('profile-pref-sms'),
  profileFormFeedback: document.getElementById('profile-form-feedback'),
  profileResetBtn: document.getElementById('profile-reset-btn'),
  profileAvatarPreview: document.getElementById('profile-avatar-preview'),
  profileAvatarPresets: document.getElementById('profile-avatar-presets'),

  // Dashboard – Wishlist
  dashWishlistContainer: document.getElementById('dash-wishlist-container'),
  dashWishlistAddAllBtn: document.getElementById('dash-wishlist-add-all-btn'),

  // Dashboard – Orders
  ordersStatusFilters: document.getElementById('orders-status-filters'),
  ordersSearchInput: document.getElementById('orders-search-input'),
  dashOrdersList: document.getElementById('dash-orders-list'),

  // Dashboard – Addresses
  addAddressBtn: document.getElementById('add-address-btn'),
  addressFormCard: document.getElementById('address-form-card'),
  addressFormHeading: document.getElementById('address-form-heading'),
  addressEditId: document.getElementById('address-edit-id'),
  addrLabel: document.getElementById('addr-label'),
  addrRecipient: document.getElementById('addr-recipient'),
  addrPhone: document.getElementById('addr-phone'),
  addrStreet: document.getElementById('addr-street'),
  addrCity: document.getElementById('addr-city'),
  addrState: document.getElementById('addr-state'),
  addrZip: document.getElementById('addr-zip'),
  addrCountry: document.getElementById('addr-country'),
  addrIsDefault: document.getElementById('addr-is-default'),
  addressFormFeedback: document.getElementById('address-form-feedback'),
  cancelAddressBtn: document.getElementById('cancel-address-btn'),
  dashAddressesList: document.getElementById('dash-addresses-list'),

  // Dashboard – Coupons
  dashRedeemCouponForm: document.getElementById('dash-redeem-coupon-form'),
  dashRedeemInput: document.getElementById('dash-redeem-input'),
  dashRedeemFeedback: document.getElementById('dash-redeem-feedback'),
  couponsFilterPills: document.getElementById('coupons-filter-pills'),
  dashCouponsList: document.getElementById('dash-coupons-list'),

  // Dashboard – Invite
  dashInviteHero: document.getElementById('dash-invite-hero'),
  inviteFriendForm: document.getElementById('invite-friend-form'),
  inviteFriendName: document.getElementById('invite-friend-name'),
  inviteFriendEmail: document.getElementById('invite-friend-email'),
  inviteFriendNote: document.getElementById('invite-friend-note'),
  inviteFeedback: document.getElementById('invite-feedback'),
  dashInvitedList: document.getElementById('dash-invited-list'),
  inviteStatsSummary: document.getElementById('invite-stats-summary'),

  // Dashboard – Support
  supportFaqSearch: document.getElementById('support-faq-search'),
  supportFaqList: document.getElementById('support-faq-list'),
  conciergeChatLog: document.getElementById('concierge-chat-log'),
  conciergeChatForm: document.getElementById('concierge-chat-form'),
  conciergeChatInput: document.getElementById('concierge-chat-input'),
  supportTicketForm: document.getElementById('support-ticket-form'),
  ticketTopic: document.getElementById('ticket-topic'),
  ticketOrderSelect: document.getElementById('ticket-order-select'),
  ticketMessage: document.getElementById('ticket-message'),
  ticketFeedback: document.getElementById('ticket-feedback'),
  dashTicketsList: document.getElementById('dash-tickets-list'),

  // Dashboard – Report
  reportIssueForm: document.getElementById('report-issue-form'),
  issueCategory: document.getElementById('issue-category'),
  issueSeverity: document.getElementById('issue-severity'),
  issueArea: document.getElementById('issue-area'),
  issueSummary: document.getElementById('issue-summary'),
  issueSteps: document.getElementById('issue-steps'),
  issueIncludeDiag: document.getElementById('issue-include-diag'),
  issueDiagPreview: document.getElementById('issue-diag-preview'),
  issueFeedback: document.getElementById('issue-feedback'),
  reportedIssuesList: document.getElementById('reported-issues-list'),

  // Dashboard nav badges
  dashNavBadgeWishlist: document.getElementById('dash-nav-badge-wishlist'),
  dashNavBadgeOrders: document.getElementById('dash-nav-badge-orders'),
  dashNavBadgeAddresses: document.getElementById('dash-nav-badge-addresses'),
  dashNavBadgeCoupons: document.getElementById('dash-nav-badge-coupons'),

  // Checkout
  checkoutModal: document.getElementById('checkout-modal'),
  checkoutCloseBtn: document.getElementById('checkout-close-btn'),
  checkoutForm: document.getElementById('checkout-form'),
  checkoutFormView: document.getElementById('checkout-form-view'),
  checkoutSuccessView: document.getElementById('checkout-success-view'),
  coName: document.getElementById('co-name'),
  coPhone: document.getElementById('co-phone'),
  coStreet: document.getElementById('co-street'),
  coCity: document.getElementById('co-city'),
  coZip: document.getElementById('co-zip'),
  checkoutSavedAddresses: document.getElementById('checkout-saved-addresses'),
  checkoutItemsSummary: document.getElementById('checkout-items-summary'),
  checkoutCouponSelect: document.getElementById('checkout-coupon-select'),
  checkoutTotalsSummary: document.getElementById('checkout-totals-summary'),
  checkoutFeedback: document.getElementById('checkout-feedback'),
  checkoutSuccessMeta: document.getElementById('checkout-success-meta'),
  checkoutViewOrderBtn: document.getElementById('checkout-view-order-btn'),
  checkoutContinueBtn: document.getElementById('checkout-continue-btn'),
  checkoutSigninShortcut: document.getElementById('checkout-signin-shortcut'),

  // Currency dynamic labels
  promoShippingThreshold: document.getElementById('promo-shipping-threshold'),
  inviteRewardCopy: document.getElementById('invite-reward-copy'),

  // Profile avatar in nav
  profileAvatarBadge: document.getElementById('profile-avatar-badge'),
};

/* ==========================================================================
   9. Utility Functions
   ========================================================================== */
function formatCurrency(amount, decimalsOverride = null) {
  const c = CURRENCIES[state.currency] || CURRENCIES.USD;
  const converted = amount * c.rate;
  const decimals = decimalsOverride !== null ? decimalsOverride : c.decimals;
  if (decimals === 0) {
    return `${c.symbol}${Math.round(converted).toLocaleString('en-US')}`;
  }
  return `${c.symbol}${converted.toFixed(decimals)}`;
}

function updateCurrencyLabels() {
  if (dom.promoShippingThreshold) {
    dom.promoShippingThreshold.textContent = formatCurrency(FREE_SHIPPING_THRESHOLD, 0);
  }
  if (dom.inviteRewardCopy) {
    dom.inviteRewardCopy.textContent = formatCurrency(20, 0);
  }
  const u50 = document.querySelector('[data-price-label="under-50"]');
  const b50 = document.querySelector('[data-price-label="50-100"]');
  const p100 = document.querySelector('[data-price-label="100-plus"]');
  if (u50) u50.textContent = `Under ${formatCurrency(50, 0)}`;
  if (b50) b50.textContent = `${formatCurrency(50, 0)}–${formatCurrency(100, 0)}`;
  if (p100) p100.textContent = `${formatCurrency(100, 0)}+`;
  if (dom.priceRangeValue) {
    dom.priceRangeValue.textContent = formatCurrency(state.maxPriceCap, 0);
  }
}

function calculatePromoOutcome(code, subtotal) {
  if (!code) return { valid: false, discountAmount: 0, freeShipping: false, label: '', reason: '' };
  const promo = PROMO_CODES[code] || state.coupons.find(c => c.code === code);
  if (!promo) {
    return { valid: false, discountAmount: 0, freeShipping: false, label: '', reason: 'Invalid code. Try NEWME20 or FASHIONISTA20.' };
  }
  const minOrder = promo.minOrder || 0;
  if (subtotal < minOrder) {
    return {
      valid: false,
      discountAmount: 0,
      freeShipping: false,
      label: promo.label || code,
      reason: `Requires minimum subtotal of ${formatCurrency(minOrder)}`,
    };
  }
  let discountAmount = 0;
  let freeShipping = false;
  if (promo.type === 'percent') {
    discountAmount = subtotal * (promo.discount / 100);
  } else if (promo.type === 'flat') {
    discountAmount = Math.min(subtotal, promo.discount);
  } else if (promo.type === 'shipping') {
    freeShipping = true;
  }
  const label = promo.label || (
    promo.type === 'flat'
      ? `Promo (${code} -${formatCurrency(promo.discount, 0)})`
      : promo.type === 'shipping'
      ? `Free Express Shipping (${code})`
      : `Promo (${code} -${promo.discount}%)`
  );
  return { valid: true, discountAmount, freeShipping, label, reason: '' };
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function generateId() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

function formatDate(d) {
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function getInitials(name) {
  const parts = (name || '').split(' ').filter(Boolean);
  return parts.length >= 2 ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase() : (parts[0] || 'F')[0].toUpperCase();
}

function timeNow() {
  return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

function getAvatarGradient(avatarId) {
  const preset = AVATAR_PRESETS.find(p => p.id === avatarId);
  return preset ? preset.gradient : AVATAR_PRESETS[0].gradient;
}

/* ==========================================================================
   10. Filtering, Sorting & Rendering Product Grid
   ========================================================================== */
function getFilteredProducts() {
  const query = state.searchQuery.trim().toLowerCase();

  const filtered = PRODUCTS.filter((product) => {
    if (query) {
      const searchable = [
        product.title,
        product.primaryCategory,
        ...product.categories,
        ...product.colors,
        product.description,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(query)) return false;
    }

    if (state.selectedCategories.size > 0) {
      const matchesCat = product.categories.some((cat) =>
        state.selectedCategories.has(cat)
      );
      if (!matchesCat) return false;
    }

    if (state.selectedPriceRanges.size > 0) {
      const p = product.price;
      let matchesPriceBucket = false;
      if (state.selectedPriceRanges.has('under-50') && p < 50) {
        matchesPriceBucket = true;
      }
      if (state.selectedPriceRanges.has('50-100') && p >= 50 && p <= 100) {
        matchesPriceBucket = true;
      }
      if (state.selectedPriceRanges.has('100-plus') && p > 100) {
        matchesPriceBucket = true;
      }
      if (!matchesPriceBucket) return false;
    }

    if (product.price > state.maxPriceCap) {
      return false;
    }

    if (state.selectedColors.size > 0) {
      const matchesColor = product.colors.some((color) =>
        state.selectedColors.has(color)
      );
      if (!matchesColor) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (state.sortBy) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      sorted.sort((a, b) => b.newestOrder - a.newestOrder);
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => a.featuredOrder - b.featuredOrder);
      break;
  }

  return sorted;
}

function updateSidebarCounts() {
  const categoryCountSpans = document.querySelectorAll('[data-count-cat]');
  categoryCountSpans.forEach((span) => {
    const cat = span.dataset.countCat;
    const count = PRODUCTS.filter((p) => p.categories.includes(cat)).length;
    span.textContent = `(${count})`;
  });
}

function syncCategoryCardVisuals() {
  let anyActive = false;
  dom.categoryCards.forEach((card) => {
    const cat = card.dataset.categoryTrigger;
    const isActive = state.selectedCategories.has(cat);
    card.classList.toggle('active', isActive);
    card.setAttribute('aria-pressed', String(isActive));
    if (isActive) anyActive = true;
  });

  dom.resetCategoryCardBtn.hidden = !anyActive;
}

function renderActiveFilterChips() {
  const chips = [];

  if (state.searchQuery.trim()) {
    chips.push({
      type: 'search',
      value: state.searchQuery.trim(),
      label: `Search: "${state.searchQuery.trim()}"`,
    });
  }

  state.selectedCategories.forEach((cat) => {
    chips.push({
      type: 'category',
      value: cat,
      label: `Category: ${capitalize(cat)}`,
    });
  });

  const priceLabels = {
    'under-50': `Under ${formatCurrency(50, 0)}`,
    '50-100': `${formatCurrency(50, 0)}–${formatCurrency(100, 0)}`,
    '100-plus': `${formatCurrency(100, 0)}+`,
  };
  state.selectedPriceRanges.forEach((range) => {
    chips.push({
      type: 'price',
      value: range,
      label: `Price: ${priceLabels[range] || range}`,
    });
  });

  if (state.maxPriceCap < 200) {
    chips.push({
      type: 'cap',
      value: String(state.maxPriceCap),
      label: `Max ${formatCurrency(state.maxPriceCap, 0)}`,
    });
  }

  state.selectedColors.forEach((color) => {
    chips.push({
      type: 'color',
      value: color,
      label: `Color: ${color}`,
    });
  });

  if (chips.length === 0) {
    dom.activeFiltersBar.hidden = true;
    dom.activeFiltersBar.innerHTML = '';
    return;
  }

  dom.activeFiltersBar.hidden = false;
  dom.activeFiltersBar.innerHTML = chips
    .map(
      (chip) => `
      <button
        type="button"
        class="active-filter-chip"
        data-remove-type="${chip.type}"
        data-remove-value="${escapeHtml(chip.value)}"
        aria-label="Remove filter ${escapeHtml(chip.label)}"
      >
        <span>${escapeHtml(chip.label)}</span>
        <span aria-hidden="true">&times;</span>
      </button>
    `
    )
    .join('');
}

function renderProductGrid() {
  const products = getFilteredProducts();
  dom.resultsCount.textContent = `Showing ${products.length} of ${PRODUCTS.length} styles`;
  renderActiveFilterChips();
  syncCategoryCardVisuals();

  if (products.length === 0) {
    dom.productGrid.innerHTML = '';
    dom.emptyCatalogState.hidden = false;
    return;
  }

  dom.emptyCatalogState.hidden = true;

  dom.productGrid.innerHTML = products
    .map((product) => {
      const selected = state.cardSelections[product.id];
      const isWishlisted = state.wishlist.includes(product.id);
      const badgeClass =
        product.badgeType === 'sale'
          ? 'badge-sale'
          : product.badgeType === 'new'
          ? 'badge-new'
          : 'badge-trending';

      const colorDotsHtml = product.colors
        .map((color) => {
          const isSelected = selected.color === color;
          return `
            <button
              type="button"
              class="card-color-dot ${isSelected ? 'selected' : ''}"
              style="background-color: ${COLOR_HEX_MAP[color] || '#111'};"
              data-card-color="${product.id}"
              data-color="${color}"
              aria-label="Select ${color} for ${escapeHtml(product.title)}"
              aria-pressed="${isSelected}"
              title="${color}"
            ></button>
          `;
        })
        .join('');

      const sizePillsHtml = product.sizes
        .map((size) => {
          const isSelected = selected.size === size;
          return `
            <button
              type="button"
              class="size-pill ${isSelected ? 'selected' : ''}"
              data-card-size="${product.id}"
              data-size="${size}"
              aria-label="Select size ${size} for ${escapeHtml(product.title)}"
              aria-pressed="${isSelected}"
            >${size}</button>
          `;
        })
        .join('');

      return `
        <article class="product-card" data-product-id="${product.id}">
          <div class="product-media">
            <span class="product-badge ${badgeClass}">${escapeHtml(product.badge)}</span>
            <button
              type="button"
              class="wishlist-toggle-btn ${isWishlisted ? 'active' : ''}"
              data-wishlist-toggle="${product.id}"
              aria-label="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}: ${escapeHtml(product.title)}"
              aria-pressed="${isWishlisted}"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
            <button
              type="button"
              class="product-image-trigger"
              data-open-quickview="${product.id}"
              aria-label="Quick view ${escapeHtml(product.title)}"
            >
              <img
                src="${product.image}"
                alt="${escapeHtml(product.title)} in ${escapeHtml(selected.color)}"
                class="product-image"
                loading="lazy"
              />
            </button>
            <span class="hover-quick-badge" aria-hidden="true">Quick Preview</span>
          </div>

          <div class="product-body">
            <div class="product-meta-row">
              <span class="product-category-tag">${escapeHtml(product.primaryCategory)}</span>
              <span class="product-rating" aria-label="Rated ${product.rating} out of 5 from ${product.reviews} reviews">
                <span class="star" aria-hidden="true">★</span> ${product.rating.toFixed(1)} (${product.reviews})
              </span>
            </div>

            <button
              type="button"
              class="product-title-btn"
              data-open-quickview="${product.id}"
            >
              ${escapeHtml(product.title)}
            </button>

            <div class="product-price-row">
              <span class="product-sale-price">${formatCurrency(product.price)}</span>
              <span class="product-original-price">${formatCurrency(product.originalPrice)}</span>
            </div>

            <div class="card-colors-row" role="group" aria-label="Color options">
              ${colorDotsHtml}
              <span class="card-color-label">${escapeHtml(selected.color)}</span>
            </div>

            <div class="card-sizes-row" role="group" aria-label="Size options">
              ${sizePillsHtml}
            </div>

            <div class="card-actions">
              <button
                type="button"
                class="btn-add-bag"
                data-add-to-bag="${product.id}"
              >
                Add to Bag
              </button>
              <button
                type="button"
                class="btn-quick-view"
                data-open-quickview="${product.id}"
              >
                Quick View
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

/* ==========================================================================
   11. Live Search Suggestions Dropdown
   ========================================================================== */
function renderSearchDropdown() {
  const query = state.searchQuery.trim().toLowerCase();
  dom.searchClearBtn.hidden = query.length === 0;

  if (!query) {
    dom.searchDropdown.hidden = true;
    dom.searchDropdown.innerHTML = '';
    return;
  }

  const matches = PRODUCTS.filter((p) =>
    `${p.title} ${p.primaryCategory} ${p.colors.join(' ')}`
      .toLowerCase()
      .includes(query)
  ).slice(0, 5);

  if (matches.length === 0) {
    dom.searchDropdown.innerHTML = `
      <div style="padding: 0.75rem; font-size: 0.84rem; color: var(--text-muted); text-align: center;">
        No pieces matched "${escapeHtml(state.searchQuery.trim())}"
      </div>
    `;
    dom.searchDropdown.hidden = false;
    return;
  }

  dom.searchDropdown.innerHTML = matches
    .map(
      (item) => `
      <button
        type="button"
        class="search-suggestion-item"
        data-suggestion-id="${item.id}"
        role="option"
      >
        <img src="${item.image}" alt="${escapeHtml(item.title)}" class="search-suggestion-thumb" />
        <div class="search-suggestion-meta">
          <span class="search-suggestion-title">${escapeHtml(item.title)}</span>
          <span class="search-suggestion-cat">${escapeHtml(item.primaryCategory)}</span>
        </div>
        <span class="search-suggestion-price">${formatCurrency(item.price)}</span>
      </button>
    `
    )
    .join('');

  dom.searchDropdown.hidden = false;
}

/* ==========================================================================
   12. Shopping Bag & Promo Logic
   ========================================================================== */
function addToCart(productId, size, color, quantity = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existingItem = state.cart.find(
    (item) =>
      item.productId === productId &&
      item.size === size &&
      item.color === color
  );

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    state.cart.push({
      key: `${productId}__${size}__${color}`,
      productId,
      size,
      color,
      quantity,
    });
  }

  saveStorage(STORAGE_KEYS.CART, state.cart);
  renderCart();
  showToast(`Added "${product.title}" (${size}, ${color}) to bag`, {
    label: 'View Bag',
    onClick: () => openOverlay(dom.cartDrawer),
  });
}

function updateCartQuantity(itemKey, delta) {
  const item = state.cart.find((entry) => entry.key === itemKey);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    state.cart = state.cart.filter((entry) => entry.key !== itemKey);
  }

  saveStorage(STORAGE_KEYS.CART, state.cart);
  renderCart();
}

function removeCartItem(itemKey) {
  state.cart = state.cart.filter((entry) => entry.key !== itemKey);
  saveStorage(STORAGE_KEYS.CART, state.cart);
  renderCart();
}

function renderCart() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  dom.cartCount.textContent = String(totalItems);
  dom.cartDrawerSubtitle.textContent = `${totalItems} ${
    totalItems === 1 ? 'item' : 'items'
  } selected`;

  let subtotal = 0;

  if (state.cart.length === 0) {
    dom.cartItemsContainer.innerHTML = `
      <div class="drawer-empty">
        <p>Your shopping bag is currently empty.</p>
        <button type="button" class="btn-primary-dark" id="empty-bag-shop-btn">
          Explore New Arrivals
        </button>
      </div>
    `;
    dom.cartFooter.hidden = true;
    dom.shippingProgressText.textContent = `Add ${formatCurrency(
      FREE_SHIPPING_THRESHOLD
    )} more for FREE express shipping`;
    dom.shippingProgressFill.style.width = '0%';
    return;
  }

  dom.cartFooter.hidden = false;

  dom.cartItemsContainer.innerHTML = state.cart
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.productId);
      if (!product) return '';
      const lineTotal = product.price * entry.quantity;
      subtotal += lineTotal;

      return `
        <div class="cart-item-row">
          <img
            src="${product.image}"
            alt="${escapeHtml(product.title)}"
            class="cart-item-thumb"
          />
          <div class="cart-item-info">
            <div class="cart-item-top">
              <h3 class="cart-item-title">${escapeHtml(product.title)}</h3>
              <button
                type="button"
                class="btn-remove-item"
                data-remove-cart="${escapeHtml(entry.key)}"
                aria-label="Remove ${escapeHtml(product.title)} from bag"
              >&times;</button>
            </div>
            <p class="cart-item-variant">
              Size: <strong>${escapeHtml(entry.size)}</strong> • Color: <strong>${escapeHtml(entry.color)}</strong>
            </p>
            <div class="cart-item-bottom">
              <div class="mini-qty-stepper" aria-label="Adjust quantity">
                <button
                  type="button"
                  class="mini-qty-btn"
                  data-cart-qty="${escapeHtml(entry.key)}"
                  data-delta="-1"
                  aria-label="Decrease quantity of ${escapeHtml(product.title)}"
                >&minus;</button>
                <span class="mini-qty-val">${entry.quantity}</span>
                <button
                  type="button"
                  class="mini-qty-btn"
                  data-cart-qty="${escapeHtml(entry.key)}"
                  data-delta="1"
                  aria-label="Increase quantity of ${escapeHtml(product.title)}"
                >+</button>
              </div>
              <span class="cart-item-price">${formatCurrency(lineTotal)}</span>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  // Promo calculation
  let discountAmount = 0;
  let promoFreeShipping = false;
  if (state.activePromoCode) {
    const outcome = calculatePromoOutcome(state.activePromoCode, subtotal);
    if (outcome.valid) {
      discountAmount = outcome.discountAmount;
      promoFreeShipping = outcome.freeShipping;
      dom.cartDiscountRow.hidden = false;
      dom.cartDiscountLabel.textContent = outcome.label;
      dom.cartDiscountAmount.textContent = promoFreeShipping
        ? 'Free Shipping'
        : `-${formatCurrency(discountAmount)}`;
      dom.promoCodeInput.value = state.activePromoCode;
    } else {
      dom.cartDiscountRow.hidden = true;
      dom.promoCodeInput.value = state.activePromoCode;
    }
  } else {
    dom.cartDiscountRow.hidden = true;
  }

  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const qualifiesFreeShipping =
    promoFreeShipping || discountedSubtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCost = qualifiesFreeShipping ? 0 : SHIPPING_FEE;
  const estimatedTotal = discountedSubtotal + shippingCost;

  if (qualifiesFreeShipping) {
    dom.shippingProgressText.textContent =
      'Unlocked! You qualify for FREE express shipping.';
    dom.shippingProgressFill.style.width = '100%';
  } else {
    const remaining = FREE_SHIPPING_THRESHOLD - discountedSubtotal;
    const pct = Math.min(
      100,
      Math.round((discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
    );
    dom.shippingProgressText.textContent = `Add ${formatCurrency(
      remaining
    )} more for FREE express shipping`;
    dom.shippingProgressFill.style.width = `${pct}%`;
  }

  dom.cartSubtotal.textContent = formatCurrency(subtotal);
  dom.cartShipping.textContent =
    shippingCost === 0 ? 'Free' : formatCurrency(shippingCost);
  dom.cartTotal.textContent = formatCurrency(estimatedTotal);
}

/* ==========================================================================
   13. Wishlist Management & Drawer
   ========================================================================== */
function toggleWishlist(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const index = state.wishlist.indexOf(productId);
  if (index > -1) {
    state.wishlist.splice(index, 1);
    showToast(`Removed "${product.title}" from wishlist`);
  } else {
    state.wishlist.push(productId);
    showToast(`Saved "${product.title}" to wishlist`);
  }

  saveStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
  renderWishlist();
  renderProductGrid();
  if (state.quickView.productId === productId) {
    syncQuickViewWishlistButton();
  }
}

function renderWishlist() {
  const count = state.wishlist.length;
  dom.wishlistCount.textContent = String(count);
  dom.wishlistDrawerSubtitle.textContent = `${count} ${
    count === 1 ? 'saved piece' : 'saved pieces'
  }`;

  if (count === 0) {
    dom.wishlistItemsContainer.innerHTML = `
      <div class="drawer-empty">
        <p>No saved pieces yet. Tap the heart icon on any style to curate your wishlist.</p>
      </div>
    `;
    return;
  }

  dom.wishlistItemsContainer.innerHTML = state.wishlist
    .map((id) => {
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) return '';
      const selection = state.cardSelections[id];
      return `
        <div class="cart-item-row">
          <img src="${product.image}" alt="${escapeHtml(product.title)}" class="cart-item-thumb" />
          <div class="cart-item-info">
            <div class="cart-item-top">
              <h3 class="cart-item-title">${escapeHtml(product.title)}</h3>
              <button
                type="button"
                class="btn-remove-item"
                data-wishlist-toggle="${product.id}"
                aria-label="Remove ${escapeHtml(product.title)} from wishlist"
              >&times;</button>
            </div>
            <p class="cart-item-variant">${escapeHtml(product.primaryCategory)} • ${formatCurrency(product.price)}</p>
            <div class="cart-item-bottom">
              <button
                type="button"
                class="btn-add-bag"
                style="padding: 0.42rem 0.9rem; font-size: 0.78rem;"
                data-wishlist-move-bag="${product.id}"
              >
                Move to Bag (${escapeHtml(selection.size)})
              </button>
              <button
                type="button"
                class="btn-text-link"
                data-open-quickview="${product.id}"
              >
                Quick View
              </button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');
}

/* ==========================================================================
   14. Product Quick-View Modal
   ========================================================================== */
function openQuickView(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const cardSelection = state.cardSelections[productId];
  state.quickView = {
    productId,
    selectedSize: cardSelection.size,
    selectedColor: cardSelection.color,
    quantity: 1,
  };

  dom.qvImage.src = product.image;
  dom.qvImage.alt = `${product.title} editorial photo`;
  dom.qvBadge.textContent = product.badge;
  dom.qvBadge.className = `product-badge ${
    product.badgeType === 'sale'
      ? 'badge-sale'
      : product.badgeType === 'new'
      ? 'badge-new'
      : 'badge-trending'
  }`;

  dom.qvCategory.textContent = product.primaryCategory;
  dom.qvRating.textContent = `★ ${product.rating.toFixed(1)} (${product.reviews} reviews)`;
  dom.qvTitle.textContent = product.title;
  dom.qvPrice.textContent = formatCurrency(product.price);
  dom.qvOriginalPrice.textContent = formatCurrency(product.originalPrice);

  const savingsPct = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );
  dom.qvSavings.textContent = `Save ${savingsPct}%`;

  dom.qvDescription.textContent = product.description;
  dom.qvFabric.textContent = `Fabric: ${product.fabric}`;
  dom.qvFit.textContent = `Fit: ${product.fit}`;
  dom.qvQtyValue.textContent = '1';
  dom.qvSizeChart.hidden = true;
  dom.toggleSizeChartBtn.setAttribute('aria-expanded', 'false');

  renderQuickViewOptions(product);
  syncQuickViewWishlistButton();
  openOverlay(dom.quickViewModal);
}

function renderQuickViewOptions(product) {
  dom.qvSelectedColor.textContent = state.quickView.selectedColor;
  dom.qvSelectedSize.textContent = state.quickView.selectedSize;

  dom.qvColorOptions.innerHTML = product.colors
    .map((color) => {
      const isSelected = state.quickView.selectedColor === color;
      return `
        <button
          type="button"
          class="card-color-dot ${isSelected ? 'selected' : ''}"
          style="width: 1.55rem; height: 1.55rem; background-color: ${COLOR_HEX_MAP[color] || '#111'};"
          data-qv-color="${color}"
          role="radio"
          aria-checked="${isSelected}"
          aria-label="Color ${color}"
          title="${color}"
        ></button>
      `;
    })
    .join('');

  dom.qvSizeOptions.innerHTML = product.sizes
    .map((size) => {
      const isSelected = state.quickView.selectedSize === size;
      return `
        <button
          type="button"
          class="size-pill ${isSelected ? 'selected' : ''}"
          style="padding: 0.42rem 0.8rem; font-size: 0.8rem;"
          data-qv-size="${size}"
          role="radio"
          aria-checked="${isSelected}"
        >${size}</button>
      `;
    })
    .join('');
}

function syncQuickViewWishlistButton() {
  const isSaved = state.wishlist.includes(state.quickView.productId);
  dom.qvWishlistBtn.classList.toggle('active', isSaved);
  dom.qvWishlistBtn.setAttribute('aria-pressed', String(isSaved));
}

/* ==========================================================================
   15. Overlays, Modals & Mobile Filter Drawer Controls
   ========================================================================== */
function openOverlay(panelElement) {
  closeAllOverlays(false);
  state.lastFocusedElement = document.activeElement;
  dom.overlayBackdrop.hidden = false;
  panelElement.hidden = false;
  document.body.classList.add('no-scroll');

  const focusTarget = panelElement.querySelector(
    'button, input, select, [tabindex]:not([tabindex="-1"])'
  );
  if (focusTarget) {
    requestAnimationFrame(() => focusTarget.focus());
  }
}

function openMobileFilterDrawer() {
  closeAllOverlays(false);
  state.lastFocusedElement = document.activeElement;
  dom.overlayBackdrop.hidden = false;
  dom.filterSidebar.classList.add('drawer-open');
  dom.mobileFilterBtn.setAttribute('aria-expanded', 'true');
  document.body.classList.add('no-scroll');
}

function closeAllOverlays(restoreFocus = true) {
  dom.quickViewModal.hidden = true;
  dom.cartDrawer.hidden = true;
  dom.wishlistDrawer.hidden = true;
  dom.loginModal.hidden = true;
  dom.googleAuthModal.hidden = true;
  dom.dashboardModal.hidden = true;
  dom.checkoutModal.hidden = true;
  dom.filterSidebar.classList.remove('drawer-open');
  dom.mobileFilterBtn.setAttribute('aria-expanded', 'false');
  dom.overlayBackdrop.hidden = true;
  document.body.classList.remove('no-scroll');

  if (restoreFocus && state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
    state.lastFocusedElement.focus();
    state.lastFocusedElement = null;
  }
}

/* ==========================================================================
   16. Google Sign-In & Account Persistence Helpers
   ========================================================================== */
function getCombinedGoogleAccounts() {
  const seen = new Set();
  const combined = [];
  [...state.customGoogleAccounts, ...GOOGLE_DEMO_ACCOUNTS].forEach((acc) => {
    const key = acc.email.trim().toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      combined.push(acc);
    }
  });
  return combined;
}

function saveCurrentAccountRecord() {
  if (!state.user) return;
  const emailKey = state.user.email.trim().toLowerCase();
  state.accounts[emailKey] = { ...state.user };
  saveStorage(STORAGE_KEYS.USER, state.user);
  saveStorage(STORAGE_KEYS.ACCOUNTS, state.accounts);
}

function getUserLoyaltyPoints() {
  const orderPts = state.orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + Math.round(o.total || 0), 0);
  const joinedPts = state.invites.filter((i) => i.status === 'Joined').length * 250;
  return 200 + orderPts + joinedPts;
}

function ensureUserReferralCode() {
  if (!state.referralCode && state.user) {
    const prefix = (state.user.name || 'FAS')
      .replace(/[^a-zA-Z]/g, '')
      .substring(0, 4)
      .toUpperCase() || 'FASH';
    state.referralCode = `${prefix}-${generateId().substring(0, 4)}`;
    saveStorage(STORAGE_KEYS.REFERRAL_CODE, state.referralCode);
  }
  return state.referralCode || 'FASH-VIP20';
}

function completeLogin({ name, email, authMethod }) {
  const emailKey = email.trim().toLowerCase();
  const savedProfile = state.accounts[emailKey];
  state.user = savedProfile
    ? { ...savedProfile, authMethod }
    : {
        name: name.trim(),
        email: email.trim(),
        phone: '',
        dob: '',
        size: 'M',
        department: 'Women',
        bio: '',
        avatar: 'coral',
        authMethod,
        prefDrops: true,
        prefSms: false,
      };

  saveCurrentAccountRecord();
  ensureUserReferralCode();
  closeAllOverlays(false);
  syncAuthUI();

  const targetTab = state.pendingDashboardTab || 'overview';
  state.pendingDashboardTab = null;
  openDashboard(targetTab);
  const firstName = state.user.name.split(' ')[0];
  showToast(
    authMethod === 'google'
      ? `Welcome to FASHIONISTA, ${firstName}! Signed in with Google.`
      : `Welcome to FASHIONISTA Club, ${firstName}!`
  );
}

function openGoogleAuth() {
  closeAllOverlays(false);

  const accounts = getCombinedGoogleAccounts();
  dom.googleAccountsList.innerHTML = accounts.map((acc, i) => {
    const gradient = AVATAR_PRESETS[i % AVATAR_PRESETS.length].gradient;
    const initials = getInitials(acc.name);
    return `
      <button type="button" class="google-account-row" data-google-name="${escapeHtml(acc.name)}" data-google-email="${escapeHtml(acc.email)}">
        <span class="google-account-avatar" style="background: ${gradient};">${initials}</span>
        <span class="google-account-text">
          <strong>${escapeHtml(acc.name)}</strong>
          <small>${escapeHtml(acc.email)}</small>
        </span>
      </button>
    `;
  }).join('');

  dom.googleChooserView.hidden = false;
  dom.googleCustomView.hidden = true;
  dom.googleLoadingView.hidden = true;

  openOverlay(dom.googleAuthModal);
}

function signInWithGoogle(name, email, rememberCustom = false) {
  if (rememberCustom) {
    const normalized = email.trim().toLowerCase();
    if (!getCombinedGoogleAccounts().some((a) => a.email.toLowerCase() === normalized)) {
      state.customGoogleAccounts.unshift({ name: name.trim(), email: email.trim() });
      saveStorage(STORAGE_KEYS.GOOGLE_ACCOUNTS, state.customGoogleAccounts);
    }
  }

  dom.googleChooserView.hidden = true;
  dom.googleCustomView.hidden = true;
  dom.googleLoadingView.hidden = false;
  dom.googleLoadingText.textContent = `Signing in as ${name}...`;

  setTimeout(() => {
    completeLogin({ name, email, authMethod: 'google' });
  }, 750);
}

/* ==========================================================================
   17. Auth UI
   ========================================================================== */
function syncAuthUI() {
  const footerLoginLinks = document.querySelectorAll('[data-open-login]');

  if (state.user) {
    const firstName = state.user.name.split(' ')[0];
    dom.loginNavBtn.textContent = `Hi, ${firstName}`;
    dom.loginNavBtn.classList.add('logged-in');
    dom.loginNavBtn.setAttribute('aria-label', 'Open member dashboard');
    dom.profileNavBtn.setAttribute('aria-label', 'Open member dashboard');
    dom.loginGuestView.hidden = true;

    const initials = getInitials(state.user.name);
    const gradient = getAvatarGradient(state.user.avatar || 'coral');
    dom.profileAvatarBadge.innerHTML = `<span style="font-size:11px;font-weight:800;color:#fff;">${escapeHtml(initials)}</span>`;
    dom.profileAvatarBadge.style.background = gradient;

    footerLoginLinks.forEach((el) => {
      el.textContent = 'Member Dashboard';
    });
  } else {
    dom.loginNavBtn.textContent = 'Login';
    dom.loginNavBtn.classList.remove('logged-in');
    dom.loginNavBtn.setAttribute('aria-label', 'Open login modal');
    dom.profileNavBtn.setAttribute('aria-label', 'Open member account');
    dom.loginGuestView.hidden = false;

    dom.profileAvatarBadge.innerHTML = `
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
      </svg>
    `;
    dom.profileAvatarBadge.style.background = '';

    footerLoginLinks.forEach((el) => {
      el.textContent = 'Sign In / Register';
    });
  }
}

/* ==========================================================================
   18. Dashboard
   ========================================================================== */
function syncDashboardSidebarUser() {
  if (!state.user) return;
  const initials = getInitials(state.user.name);
  const gradient = getAvatarGradient(state.user.avatar || 'coral');
  dom.dashSidebarAvatar.innerHTML = `<span style="font-size:1.3rem;font-weight:800;color:#fff;">${escapeHtml(initials)}</span>`;
  dom.dashSidebarAvatar.style.background = gradient;
  dom.dashUserName.textContent = state.user.name;
  dom.dashUserEmail.textContent = state.user.email;
  dom.dashAuthBadge.textContent = state.user.authMethod === 'google' ? 'Google Account' : 'Email Member';
  dom.dashTierPill.textContent = `${getUserLoyaltyPoints()} PTS`;
}

function openDashboard(tab = 'overview') {
  if (!state.user) {
    state.pendingDashboardTab = tab;
    openOverlay(dom.loginModal);
    return;
  }
  closeAllOverlays(false);
  syncDashboardSidebarUser();
  switchDashTab(tab);
  openOverlay(dom.dashboardModal);
}

function switchDashTab(tabName) {
  state.dashboardTab = tabName;

  document.querySelectorAll('[data-dash-tab]').forEach((btn) => {
    const isMatch = btn.dataset.dashTab === tabName;
    btn.classList.toggle('active', isMatch);
    btn.setAttribute('aria-selected', String(isMatch));
  });

  document.querySelectorAll('.dash-panel').forEach((panel) => {
    panel.hidden = panel.id !== `dash-panel-${tabName}`;
  });

  updateDashNavBadges();

  switch (tabName) {
    case 'overview': renderDashOverview(); break;
    case 'profile': renderDashProfile(); break;
    case 'wishlist': renderDashWishlist(); break;
    case 'orders': renderDashOrders(); break;
    case 'addresses': renderDashAddresses(); break;
    case 'coupons': renderDashCoupons(); break;
    case 'invite': renderDashInvite(); break;
    case 'support': renderDashSupport(); break;
    case 'report': renderDashReport(); break;
  }
}

function updateDashNavBadges() {
  if (dom.dashNavBadgeWishlist) dom.dashNavBadgeWishlist.textContent = String(state.wishlist.length);
  if (dom.dashNavBadgeOrders) dom.dashNavBadgeOrders.textContent = String(state.orders.length);
  if (dom.dashNavBadgeAddresses) dom.dashNavBadgeAddresses.textContent = String(state.addresses.length);
  const availableCoupons = state.coupons.filter((c) => c.status === 'available').length;
  if (dom.dashNavBadgeCoupons) dom.dashNavBadgeCoupons.textContent = String(availableCoupons);
}

// --- OVERVIEW TAB ---
function renderDashOverview() {
  if (!state.user) return;
  const firstName = state.user.name.split(' ')[0];
  dom.dashOverviewGreeting.textContent = `Welcome back, ${firstName}!`;

  const bagCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const availableCoupons = state.coupons.filter((c) => c.status === 'available').length;

  const stats = [
    { icon: '🛍️', value: bagCount, label: 'Bag Items', action: 'data-open-cart-dash' },
    { icon: '❤️', value: state.wishlist.length, label: 'Saved Styles', action: 'data-dash-jump="wishlist"' },
    { icon: '📦', value: state.orders.length, label: 'Total Orders', action: 'data-dash-jump="orders"' },
    { icon: '🎟️', value: availableCoupons, label: 'Active Coupons', action: 'data-dash-jump="coupons"' },
  ];

  const recentOrders = state.orders.slice(-3).reverse();
  const recentOrdersHtml = recentOrders.length > 0
    ? recentOrders.map((o) => {
        const statusClass = o.status.toLowerCase().replace(/\s+/g, '-');
        return `<div class="order-row" style="padding:0.65rem 0;border-bottom:1px solid var(--border-subtle);align-items:center;">
          <span class="order-id">${escapeHtml(o.id)}</span>
          <span class="order-date">${formatDate(o.date)}</span>
          <span class="order-status-badge status-${statusClass}">${escapeHtml(o.status)}</span>
          <span style="margin-left:auto;font-weight:800;">${formatCurrency(o.total)}</span>
        </div>`;
      }).join('')
    : '<p class="dash-muted-copy">No orders yet. Explore new arrivals to place your first order!</p>';

  dom.dashOverviewContent.innerHTML = `
    <div class="dash-stat-cards-grid">
      ${stats.map((s) => `
        <button type="button" class="dash-overview-stat" ${s.action}>
          <span class="stat-icon" aria-hidden="true">${s.icon}</span>
          <span class="stat-value">${s.value}</span>
          <span class="stat-label">${s.label}</span>
        </button>
      `).join('')}
    </div>
    <div class="dash-recent-section">
      <div class="dash-card-header-inline">
        <h4 class="dash-card-subtitle">Recent Orders</h4>
        <button type="button" class="btn-text-link" data-dash-jump="orders">View All Orders</button>
      </div>
      ${recentOrdersHtml}
    </div>
    <div class="dash-recent-section">
      <h4 class="dash-card-subtitle">Quick Actions</h4>
      <div style="display:flex;gap:0.55rem;flex-wrap:wrap;margin-top:0.5rem;">
        <button type="button" class="btn-outline-dark btn-sm" data-dash-jump="profile">Edit Details</button>
        <button type="button" class="btn-outline-dark btn-sm" data-dash-jump="addresses">Saved Addresses (${state.addresses.length})</button>
        <button type="button" class="btn-outline-dark btn-sm" data-dash-jump="coupons">My Coupons (${availableCoupons})</button>
        <button type="button" class="btn-outline-dark btn-sm" data-dash-jump="invite">Invite Friends</button>
        <button type="button" class="btn-outline-dark btn-sm" data-dash-jump="support">Help &amp; Support</button>
        <button type="button" class="btn-outline-dark btn-sm" data-dash-jump="report">Report App Issue</button>
      </div>
    </div>
  `;
}

// --- PROFILE TAB ---
function renderDashProfile() {
  if (!state.user) return;
  dom.profileNameInput.value = state.user.name || '';
  dom.profileEmailInput.value = state.user.email || '';
  dom.profilePhoneInput.value = state.user.phone || '';
  dom.profileDobInput.value = state.user.dob || '';
  dom.profileSizeSelect.value = state.user.size || 'M';
  dom.profileDeptSelect.value = state.user.department || 'Women';
  dom.profileBioInput.value = state.user.bio || '';
  dom.profilePrefDrops.checked = !!state.user.prefDrops;
  dom.profilePrefSms.checked = !!state.user.prefSms;
  dom.profileFormFeedback.textContent = '';

  const currentAvatar = state.user.avatar || 'coral';
  dom.profileAvatarPresets.innerHTML = AVATAR_PRESETS.map((p) => `
    <button type="button" class="avatar-preset-dot ${p.id === currentAvatar ? 'selected' : ''}" data-avatar-preset="${p.id}" style="background:${p.gradient};width:2rem;height:2rem;border-radius:50%;border:2px solid ${p.id === currentAvatar ? '#111' : 'transparent'};cursor:pointer;" title="${capitalize(p.id)}" aria-label="Select ${capitalize(p.id)} avatar"></button>
  `).join('');

  const gradient = getAvatarGradient(currentAvatar);
  const initials = getInitials(state.user.name);
  dom.profileAvatarPreview.innerHTML = `<span style="font-size:1.5rem;font-weight:800;color:#fff;">${escapeHtml(initials)}</span>`;
  dom.profileAvatarPreview.style.background = gradient;
}

// --- WISHLIST TAB ---
function renderDashWishlist() {
  if (state.wishlist.length === 0) {
    dom.dashWishlistContainer.innerHTML = `
      <div class="drawer-empty" style="grid-column: 1 / -1;">
        <p>No saved pieces yet. Tap the heart icon on any style to curate your wishlist.</p>
        <button type="button" class="btn-primary-dark btn-sm" id="dash-empty-explore-btn">Explore Catalog</button>
      </div>
    `;
    dom.dashWishlistAddAllBtn.hidden = true;
    return;
  }

  dom.dashWishlistAddAllBtn.hidden = false;
  dom.dashWishlistContainer.innerHTML = state.wishlist.map((id) => {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return '';
    const sel = state.cardSelections[id] || { size: 'M', color: product.colors[0] };
    return `
      <div class="dash-wishlist-card">
        <img class="dash-wc-img" src="${product.image}" alt="${escapeHtml(product.title)}" />
        <div class="dash-wc-body">
          <h4 class="dash-wc-title">${escapeHtml(product.title)}</h4>
          <p style="margin:0 0 0.35rem;font-size:0.75rem;color:var(--text-muted);">
            ${escapeHtml(product.primaryCategory)} • Size ${escapeHtml(sel.size)} • ${escapeHtml(sel.color)}
          </p>
          <div>
            <span class="dash-wc-price">${formatCurrency(product.price)}</span>
            <span class="dash-wc-orig">${formatCurrency(product.originalPrice)}</span>
          </div>
          <div class="dash-wc-actions">
            <button type="button" class="btn-add-bag" data-dash-wl-add="${id}">Add to Bag</button>
            <button type="button" class="btn-outline-dark" data-open-quickview="${id}">Quick View</button>
            <button type="button" class="btn-outline-dark" data-dash-wl-remove="${id}" aria-label="Remove ${escapeHtml(product.title)} from wishlist">&times;</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// --- ORDERS TAB ---
function renderDashOrders() {
  let filtered = [...state.orders].reverse();
  if (state.orderFilter !== 'all') {
    filtered = filtered.filter((o) => o.status === state.orderFilter);
  }
  if (state.orderSearch.trim()) {
    const q = state.orderSearch.trim().toLowerCase();
    filtered = filtered.filter((o) =>
      o.id.toLowerCase().includes(q) ||
      o.items.some((item) => item.title.toLowerCase().includes(q))
    );
  }

  dom.ordersStatusFilters.querySelectorAll('[data-order-filter]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.orderFilter === state.orderFilter);
  });

  if (filtered.length === 0) {
    dom.dashOrdersList.innerHTML = '<p class="dash-muted-copy" style="padding:1.5rem;text-align:center;">No matching orders found.</p>';
  } else {
    dom.dashOrdersList.innerHTML = filtered.map((order) => {
      const statusClass = order.status.toLowerCase().replace(/\s+/g, '-');
      const itemsSummary = order.items.map((i) => `${i.title} (${i.size}, ×${i.quantity})`).join(', ');
      const isExpanded = state.expandedOrderId === order.id;

      let detailsHtml = '';
      if (isExpanded && state.expandedOrderMode === 'track') {
        const stepIdx =
          order.status === 'Delivered' || order.status === 'Return Requested' ? 4 :
          order.status === 'In Transit' ? 3 :
          order.status === 'Processing' ? 1 : 0;
        const steps = ['Order Placed', 'Packed at Studio', 'In Transit', 'Delivered'];
        detailsHtml = `
          <div class="order-details-drawer">
            ${order.status === 'Cancelled'
              ? '<p style="margin:0 0 0.4rem;font-weight:700;color:var(--accent-coral);">This order was cancelled.</p>'
              : `<div class="order-tracking-steps">
                  ${steps.map((label, idx) => `<div class="tracking-step ${idx < stepIdx ? 'done' : ''}">${idx < stepIdx ? '✓ ' : ''}${label}</div>`).join('')}
                </div>`
            }
            <p style="margin:0;"><strong>Tracking #:</strong> ${escapeHtml(order.trackingNumber || ('FSH' + order.id.replace('FS-', '')))} • <strong>Carrier:</strong> FASHIONISTA Express</p>
            <p style="margin:0.25rem 0 0;"><strong>Ship To:</strong> ${escapeHtml(order.address.recipient)}, ${escapeHtml(order.address.street)}, ${escapeHtml(order.address.city)} ${escapeHtml(order.address.zip)}</p>
          </div>
        `;
      } else if (isExpanded && state.expandedOrderMode === 'receipt') {
        detailsHtml = `
          <div class="order-details-drawer">
            <p style="margin:0 0 0.45rem;"><strong>Payment Method:</strong> ${escapeHtml(order.payment || 'Card')}</p>
            ${order.items.map((item) => `
              <div style="display:flex;justify-content:space-between;padding:0.2rem 0;">
                <span>${escapeHtml(item.title)} (${escapeHtml(item.size)} / ${escapeHtml(item.color)}) × ${item.quantity}</span>
                <strong>${formatCurrency(item.price * item.quantity)}</strong>
              </div>
            `).join('')}
            <hr style="border:none;border-top:1px solid var(--border-subtle);margin:0.45rem 0;" />
            <div style="display:flex;justify-content:space-between;"><span>Subtotal</span><span>${formatCurrency(order.subtotal)}</span></div>
            ${order.discount > 0 ? `<div style="display:flex;justify-content:space-between;color:var(--accent-coral);"><span>Discount${order.promoCode ? ` (${escapeHtml(order.promoCode)})` : ''}</span><span>-${formatCurrency(order.discount)}</span></div>` : ''}
            <div style="display:flex;justify-content:space-between;"><span>Shipping</span><span>${order.shipping === 0 ? 'Free' : formatCurrency(order.shipping)}</span></div>
            <div style="display:flex;justify-content:space-between;font-weight:800;margin-top:0.25rem;"><span>Total Paid</span><span>${formatCurrency(order.total)}</span></div>
          </div>
        `;
      }

      return `
        <div class="order-card">
          <div class="order-row">
            <div class="order-meta">
              <span class="order-id">${escapeHtml(order.id)}</span>
              <span class="order-date">${formatDate(order.date)} • ${order.items.reduce((s, i) => s + i.quantity, 0)} piece(s)</span>
              <span class="order-items-preview">${escapeHtml(itemsSummary)}</span>
            </div>
            <div class="order-right">
              <span class="order-total">${formatCurrency(order.total)}</span>
              <span class="order-status-badge status-${statusClass}">${escapeHtml(order.status)}</span>
            </div>
          </div>
          <div class="order-actions-row">
            <button type="button" class="btn-outline-dark btn-sm" data-order-track="${order.id}">
              ${isExpanded && state.expandedOrderMode === 'track' ? 'Hide Tracking' : 'Track Order'}
            </button>
            <button type="button" class="btn-outline-dark btn-sm" data-order-receipt="${order.id}">
              ${isExpanded && state.expandedOrderMode === 'receipt' ? 'Hide Receipt' : 'View Receipt'}
            </button>
            <button type="button" class="btn-outline-dark btn-sm" data-order-reorder="${order.id}">
              Buy Again
            </button>
            ${order.status === 'Processing' ? `<button type="button" class="btn-outline-dark btn-sm" data-order-cancel="${order.id}">Cancel Order</button>` : ''}
            ${order.status === 'Delivered' ? `<button type="button" class="btn-outline-dark btn-sm" data-order-return="${order.id}">Request Return</button>` : ''}
          </div>
          ${detailsHtml}
        </div>
      `;
    }).join('');
  }

  if (dom.ticketOrderSelect) {
    dom.ticketOrderSelect.innerHTML = '<option value="">— None —</option>' +
      state.orders.map((o) => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.id)} (${formatDate(o.date)})</option>`).join('');
  }
}

// --- ADDRESSES TAB ---
function renderDashAddresses() {
  const labelIcons = { Home: '🏠', Work: '🏢', Campus: '🎓', Studio: '🎨', Other: '📍' };

  if (state.addresses.length === 0) {
    dom.dashAddressesList.innerHTML = '<p class="dash-muted-copy" style="grid-column:1/-1;padding:1.5rem;text-align:center;">No saved addresses yet. Add one to speed up checkout!</p>';
  } else {
    dom.dashAddressesList.innerHTML = state.addresses.map((addr) => `
      <div class="address-card ${addr.isDefault ? 'is-default' : ''}">
        <div class="address-card-top">
          <span>${labelIcons[addr.label] || '📍'} <strong>${escapeHtml(addr.label)}</strong></span>
          ${addr.isDefault ? '<span class="dash-tier-pill" style="background:var(--accent-success);">Default</span>' : ''}
        </div>
        <p style="margin:0.25rem 0 0;font-size:0.88rem;font-weight:700;">${escapeHtml(addr.recipient)}</p>
        <p style="margin:0.15rem 0;font-size:0.83rem;color:var(--text-secondary);line-height:1.45;">
          ${escapeHtml(addr.street)}<br/>
          ${escapeHtml(addr.city)}, ${escapeHtml(addr.state)} ${escapeHtml(addr.zip)}<br/>
          ${escapeHtml(addr.country || 'United States')}
        </p>
        ${addr.phone ? `<p style="margin:0;font-size:0.8rem;color:var(--text-muted);">${escapeHtml(addr.phone)}</p>` : ''}
        <div style="display:flex;gap:0.4rem;margin-top:auto;padding-top:0.65rem;flex-wrap:wrap;">
          ${!addr.isDefault ? `<button type="button" class="btn-primary-dark btn-sm" data-default-address="${addr.id}">Set Default</button>` : ''}
          <button type="button" class="btn-outline-dark btn-sm" data-edit-address="${addr.id}">Edit</button>
          <button type="button" class="btn-outline-dark btn-sm" data-delete-address="${addr.id}">Delete</button>
        </div>
      </div>
    `).join('');
  }
}

function showAddressForm(editAddr = null) {
  dom.addressFormCard.hidden = false;
  dom.addressFormFeedback.textContent = '';
  if (editAddr) {
    dom.addressFormHeading.textContent = 'Edit Shipping Address';
    dom.addressEditId.value = editAddr.id;
    dom.addrLabel.value = editAddr.label;
    dom.addrRecipient.value = editAddr.recipient;
    dom.addrPhone.value = editAddr.phone || '';
    dom.addrStreet.value = editAddr.street;
    dom.addrCity.value = editAddr.city;
    dom.addrState.value = editAddr.state;
    dom.addrZip.value = editAddr.zip;
    dom.addrCountry.value = editAddr.country || 'United States';
    dom.addrIsDefault.checked = !!editAddr.isDefault;
  } else {
    dom.addressFormHeading.textContent = 'Add Shipping Address';
    dom.addressEditId.value = '';
    dom.addrLabel.value = 'Home';
    dom.addrRecipient.value = state.user ? state.user.name : '';
    dom.addrPhone.value = state.user ? (state.user.phone || '') : '';
    dom.addrStreet.value = '';
    dom.addrCity.value = '';
    dom.addrState.value = '';
    dom.addrZip.value = '';
    dom.addrCountry.value = 'United States';
    dom.addrIsDefault.checked = state.addresses.length === 0;
  }
}

// --- COUPONS TAB ---
function renderDashCoupons() {
  dom.couponsFilterPills.querySelectorAll('[data-coupon-filter]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.couponFilter === state.couponFilter);
  });

  let filtered;
  if (state.couponFilter === 'applied') {
    filtered = state.coupons.filter((c) => c.code === state.activePromoCode);
  } else {
    filtered = state.coupons.filter((c) => c.status === state.couponFilter);
  }

  if (filtered.length === 0) {
    dom.dashCouponsList.innerHTML = `<p class="dash-muted-copy" style="grid-column:1/-1;padding:1.5rem;text-align:center;">No ${escapeHtml(state.couponFilter)} coupons right now.</p>`;
  } else {
    dom.dashCouponsList.innerHTML = filtered.map((c) => {
      const isApplied = c.code === state.activePromoCode;
      let actions = '';
      if (c.status === 'available' && !isApplied) {
        actions = `<button type="button" class="btn-add-bag btn-sm" data-coupon-apply="${c.code}">Apply to Bag</button><button type="button" class="btn-outline-dark btn-sm" data-coupon-copy="${c.code}">Copy Code</button>`;
      } else if (isApplied) {
        actions = `<button type="button" class="btn-outline-dark btn-sm" data-coupon-remove="${c.code}">Remove from Bag</button><button type="button" class="btn-primary-dark btn-sm" data-open-cart-dash>View Bag</button>`;
      }
      return `
        <div class="coupon-card ${c.status === 'used' ? 'coupon-used' : ''}">
          <span class="coupon-card-status status-${isApplied ? 'applied' : c.status}">${isApplied ? 'applied' : c.status}</span>
          <div class="coupon-code-label">${escapeHtml(c.code)}</div>
          <p class="coupon-desc">${escapeHtml(c.desc)}</p>
          <p class="coupon-min-order">Min. order: ${c.minOrder > 0 ? formatCurrency(c.minOrder) : 'None'}</p>
          <div class="coupon-card-actions">${actions}</div>
        </div>
      `;
    }).join('');
  }
}

// --- INVITE TAB ---
function renderDashInvite() {
  if (!state.user) return;
  const refCode = ensureUserReferralCode();
  const rewardText = formatCurrency(20, 0);
  if (dom.inviteRewardCopy) dom.inviteRewardCopy.textContent = rewardText;

  dom.dashInviteHero.innerHTML = `
    <div style="text-align:center;">
      <span class="section-kicker" style="color:var(--accent-coral);">GIVE 20% OFF • GET ${rewardText}</span>
      <h3 style="margin:0 0 0.45rem;font-family:var(--font-serif);font-size:1.45rem;">Your Personal Referral Code</h3>
      <p class="coupon-code-label">${escapeHtml(refCode)}</p>
      <p style="font-size:0.84rem;color:rgba(255,255,255,0.75);margin:0.45rem 0 0.85rem;">
        Share your code or invite link — friends get 20% off their first bag and you unlock ${rewardText} off!
      </p>
      <div style="display:flex;gap:0.55rem;justify-content:center;flex-wrap:wrap;">
        <button type="button" class="btn-primary-dark btn-sm" style="background:var(--accent-coral);border-color:var(--accent-coral);" data-copy-ref="${escapeHtml(refCode)}">Copy Invite Link</button>
        <button type="button" class="btn-outline-dark btn-sm" data-share-ref-email="${escapeHtml(refCode)}">Share via Email</button>
      </div>
    </div>
  `;

  if (state.invites.length === 0) {
    dom.dashInvitedList.innerHTML = '<p class="dash-muted-copy">No friends invited yet. Send your first invite on the left!</p>';
  } else {
    dom.dashInvitedList.innerHTML = state.invites.map((inv, idx) => `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.65rem;padding:0.55rem 0;border-bottom:1px solid var(--border-subtle);flex-wrap:wrap;">
        <div>
          <strong style="font-size:0.88rem;">${escapeHtml(inv.name)}</strong>
          <div style="color:var(--text-muted);font-size:0.78rem;">${escapeHtml(inv.email)} • ${formatDate(inv.date)}</div>
        </div>
        <div style="display:flex;align-items:center;gap:0.45rem;">
          <span class="order-status-badge status-${inv.status === 'Joined' ? 'delivered' : 'processing'}">${escapeHtml(inv.status)}</span>
          ${inv.status !== 'Joined' ? `<button type="button" class="btn-outline-dark btn-sm" data-simulate-invite-join="${idx}">Mark Joined</button>` : ''}
        </div>
      </div>
    `).join('');
  }

  const joinedCount = state.invites.filter((i) => i.status === 'Joined').length;
  dom.inviteStatsSummary.textContent = `${state.invites.length} invited • ${joinedCount} joined`;
}

// --- SUPPORT TAB ---
function renderDashSupport() {
  renderFaqList(dom.supportFaqSearch ? dom.supportFaqSearch.value : '');
  renderConciergeChat();
  renderTicketsList();
  if (dom.ticketOrderSelect) {
    dom.ticketOrderSelect.innerHTML = '<option value="">— None —</option>' +
      state.orders.map((o) => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.id)} (${formatDate(o.date)})</option>`).join('');
  }
}

function renderFaqList(query) {
  const q = (query || '').toLowerCase();
  const filtered = q ? FAQ_DATA.filter((f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)) : FAQ_DATA;

  dom.supportFaqList.innerHTML = filtered.length === 0
    ? '<p class="dash-muted-copy" style="padding:0.5rem 0;">No matching FAQs found.</p>'
    : filtered.map((faq, i) => `
      <div class="faq-item">
        <button type="button" class="faq-toggle-btn" data-faq-index="${i}" aria-expanded="false">
          <span>${escapeHtml(faq.q)}</span>
          <span class="faq-chevron" aria-hidden="true">▸</span>
        </button>
        <div class="faq-answer" hidden>
          <p>${escapeHtml(faq.a)}</p>
        </div>
      </div>
    `).join('');
}

function renderConciergeChat() {
  if (state.conciergeMessages.length === 0) {
    state.conciergeMessages.push({ from: 'bot', text: CONCIERGE_RESPONSES.greeting, time: timeNow() });
  }

  dom.conciergeChatLog.innerHTML = state.conciergeMessages.map((msg) => `
    <div class="concierge-msg ${msg.from}">
      <p>${escapeHtml(msg.text)}</p>
      <span class="concierge-msg-time">${msg.time}</span>
    </div>
  `).join('');

  dom.conciergeChatLog.scrollTop = dom.conciergeChatLog.scrollHeight;
}

function addConciergeMessage(text) {
  state.conciergeMessages.push({ from: 'user', text, time: timeNow() });
  renderConciergeChat();

  setTimeout(() => {
    const lower = text.toLowerCase();
    let response = CONCIERGE_RESPONSES.default;
    if (lower.includes('order') || lower.includes('track') || lower.includes('where')) {
      const latest = state.orders[state.orders.length - 1];
      response = latest
        ? `Your latest order is ${latest.id} (${formatDate(latest.date)}) — currently "${latest.status}" for ${formatCurrency(latest.total)}. Open Order History to track every step!`
        : 'You have not placed an order yet! Add items to your bag and try Express Checkout.';
    } else if (lower.includes('ship') || lower.includes('deliver')) {
      response = CONCIERGE_RESPONSES.shipping;
    } else if (lower.includes('return') || lower.includes('exchange')) {
      response = CONCIERGE_RESPONSES.return;
    } else if (lower.includes('size') || lower.includes('fit')) {
      response = CONCIERGE_RESPONSES.size;
    } else if (lower.includes('coupon') || lower.includes('code') || lower.includes('promo') || lower.includes('discount')) {
      const avail = state.coupons.filter((c) => c.status === 'available').map((c) => c.code);
      response = avail.length > 0
        ? `You currently have ${avail.length} available coupons: ${avail.join(', ')}. Visit My Coupons to apply one straight to your bag!`
        : 'All your wallet coupons have been used — try redeeming WELCOME15 or FLASH25 in My Coupons!';
    }

    state.conciergeMessages.push({ from: 'bot', text: response, time: timeNow() });
    renderConciergeChat();
  }, 450);
}

function renderTicketsList() {
  if (state.tickets.length === 0) {
    dom.dashTicketsList.innerHTML = '<p class="dash-muted-copy">No support tickets yet. Need help? Create a ticket on the left.</p>';
  } else {
    const sorted = [...state.tickets].sort((a, b) => new Date(b.date) - new Date(a.date));
    dom.dashTicketsList.innerHTML = sorted.map((t) => {
      const isResolved = t.status === 'Resolved';
      return `
        <div style="padding:0.7rem 0;border-bottom:1px solid var(--border-subtle);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
            <strong style="font-size:0.88rem;">TK-${escapeHtml(t.id)}</strong>
            <span class="order-status-badge status-${isResolved ? 'delivered' : 'processing'}">${escapeHtml(t.status)}</span>
          </div>
          <p style="font-size:0.82rem;margin:0.25rem 0;color:var(--text-muted);">${escapeHtml(t.topic)}${t.relatedOrder ? ` • ${escapeHtml(t.relatedOrder)}` : ''}</p>
          <p style="font-size:0.83rem;margin:0 0 0.45rem;">${escapeHtml(t.message)}</p>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:0.75rem;color:var(--text-muted);">${formatDate(t.date)}</span>
            ${!isResolved ? `<button type="button" class="btn-outline-dark btn-sm" data-resolve-ticket="${escapeHtml(t.id)}">Mark Resolved</button>` : ''}
          </div>
        </div>
      `;
    }).join('');
  }
}

// --- REPORT TAB ---
function renderDashReport() {
  renderDiagPreview();
  renderReportedIssues();
}

function renderDiagPreview() {
  if (dom.issueIncludeDiag && dom.issueIncludeDiag.checked) {
    dom.issueDiagPreview.hidden = false;
    dom.issueDiagPreview.textContent =
      `User Agent: ${navigator.userAgent}\n` +
      `Screen: ${screen.width}×${screen.height} | Viewport: ${window.innerWidth}×${window.innerHeight}\n` +
      `Currency: ${state.currency} | Auth: ${state.user ? state.user.authMethod : 'guest'}\n` +
      `Cart Items: ${state.cart.reduce((s, i) => s + i.quantity, 0)} | Timestamp: ${new Date().toISOString()}`;
  } else {
    dom.issueDiagPreview.hidden = true;
    dom.issueDiagPreview.textContent = '';
  }
}

function renderReportedIssues() {
  if (state.issues.length === 0) {
    dom.reportedIssuesList.innerHTML = '<p class="dash-muted-copy">No app issues reported yet. Everything running smoothly!</p>';
  } else {
    const sorted = [...state.issues].sort((a, b) => new Date(b.date) - new Date(a.date));
    const severityColors = { Low: '#137c47', Medium: '#b8860b', High: '#e65100', Critical: '#d92d3a' };
    dom.reportedIssuesList.innerHTML = sorted.map((issue) => {
      const isFixed = issue.status === 'Resolved';
      return `
        <div style="padding:0.7rem 0;border-bottom:1px solid var(--border-subtle);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
            <span style="font-size:0.84rem;font-weight:700;">#${escapeHtml(issue.id)} • ${escapeHtml(issue.category)}</span>
            <span style="font-size:0.72rem;font-weight:700;padding:0.15rem 0.55rem;border-radius:999px;background:${severityColors[issue.severity] || '#666'};color:#fff;">${escapeHtml(issue.severity)}</span>
          </div>
          <p style="font-size:0.86rem;font-weight:600;margin:0.25rem 0 0.15rem;">${escapeHtml(issue.summary)}</p>
          <p style="font-size:0.78rem;color:var(--text-secondary);margin:0 0 0.45rem;">Area: ${escapeHtml(issue.area)} — ${escapeHtml(issue.steps)}</p>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.45rem;flex-wrap:wrap;">
            <span style="font-size:0.74rem;color:var(--text-muted);">${formatDate(issue.date)} • <strong class="order-status-badge status-${isFixed ? 'delivered' : 'processing'}">${escapeHtml(issue.status)}</strong></span>
            <div style="display:flex;gap:0.35rem;">
              ${!isFixed ? `<button type="button" class="btn-outline-dark btn-sm" data-resolve-issue="${escapeHtml(issue.id)}">Mark Resolved</button>` : ''}
              <button type="button" class="btn-outline-dark btn-sm" data-delete-issue="${escapeHtml(issue.id)}">Delete</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }
}

/* ==========================================================================
   19. Checkout Flow
   ========================================================================== */
function renderCheckoutSummary() {
  let subtotal = 0;
  dom.checkoutItemsSummary.innerHTML = state.cart.map((entry) => {
    const product = PRODUCTS.find((p) => p.id === entry.productId);
    if (!product) return '';
    const lineTotal = product.price * entry.quantity;
    subtotal += lineTotal;
    return `
      <div style="display:flex;gap:0.6rem;align-items:center;padding:0.45rem 0;border-bottom:1px solid var(--border-subtle);">
        <img src="${product.image}" alt="${escapeHtml(product.title)}" style="width:40px;height:50px;object-fit:cover;border-radius:4px;" />
        <div style="flex:1;font-size:0.84rem;">
          <p style="margin:0;font-weight:700;">${escapeHtml(product.title)}</p>
          <p style="margin:0;color:var(--text-muted);">${escapeHtml(entry.size)} / ${escapeHtml(entry.color)} × ${entry.quantity}</p>
        </div>
        <span style="font-weight:700;font-size:0.86rem;">${formatCurrency(lineTotal)}</span>
      </div>
    `;
  }).join('');

  if (dom.checkoutCouponSelect) {
    const availableCoupons = state.coupons.filter((c) => c.status === 'available');
    dom.checkoutCouponSelect.innerHTML =
      '<option value="">— No Coupon Applied —</option>' +
      availableCoupons.map((c) => `
        <option value="${escapeHtml(c.code)}" ${state.activePromoCode === c.code ? 'selected' : ''}>
          ${escapeHtml(c.code)} — ${escapeHtml(c.desc)}
        </option>
      `).join('');
  }

  const outcome = state.activePromoCode
    ? calculatePromoOutcome(state.activePromoCode, subtotal)
    : { valid: false, discountAmount: 0, freeShipping: false, label: '', reason: '' };

  const discountAmount = outcome.valid ? outcome.discountAmount : 0;
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const shipping = (outcome.valid && outcome.freeShipping) || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = afterDiscount + shipping;

  let totalsHtml = `<div class="total-row"><span>Subtotal</span><span>${formatCurrency(subtotal)}</span></div>`;
  if (outcome.valid) {
    totalsHtml += `<div class="total-row discount-row"><span>${escapeHtml(outcome.label)}</span><span>${outcome.freeShipping ? 'Free Shipping' : `-${formatCurrency(discountAmount)}`}</span></div>`;
  } else if (state.activePromoCode && outcome.reason) {
    totalsHtml += `<div class="total-row" style="color:var(--accent-coral);font-size:0.78rem;"><span>${escapeHtml(state.activePromoCode)}</span><span>${escapeHtml(outcome.reason)}</span></div>`;
  }
  totalsHtml += `
    <div class="total-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : formatCurrency(shipping)}</span></div>
    <div class="total-row total-final"><span>Total</span><span>${formatCurrency(total)}</span></div>
  `;
  dom.checkoutTotalsSummary.innerHTML = totalsHtml;
}

function openCheckout() {
  if (state.cart.length === 0) return;

  closeAllOverlays(false);

  if (state.user && state.addresses.length > 0) {
    dom.checkoutSavedAddresses.innerHTML = state.addresses.map((addr, i) => {
      const isDefault = addr.isDefault || i === 0;
      return `
        <label class="payment-option-card">
          <input type="radio" name="checkout-address" value="${addr.id}" ${isDefault ? 'checked' : ''} data-co-addr="${addr.id}" />
          <span><strong>${escapeHtml(addr.label)}:</strong> ${escapeHtml(addr.recipient)}, ${escapeHtml(addr.street)}, ${escapeHtml(addr.city)} ${escapeHtml(addr.zip)}</span>
        </label>
      `;
    }).join('');

    const defaultAddr = state.addresses.find((a) => a.isDefault) || state.addresses[0];
    if (defaultAddr) {
      dom.coName.value = defaultAddr.recipient;
      dom.coPhone.value = defaultAddr.phone || '';
      dom.coStreet.value = defaultAddr.street;
      dom.coCity.value = defaultAddr.city;
      dom.coZip.value = defaultAddr.zip;
    }
  } else {
    dom.checkoutSavedAddresses.innerHTML = state.user
      ? '<p class="dash-muted-copy">No saved addresses yet. Enter shipping details below.</p>'
      : '<p class="dash-muted-copy">Checking out as guest. Enter your delivery details below.</p>';
    dom.coName.value = state.user ? (state.user.name || '') : '';
    dom.coPhone.value = state.user ? (state.user.phone || '') : '';
    dom.coStreet.value = '';
    dom.coCity.value = '';
    dom.coZip.value = '';
  }

  if (dom.checkoutSigninShortcut) {
    dom.checkoutSigninShortcut.hidden = !!state.user;
  }

  renderCheckoutSummary();
  dom.checkoutFeedback.textContent = '';
  dom.checkoutFormView.hidden = false;
  dom.checkoutSuccessView.hidden = true;

  openOverlay(dom.checkoutModal);
}

function handleCheckoutSubmit(e) {
  e.preventDefault();

  const name = dom.coName.value.trim();
  const phone = dom.coPhone.value.trim();
  const street = dom.coStreet.value.trim();
  const city = dom.coCity.value.trim();
  const zip = dom.coZip.value.trim();

  if (!name || !phone || !street || !city || !zip) {
    dom.checkoutFeedback.textContent = 'Please fill in all required address fields.';
    return;
  }

  let subtotal = 0;
  const orderItems = state.cart.map((entry) => {
    const product = PRODUCTS.find((p) => p.id === entry.productId);
    if (!product) return null;
    const lineTotal = product.price * entry.quantity;
    subtotal += lineTotal;
    return {
      productId: entry.productId,
      title: product.title,
      size: entry.size,
      color: entry.color,
      quantity: entry.quantity,
      price: product.price,
    };
  }).filter(Boolean);

  const outcome = state.activePromoCode
    ? calculatePromoOutcome(state.activePromoCode, subtotal)
    : { valid: false, discountAmount: 0, freeShipping: false };

  const discountAmount = outcome.valid ? outcome.discountAmount : 0;
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const shipping = (outcome.valid && outcome.freeShipping) || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = afterDiscount + shipping;

  const paymentRadio = document.querySelector('input[name="payment-method"]:checked');
  const payment = paymentRadio ? paymentRadio.value : 'Card ending in •••• 4242';

  const orderId = 'FS-' + generateId();
  const orderDate = new Date().toISOString().split('T')[0];

  const order = {
    id: orderId,
    date: orderDate,
    status: 'Processing',
    payment,
    promoCode: outcome.valid ? state.activePromoCode : null,
    trackingNumber: 'FSH' + generateId(),
    address: { label: 'Shipping', recipient: name, street, city, state: '', zip },
    items: orderItems,
    subtotal,
    discount: discountAmount,
    shipping,
    total,
  };

  state.orders.push(order);
  saveStorage(STORAGE_KEYS.ORDERS, state.orders);

  if (state.activePromoCode && outcome.valid && state.activePromoCode !== 'NEWME20' && state.activePromoCode !== 'FASHIONISTA20') {
    const coupon = state.coupons.find((c) => c.code === state.activePromoCode);
    if (coupon) {
      coupon.status = 'used';
      saveStorage(STORAGE_KEYS.COUPONS, state.coupons);
    }
  }

  const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  state.cart = [];
  state.activePromoCode = null;
  saveStorage(STORAGE_KEYS.CART, []);
  saveStorage(STORAGE_KEYS.PROMO, null);
  dom.promoFeedback.textContent = '';
  dom.promoCodeInput.value = '';
  renderCart();

  dom.checkoutFormView.hidden = true;
  dom.checkoutSuccessView.hidden = false;
  dom.checkoutSuccessMeta.textContent = `Order #${orderId} placed on ${formatDate(orderDate)} (${formatCurrency(total)}). ${totalItems} ${totalItems === 1 ? 'piece' : 'pieces'} — estimated delivery in 2-5 business days.`;
}

/* ==========================================================================
   20. Live Flash Sale Countdown Timer (02 : 15 : 42)
   ========================================================================== */
function startFlashSaleCountdown() {
  let remainingSeconds = 2 * 3600 + 15 * 60 + 42;

  const updateDisplay = () => {
    const hours = Math.floor(remainingSeconds / 3600);
    const minutes = Math.floor((remainingSeconds % 3600) / 60);
    const seconds = remainingSeconds % 60;

    dom.timerHours.textContent = String(hours).padStart(2, '0');
    dom.timerMinutes.textContent = String(minutes).padStart(2, '0');
    dom.timerSeconds.textContent = String(seconds).padStart(2, '0');
  };

  updateDisplay();

  setInterval(() => {
    remainingSeconds =
      remainingSeconds > 0 ? remainingSeconds - 1 : 2 * 3600 + 15 * 60 + 42;
    updateDisplay();
  }, 1000);
}

/* ==========================================================================
   21. Reset All Filters
   ========================================================================== */
function clearAllFilters() {
  state.searchQuery = '';
  state.selectedCategories.clear();
  state.selectedPriceRanges.clear();
  state.selectedColors.clear();
  state.maxPriceCap = 200;
  state.sortBy = 'featured';

  dom.searchInput.value = '';
  dom.searchClearBtn.hidden = true;
  dom.searchDropdown.hidden = true;
  dom.sortSelect.value = 'featured';
  dom.priceRangeSlider.value = '200';
  dom.priceRangeValue.textContent = formatCurrency(200, 0);

  document
    .querySelectorAll('.filter-sidebar input[type="checkbox"]')
    .forEach((checkbox) => {
      checkbox.checked = false;
    });

  renderProductGrid();
}

/* ==========================================================================
   22. Toast Notification
   ========================================================================== */
function showToast(message, action = null) {
  const toast = document.createElement('div');
  toast.className = 'toast-item';

  const msgSpan = document.createElement('span');
  msgSpan.textContent = message;
  toast.appendChild(msgSpan);

  if (action && action.label && typeof action.onClick === 'function') {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'toast-action-btn';
    btn.textContent = action.label;
    btn.addEventListener('click', () => {
      toast.remove();
      action.onClick();
    });
    toast.appendChild(btn);
  }

  dom.toastContainer.appendChild(toast);

  setTimeout(() => {
    if (toast.isConnected) {
      toast.remove();
    }
  }, 3800);
}

/* ==========================================================================
   23. Event Listeners & Delegation
   ========================================================================== */
function bindEvents() {
  // Live Search Input & Dropdown
  dom.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderSearchDropdown();
    renderProductGrid();
  });

  dom.searchClearBtn.addEventListener('click', () => {
    state.searchQuery = '';
    dom.searchInput.value = '';
    renderSearchDropdown();
    renderProductGrid();
    dom.searchInput.focus();
  });

  dom.searchDropdown.addEventListener('click', (e) => {
    const suggestionBtn = e.target.closest('[data-suggestion-id]');
    if (!suggestionBtn) return;
    dom.searchDropdown.hidden = true;
    openQuickView(suggestionBtn.dataset.suggestionId);
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-bar-wrapper')) {
      dom.searchDropdown.hidden = true;
    }
  });

  // Flash Sale Copy Code Pill
  dom.copyPromoBtn.addEventListener('click', () => {
    const code = 'NEWME20';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    state.activePromoCode = code;
    saveStorage(STORAGE_KEYS.PROMO, code);
    renderCart();
    showToast('Promo code NEWME20 copied & applied (-20% off in bag)!');
  });

  // Sidebar Checkboxes (Category, Price, Color)
  dom.filterSidebar.addEventListener('change', (e) => {
    const target = e.target;
    if (target.name === 'category') {
      if (target.checked) state.selectedCategories.add(target.value);
      else state.selectedCategories.delete(target.value);
      renderProductGrid();
    } else if (target.name === 'price') {
      if (target.checked) state.selectedPriceRanges.add(target.value);
      else state.selectedPriceRanges.delete(target.value);
      renderProductGrid();
    } else if (target.name === 'color') {
      if (target.checked) state.selectedColors.add(target.value);
      else state.selectedColors.delete(target.value);
      renderProductGrid();
    }
  });

  // Price Range Cap Slider
  dom.priceRangeSlider.addEventListener('input', (e) => {
    state.maxPriceCap = Number(e.target.value);
    dom.priceRangeValue.textContent = formatCurrency(state.maxPriceCap, 0);
    renderProductGrid();
  });

  // Category Cards (Men / Women / Accessories)
  dom.categoryCards.forEach((card) => {
    card.addEventListener('click', () => {
      const cat = card.dataset.categoryTrigger;
      const checkbox = document.querySelector(
        `input[name="category"][value="${cat}"]`
      );
      if (state.selectedCategories.has(cat)) {
        state.selectedCategories.delete(cat);
        if (checkbox) checkbox.checked = false;
      } else {
        state.selectedCategories.clear();
        document
          .querySelectorAll('input[name="category"]')
          .forEach((cb) => (cb.checked = cb.value === cat));
        state.selectedCategories.add(cat);
      }
      renderProductGrid();
    });
  });

  dom.resetCategoryCardBtn.addEventListener('click', () => {
    state.selectedCategories.clear();
    document
      .querySelectorAll('input[name="category"]')
      .forEach((cb) => (cb.checked = false));
    renderProductGrid();
  });

  // Clear Filters & Sort
  dom.clearFiltersBtn.addEventListener('click', clearAllFilters);
  dom.emptyResetBtn.addEventListener('click', clearAllFilters);
  dom.sortSelect.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderProductGrid();
  });

  // Active Filter Chips Removal
  dom.activeFiltersBar.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-remove-type]');
    if (!chip) return;

    const { removeType, removeValue } = chip.dataset;
    if (removeType === 'search') {
      state.searchQuery = '';
      dom.searchInput.value = '';
      renderSearchDropdown();
    } else if (removeType === 'category') {
      state.selectedCategories.delete(removeValue);
      const cb = document.querySelector(
        `input[name="category"][value="${removeValue}"]`
      );
      if (cb) cb.checked = false;
    } else if (removeType === 'price') {
      state.selectedPriceRanges.delete(removeValue);
      const cb = document.querySelector(
        `input[name="price"][value="${removeValue}"]`
      );
      if (cb) cb.checked = false;
    } else if (removeType === 'cap') {
      state.maxPriceCap = 200;
      dom.priceRangeSlider.value = '200';
      dom.priceRangeValue.textContent = formatCurrency(200, 0);
    } else if (removeType === 'color') {
      state.selectedColors.delete(removeValue);
      const cb = document.querySelector(
        `input[name="color"][value="${removeValue}"]`
      );
      if (cb) cb.checked = false;
    }
    renderProductGrid();
  });

  // Product Grid Interactions (Delegated)
  dom.productGrid.addEventListener('click', (e) => {
    const colorBtn = e.target.closest('[data-card-color]');
    if (colorBtn) {
      const id = colorBtn.dataset.cardColor;
      state.cardSelections[id].color = colorBtn.dataset.color;
      renderProductGrid();
      return;
    }

    const sizeBtn = e.target.closest('[data-card-size]');
    if (sizeBtn) {
      const id = sizeBtn.dataset.cardSize;
      state.cardSelections[id].size = sizeBtn.dataset.size;
      renderProductGrid();
      return;
    }

    const wishBtn = e.target.closest('[data-wishlist-toggle]');
    if (wishBtn) {
      toggleWishlist(wishBtn.dataset.wishlistToggle);
      return;
    }

    const addBtn = e.target.closest('[data-add-to-bag]');
    if (addBtn) {
      const id = addBtn.dataset.addToBag;
      const selection = state.cardSelections[id];
      addToCart(id, selection.size, selection.color, 1);
      return;
    }

    const qvTrigger = e.target.closest('[data-open-quickview]');
    if (qvTrigger) {
      openQuickView(qvTrigger.dataset.openQuickview);
    }
  });

  // Quick-View Modal Interactions
  dom.qvCloseBtn.addEventListener('click', () => closeAllOverlays());

  dom.qvColorOptions.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-qv-color]');
    if (!btn) return;
    state.quickView.selectedColor = btn.dataset.qvColor;
    const product = PRODUCTS.find((p) => p.id === state.quickView.productId);
    if (product) renderQuickViewOptions(product);
  });

  dom.qvSizeOptions.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-qv-size]');
    if (!btn) return;
    state.quickView.selectedSize = btn.dataset.qvSize;
    const product = PRODUCTS.find((p) => p.id === state.quickView.productId);
    if (product) renderQuickViewOptions(product);
  });

  dom.toggleSizeChartBtn.addEventListener('click', () => {
    const isHidden = dom.qvSizeChart.hidden;
    dom.qvSizeChart.hidden = !isHidden;
    dom.toggleSizeChartBtn.setAttribute('aria-expanded', String(isHidden));
  });

  dom.qvQtyMinus.addEventListener('click', () => {
    if (state.quickView.quantity > 1) {
      state.quickView.quantity -= 1;
      dom.qvQtyValue.textContent = String(state.quickView.quantity);
    }
  });

  dom.qvQtyPlus.addEventListener('click', () => {
    if (state.quickView.quantity < 10) {
      state.quickView.quantity += 1;
      dom.qvQtyValue.textContent = String(state.quickView.quantity);
    }
  });

  dom.qvAddToCartBtn.addEventListener('click', () => {
    const { productId, selectedSize, selectedColor, quantity } = state.quickView;
    if (!productId) return;
    addToCart(productId, selectedSize, selectedColor, quantity);
    closeAllOverlays(false);
    openOverlay(dom.cartDrawer);
  });

  dom.qvWishlistBtn.addEventListener('click', () => {
    if (state.quickView.productId) {
      toggleWishlist(state.quickView.productId);
    }
  });

  // Shopping Bag Drawer Interactions
  dom.cartNavBtn.addEventListener('click', () => openOverlay(dom.cartDrawer));
  dom.cartCloseBtn.addEventListener('click', () => closeAllOverlays());

  dom.cartItemsContainer.addEventListener('click', (e) => {
    const qtyBtn = e.target.closest('[data-cart-qty]');
    if (qtyBtn) {
      updateCartQuantity(qtyBtn.dataset.cartQty, Number(qtyBtn.dataset.delta));
      return;
    }

    const removeBtn = e.target.closest('[data-remove-cart]');
    if (removeBtn) {
      removeCartItem(removeBtn.dataset.removeCart);
      return;
    }

    if (e.target.id === 'empty-bag-shop-btn') {
      closeAllOverlays();
      document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth' });
    }
  });

  dom.promoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const entered = dom.promoCodeInput.value.trim().toUpperCase();
    if (!entered) {
      dom.promoFeedback.textContent = 'Enter a promo code (e.g. NEWME20 or FASHIONISTA20).';
      dom.promoFeedback.className = 'promo-feedback error';
      return;
    }

    const subtotal = state.cart.reduce((sum, entry) => {
      const p = PRODUCTS.find((item) => item.id === entry.productId);
      return sum + (p ? p.price * entry.quantity : 0);
    }, 0);

    const outcome = calculatePromoOutcome(entered, subtotal);
    if (PROMO_CODES[entered] || state.coupons.find((c) => c.code === entered && c.status !== 'used')) {
      if (!outcome.valid) {
        dom.promoFeedback.textContent = outcome.reason;
        dom.promoFeedback.className = 'promo-feedback error';
        return;
      }
      state.activePromoCode = entered;
      saveStorage(STORAGE_KEYS.PROMO, entered);
      dom.promoFeedback.textContent = `Applied ${entered} — ${outcome.label} unlocked!`;
      dom.promoFeedback.className = 'promo-feedback success';
      renderCart();
    } else {
      dom.promoFeedback.textContent = 'Invalid code. Try NEWME20 or FASHIONISTA20 for 20% off.';
      dom.promoFeedback.className = 'promo-feedback error';
    }
  });

  // Checkout button → open checkout instead of clearing cart
  dom.checkoutBtn.addEventListener('click', () => {
    if (state.cart.length === 0) return;
    openCheckout();
  });

  // Wishlist Drawer Interactions
  dom.wishlistNavBtn.addEventListener('click', () => openOverlay(dom.wishlistDrawer));
  dom.wishlistCloseBtn.addEventListener('click', () => closeAllOverlays());

  dom.wishlistItemsContainer.addEventListener('click', (e) => {
    const moveBtn = e.target.closest('[data-wishlist-move-bag]');
    if (moveBtn) {
      const id = moveBtn.dataset.wishlistMoveBag;
      const sel = state.cardSelections[id];
      addToCart(id, sel.size, sel.color, 1);
      return;
    }

    const toggleBtn = e.target.closest('[data-wishlist-toggle]');
    if (toggleBtn) {
      toggleWishlist(toggleBtn.dataset.wishlistToggle);
      return;
    }

    const qvBtn = e.target.closest('[data-open-quickview]');
    if (qvBtn) {
      openQuickView(qvBtn.dataset.openQuickview);
    }
  });

  // Login / Profile Modal Interactions
  dom.loginNavBtn.addEventListener('click', () => {
    if (state.user) {
      openDashboard();
    } else {
      state.pendingDashboardTab = null;
      syncAuthUI();
      openOverlay(dom.loginModal);
    }
  });

  dom.profileNavBtn.addEventListener('click', () => {
    if (state.user) {
      openDashboard();
    } else {
      state.pendingDashboardTab = null;
      syncAuthUI();
      openOverlay(dom.loginModal);
    }
  });

  dom.loginCloseBtn.addEventListener('click', () => closeAllOverlays());

  dom.loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = dom.loginName.value.trim();
    const email = dom.loginEmail.value.trim();
    const password = dom.loginPassword.value;

    if (name.length < 2) {
      dom.loginFeedback.textContent = 'Please enter your full name.';
      return;
    }
    if (!isValidEmail(email)) {
      dom.loginFeedback.textContent = 'Please enter a valid email address.';
      return;
    }
    if (password.length < 6) {
      dom.loginFeedback.textContent = 'Password must be at least 6 characters.';
      return;
    }

    dom.loginFeedback.textContent = '';
    dom.loginForm.reset();
    completeLogin({ name, email, authMethod: 'email' });
  });

  // Mobile Filter Drawer Controls
  dom.mobileFilterBtn.addEventListener('click', openMobileFilterDrawer);
  dom.closeFiltersBtn.addEventListener('click', () => closeAllOverlays());

  // Backdrop & Escape Key Close
  dom.overlayBackdrop.addEventListener('click', () => closeAllOverlays());
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllOverlays();
    }
  });

  // Newsletter Validation & Instant Confirmation
  dom.newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = dom.newsletterEmail.value.trim();

    if (!isValidEmail(email)) {
      dom.newsletterFeedback.textContent =
        'Please enter a valid email address (e.g. style@domain.com).';
      dom.newsletterFeedback.className = 'newsletter-feedback error';
      dom.newsletterEmail.focus();
      return;
    }

    dom.newsletterFeedback.textContent = `Welcome to the list, ${email}! Check your inbox for an instant 15% welcome perk.`;
    dom.newsletterFeedback.className = 'newsletter-feedback success';
    dom.newsletterForm.reset();
    showToast('Subscribed to FASHIONISTA SS26 drops!');
  });

  // Footer Trigger Buttons
  document.querySelectorAll('[data-open-login]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.user) {
        openDashboard();
      } else {
        state.pendingDashboardTab = null;
        syncAuthUI();
        openOverlay(dom.loginModal);
      }
    });
  });

  document.querySelectorAll('[data-open-cart]').forEach((btn) => {
    btn.addEventListener('click', () => openOverlay(dom.cartDrawer));
  });

  document.querySelectorAll('[data-open-wishlist]').forEach((btn) => {
    btn.addEventListener('click', () => openOverlay(dom.wishlistDrawer));
  });

  document.querySelectorAll('[data-toast-info]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (el.tagName === 'A') e.preventDefault();
      showToast(el.dataset.toastInfo);
    });
  });

  // Footer [data-open-dashboard-tab] buttons
  document.querySelectorAll('[data-open-dashboard-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tabName = btn.dataset.openDashboardTab;
      if (state.user) {
        openDashboard(tabName);
      } else {
        state.pendingDashboardTab = tabName;
        syncAuthUI();
        openOverlay(dom.loginModal);
        showToast('Sign in to access your Member Dashboard.');
      }
    });
  });

  // ==================== NEW EVENT BINDINGS ====================

  // 1. Currency Select
  dom.currencySelect.addEventListener('change', (e) => {
    state.currency = e.target.value;
    saveStorage(STORAGE_KEYS.CURRENCY, state.currency);
    updateCurrencyLabels();
    renderProductGrid();
    renderSearchDropdown();
    renderCart();
    renderWishlist();

    if (!dom.quickViewModal.hidden && state.quickView.productId) {
      const product = PRODUCTS.find((p) => p.id === state.quickView.productId);
      if (product) {
        dom.qvPrice.textContent = formatCurrency(product.price);
        dom.qvOriginalPrice.textContent = formatCurrency(product.originalPrice);
      }
    }
    if (!dom.dashboardModal.hidden) {
      switchDashTab(state.dashboardTab);
    }
    if (!dom.checkoutModal.hidden && !dom.checkoutFormView.hidden) {
      renderCheckoutSummary();
    }
    const c = CURRENCIES[state.currency];
    if (c) {
      showToast(`Currency updated to ${state.currency} (${c.symbol.trim()})`);
    }
  });

  // 2. Google Login Button
  dom.googleLoginBtn.addEventListener('click', () => {
    openGoogleAuth();
  });

  // 3. Google Auth Modal Events
  dom.googleAuthCloseBtn.addEventListener('click', () => closeAllOverlays());

  dom.googleAccountsList.addEventListener('click', (e) => {
    const row = e.target.closest('[data-google-name]');
    if (!row) return;
    signInWithGoogle(row.dataset.googleName, row.dataset.googleEmail, false);
  });

  dom.googleUseAnotherBtn.addEventListener('click', () => {
    dom.googleChooserView.hidden = true;
    dom.googleCustomView.hidden = false;
    dom.googleLoadingView.hidden = true;
    dom.googleCustomFeedback.textContent = '';
    dom.googleCustomName.value = '';
    dom.googleCustomEmail.value = '';
    dom.googleCustomName.focus();
  });

  dom.googleBackToLoginBtn.addEventListener('click', () => {
    closeAllOverlays(false);
    openOverlay(dom.loginModal);
  });

  dom.googleCustomForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = dom.googleCustomName.value.trim();
    const email = dom.googleCustomEmail.value.trim();
    if (name.length < 2) {
      dom.googleCustomFeedback.textContent = 'Please enter your display name.';
      return;
    }
    if (!isValidEmail(email)) {
      dom.googleCustomFeedback.textContent = 'Please enter a valid Google email address.';
      return;
    }
    dom.googleCustomFeedback.textContent = '';
    signInWithGoogle(name, email, true);
  });

  dom.googleCustomBackBtn.addEventListener('click', () => {
    dom.googleCustomView.hidden = true;
    dom.googleChooserView.hidden = false;
  });

  // 4. Dashboard Events
  dom.dashboardCloseBtn.addEventListener('click', () => closeAllOverlays());

  document.querySelector('.dashboard-nav')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-dash-tab]');
    if (!btn) return;
    switchDashTab(btn.dataset.dashTab);
  });

  dom.dashEditProfileShortcut.addEventListener('click', () => switchDashTab('profile'));

  dom.dashContinueShoppingBtn.addEventListener('click', () => {
    closeAllOverlays();
    document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth' });
  });

  dom.dashLogoutBtn.addEventListener('click', () => {
    state.user = null;
    state.pendingDashboardTab = null;
    saveStorage(STORAGE_KEYS.USER, null);
    syncAuthUI();
    closeAllOverlays();
    showToast('You have signed out cleanly.');
  });

  // Dashboard main area: delegated clicks
  document.querySelector('.dashboard-main')?.addEventListener('click', (e) => {
    const jumpBtn = e.target.closest('[data-dash-jump]');
    if (jumpBtn) {
      switchDashTab(jumpBtn.dataset.dashTab || jumpBtn.dataset.dashJump);
      return;
    }

    if (e.target.closest('[data-open-cart-dash]')) {
      openOverlay(dom.cartDrawer);
      return;
    }

    if (e.target.id === 'dash-empty-explore-btn') {
      closeAllOverlays();
      document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const qvBtn = e.target.closest('[data-open-quickview]');
    if (qvBtn) {
      openQuickView(qvBtn.dataset.openQuickview);
      return;
    }

    const wlAdd = e.target.closest('[data-dash-wl-add]');
    if (wlAdd) {
      const id = wlAdd.dataset.dashWlAdd;
      const sel = state.cardSelections[id];
      addToCart(id, sel.size, sel.color, 1);
      if (state.dashboardTab === 'overview') renderDashOverview();
      return;
    }

    const wlRemove = e.target.closest('[data-dash-wl-remove]');
    if (wlRemove) {
      toggleWishlist(wlRemove.dataset.dashWlRemove);
      renderDashWishlist();
      updateDashNavBadges();
      return;
    }

    const orderFilter = e.target.closest('[data-order-filter]');
    if (orderFilter) {
      state.orderFilter = orderFilter.dataset.orderFilter;
      renderDashOrders();
      return;
    }

    const trackBtn = e.target.closest('[data-order-track]');
    if (trackBtn) {
      const oid = trackBtn.dataset.orderTrack;
      if (state.expandedOrderId === oid && state.expandedOrderMode === 'track') {
        state.expandedOrderId = null;
        state.expandedOrderMode = null;
      } else {
        state.expandedOrderId = oid;
        state.expandedOrderMode = 'track';
      }
      renderDashOrders();
      return;
    }

    const receiptBtn = e.target.closest('[data-order-receipt]');
    if (receiptBtn) {
      const oid = receiptBtn.dataset.orderReceipt;
      if (state.expandedOrderId === oid && state.expandedOrderMode === 'receipt') {
        state.expandedOrderId = null;
        state.expandedOrderMode = null;
      } else {
        state.expandedOrderId = oid;
        state.expandedOrderMode = 'receipt';
      }
      renderDashOrders();
      return;
    }

    const reorderBtn = e.target.closest('[data-order-reorder]');
    if (reorderBtn) {
      const order = state.orders.find((o) => o.id === reorderBtn.dataset.orderReorder);
      if (order) {
        order.items.forEach((item) => addToCart(item.productId, item.size, item.color, item.quantity));
        showToast(`Added ${order.items.length} item(s) from ${order.id} to bag!`, {
          label: 'View Bag',
          onClick: () => openOverlay(dom.cartDrawer),
        });
      }
      return;
    }

    const cancelBtn = e.target.closest('[data-order-cancel]');
    if (cancelBtn) {
      const order = state.orders.find((o) => o.id === cancelBtn.dataset.orderCancel);
      if (order && order.status === 'Processing') {
        order.status = 'Cancelled';
        saveStorage(STORAGE_KEYS.ORDERS, state.orders);
        syncDashboardSidebarUser();
        renderDashOrders();
        showToast(`Order ${order.id} cancelled.`);
      }
      return;
    }

    const returnBtn = e.target.closest('[data-order-return]');
    if (returnBtn) {
      const order = state.orders.find((o) => o.id === returnBtn.dataset.orderReturn);
      if (order && order.status === 'Delivered') {
        order.status = 'Return Requested';
        saveStorage(STORAGE_KEYS.ORDERS, state.orders);
        renderDashOrders();
        showToast(`Return label requested for ${order.id}. Check Help & Support for updates.`);
      }
      return;
    }

    const defaultAddrBtn = e.target.closest('[data-default-address]');
    if (defaultAddrBtn) {
      const targetId = defaultAddrBtn.dataset.defaultAddress;
      state.addresses.forEach((a) => { a.isDefault = a.id === targetId; });
      saveStorage(STORAGE_KEYS.ADDRESSES, state.addresses);
      renderDashAddresses();
      showToast('Default shipping address updated.');
      return;
    }

    const editAddr = e.target.closest('[data-edit-address]');
    if (editAddr) {
      const addr = state.addresses.find((a) => a.id === editAddr.dataset.editAddress);
      if (addr) showAddressForm(addr);
      return;
    }

    const delAddr = e.target.closest('[data-delete-address]');
    if (delAddr) {
      const removedId = delAddr.dataset.deleteAddress;
      state.addresses = state.addresses.filter((a) => a.id !== removedId);
      if (state.addresses.length > 0 && !state.addresses.some((a) => a.isDefault)) {
        state.addresses[0].isDefault = true;
      }
      saveStorage(STORAGE_KEYS.ADDRESSES, state.addresses);
      renderDashAddresses();
      updateDashNavBadges();
      showToast('Address removed.');
      return;
    }

    const couponApply = e.target.closest('[data-coupon-apply]');
    if (couponApply) {
      const code = couponApply.dataset.couponApply;
      if (PROMO_CODES[code] || state.coupons.find((c) => c.code === code)) {
        state.activePromoCode = code;
        saveStorage(STORAGE_KEYS.PROMO, code);
        renderCart();
        renderDashCoupons();
        showToast(`Coupon ${code} applied to your bag!`, {
          label: 'View Bag',
          onClick: () => openOverlay(dom.cartDrawer),
        });
      }
      return;
    }

    const couponCopy = e.target.closest('[data-coupon-copy]');
    if (couponCopy) {
      const code = couponCopy.dataset.couponCopy;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).catch(() => {});
      }
      showToast(`Code "${code}" copied to clipboard!`);
      return;
    }

    const couponRemove = e.target.closest('[data-coupon-remove]');
    if (couponRemove) {
      state.activePromoCode = null;
      saveStorage(STORAGE_KEYS.PROMO, null);
      renderCart();
      renderDashCoupons();
      showToast('Coupon removed from bag.');
      return;
    }

    const couponFilter = e.target.closest('[data-coupon-filter]');
    if (couponFilter) {
      state.couponFilter = couponFilter.dataset.couponFilter;
      renderDashCoupons();
      return;
    }

    const faqToggle = e.target.closest('.faq-toggle-btn');
    if (faqToggle) {
      const item = faqToggle.closest('.faq-item');
      if (item) {
        const answer = item.querySelector('.faq-answer');
        const chevron = faqToggle.querySelector('.faq-chevron');
        if (answer) {
          const willOpen = answer.hidden;
          answer.hidden = !willOpen;
          faqToggle.setAttribute('aria-expanded', String(willOpen));
          if (chevron) chevron.textContent = willOpen ? '▾' : '▸';
        }
      }
      return;
    }

    const conciergePrompt = e.target.closest('[data-concierge-prompt]');
    if (conciergePrompt) {
      addConciergeMessage(conciergePrompt.dataset.conciergePrompt);
      return;
    }

    const resolveTicketBtn = e.target.closest('[data-resolve-ticket]');
    if (resolveTicketBtn) {
      const ticket = state.tickets.find((t) => t.id === resolveTicketBtn.dataset.resolveTicket);
      if (ticket) {
        ticket.status = 'Resolved';
        saveStorage(STORAGE_KEYS.TICKETS, state.tickets);
        renderTicketsList();
        showToast(`Ticket TK-${ticket.id} marked as resolved.`);
      }
      return;
    }

    const resolveIssueBtn = e.target.closest('[data-resolve-issue]');
    if (resolveIssueBtn) {
      const issue = state.issues.find((i) => i.id === resolveIssueBtn.dataset.resolveIssue);
      if (issue) {
        issue.status = 'Resolved';
        saveStorage(STORAGE_KEYS.ISSUES, state.issues);
        renderReportedIssues();
        showToast(`Issue #${issue.id} marked as resolved.`);
      }
      return;
    }

    const deleteIssueBtn = e.target.closest('[data-delete-issue]');
    if (deleteIssueBtn) {
      state.issues = state.issues.filter((i) => i.id !== deleteIssueBtn.dataset.deleteIssue);
      saveStorage(STORAGE_KEYS.ISSUES, state.issues);
      renderReportedIssues();
      showToast('Issue report deleted.');
      return;
    }

    const simInviteBtn = e.target.closest('[data-simulate-invite-join]');
    if (simInviteBtn) {
      const idx = Number(simInviteBtn.dataset.simulateInviteJoin);
      const inv = state.invites[idx];
      if (inv && inv.status !== 'Joined') {
        inv.status = 'Joined';
        saveStorage(STORAGE_KEYS.INVITES, state.invites);
        if (!state.coupons.find((c) => c.code === 'FRIEND20')) {
          state.coupons.push({ code: 'FRIEND20', discount: 20, type: 'flat', minOrder: 0, status: 'available', desc: '$20 flat off — referral reward' });
        } else {
          const existingCoupon = state.coupons.find((c) => c.code === 'FRIEND20');
          if (existingCoupon && existingCoupon.status === 'used') existingCoupon.status = 'available';
        }
        saveStorage(STORAGE_KEYS.COUPONS, state.coupons);
        syncDashboardSidebarUser();
        updateDashNavBadges();
        renderDashInvite();
        showToast(`${inv.name} joined! You unlocked ${formatCurrency(20, 0)} off (FRIEND20) & +250 PTS!`);
      }
      return;
    }

    const copyRef = e.target.closest('[data-copy-ref]');
    if (copyRef) {
      const code = copyRef.dataset.copyRef;
      const link = `https://fashionista.studio/ref/${code}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link).catch(() => {});
      }
      showToast(`Referral link copied (${code})!`);
      return;
    }

    const shareRef = e.target.closest('[data-share-ref-email]');
    if (shareRef) {
      const code = shareRef.dataset.shareRefEmail;
      showToast(`Invite message prepared with code ${code}!`);
      return;
    }
  });

  // Dashboard Profile Form
  dom.dashProfileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = dom.profileNameInput.value.trim();
    const newEmail = dom.profileEmailInput.value.trim();

    if (name.length < 2) {
      dom.profileFormFeedback.textContent = 'Name must be at least 2 characters.';
      dom.profileFormFeedback.style.color = 'var(--accent-coral)';
      return;
    }
    if (!isValidEmail(newEmail)) {
      dom.profileFormFeedback.textContent = 'Please enter a valid email.';
      dom.profileFormFeedback.style.color = 'var(--accent-coral)';
      return;
    }

    const oldKey = state.user.email.trim().toLowerCase();
    const newKey = newEmail.toLowerCase();
    if (oldKey !== newKey && state.accounts[oldKey]) {
      delete state.accounts[oldKey];
    }

    state.user.name = name;
    state.user.email = newEmail;
    state.user.phone = dom.profilePhoneInput.value.trim();
    state.user.dob = dom.profileDobInput.value;
    state.user.size = dom.profileSizeSelect.value;
    state.user.department = dom.profileDeptSelect.value;
    state.user.bio = dom.profileBioInput.value.trim();
    state.user.prefDrops = dom.profilePrefDrops.checked;
    state.user.prefSms = dom.profilePrefSms.checked;

    saveCurrentAccountRecord();
    syncAuthUI();
    syncDashboardSidebarUser();

    dom.profileFormFeedback.textContent = 'Profile changes saved!';
    dom.profileFormFeedback.style.color = '#137c47';
    showToast('Profile details updated!');
  });

  dom.profileResetBtn.addEventListener('click', () => {
    renderDashProfile();
    showToast('Unsaved changes discarded.');
  });

  dom.profileAvatarPresets.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-avatar-preset]');
    if (!btn) return;
    state.user.avatar = btn.dataset.avatarPreset;
    saveCurrentAccountRecord();
    renderDashProfile();
    syncAuthUI();
    syncDashboardSidebarUser();
  });

  dom.dashWishlistAddAllBtn.addEventListener('click', () => {
    if (state.wishlist.length === 0) return;
    state.wishlist.forEach((id) => {
      const sel = state.cardSelections[id];
      if (sel) addToCart(id, sel.size, sel.color, 1);
    });
    showToast('All wishlist items moved to bag!', {
      label: 'View Bag',
      onClick: () => openOverlay(dom.cartDrawer),
    });
  });

  // Address Form Submit
  dom.addressFormCard.addEventListener('submit', (e) => {
    e.preventDefault();
    const recipient = dom.addrRecipient.value.trim();
    const street = dom.addrStreet.value.trim();
    const city = dom.addrCity.value.trim();
    const addrState = dom.addrState.value.trim();
    const zip = dom.addrZip.value.trim();

    if (!recipient || !street || !city || !addrState || !zip) {
      dom.addressFormFeedback.textContent = 'Please fill in all required fields.';
      return;
    }

    const isDefault = dom.addrIsDefault.checked || state.addresses.length === 0;
    if (isDefault) {
      state.addresses.forEach((a) => { a.isDefault = false; });
    }

    const editId = dom.addressEditId.value;
    if (editId) {
      const existing = state.addresses.find((a) => a.id === editId);
      if (existing) {
        existing.label = dom.addrLabel.value;
        existing.recipient = recipient;
        existing.phone = dom.addrPhone.value.trim();
        existing.street = street;
        existing.city = city;
        existing.state = addrState;
        existing.zip = zip;
        existing.country = dom.addrCountry.value.trim() || 'United States';
        existing.isDefault = isDefault;
      }
    } else {
      state.addresses.push({
        id: generateId(),
        label: dom.addrLabel.value,
        recipient,
        phone: dom.addrPhone.value.trim(),
        street,
        city,
        state: addrState,
        zip,
        country: dom.addrCountry.value.trim() || 'United States',
        isDefault,
      });
    }

    saveStorage(STORAGE_KEYS.ADDRESSES, state.addresses);
    dom.addressFormCard.hidden = true;
    renderDashAddresses();
    updateDashNavBadges();
    showToast(editId ? 'Address updated!' : 'Address saved!');
  });

  dom.cancelAddressBtn.addEventListener('click', () => {
    dom.addressFormCard.hidden = true;
  });

  dom.addAddressBtn.addEventListener('click', () => {
    showAddressForm();
  });

  // Coupon Redeem Form
  dom.dashRedeemCouponForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = dom.dashRedeemInput.value.trim().toUpperCase();
    if (!code) {
      dom.dashRedeemFeedback.textContent = 'Enter a code to redeem.';
      dom.dashRedeemFeedback.style.color = '#d92d3a';
      return;
    }

    const alreadyHas = state.coupons.find((c) => c.code === code);
    if (alreadyHas) {
      dom.dashRedeemFeedback.textContent = 'You already have this coupon in your wallet!';
      dom.dashRedeemFeedback.style.color = '#d92d3a';
      return;
    }

    if (PROMO_CODES[code]) {
      const info = PROMO_CODES[code];
      state.coupons.push({ code, discount: info.discount, type: info.type, minOrder: info.minOrder, status: 'available', desc: info.desc });
      saveStorage(STORAGE_KEYS.COUPONS, state.coupons);
      dom.dashRedeemFeedback.textContent = `Coupon ${code} claimed and added to your wallet!`;
      dom.dashRedeemFeedback.style.color = '#137c47';
      dom.dashRedeemInput.value = '';
      renderDashCoupons();
      updateDashNavBadges();
      showToast(`Coupon ${code} added to your wallet!`);
    } else {
      dom.dashRedeemFeedback.textContent = 'Unknown code. Try LOYAL30, VIP40, BIRTHDAY25, or FREESHIP.';
      dom.dashRedeemFeedback.style.color = '#d92d3a';
    }
  });

  // Order Search
  dom.ordersSearchInput.addEventListener('input', (e) => {
    state.orderSearch = e.target.value;
    renderDashOrders();
  });

  // Invite Friend Form
  dom.inviteFriendForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = dom.inviteFriendName.value.trim();
    const email = dom.inviteFriendEmail.value.trim();

    if (name.length < 2) {
      dom.inviteFeedback.textContent = "Please enter your friend's name.";
      dom.inviteFeedback.style.color = 'var(--accent-coral)';
      return;
    }
    if (!isValidEmail(email)) {
      dom.inviteFeedback.textContent = 'Please enter a valid email.';
      dom.inviteFeedback.style.color = 'var(--accent-coral)';
      return;
    }
    if (state.invites.some((i) => i.email.toLowerCase() === email.toLowerCase())) {
      dom.inviteFeedback.textContent = 'You already invited this email address.';
      dom.inviteFeedback.style.color = 'var(--accent-coral)';
      return;
    }

    state.invites.push({
      name,
      email,
      note: dom.inviteFriendNote.value.trim(),
      date: new Date().toISOString().split('T')[0],
      status: 'Pending',
    });
    saveStorage(STORAGE_KEYS.INVITES, state.invites);

    if (!state.coupons.find((c) => c.code === 'FRIEND20')) {
      state.coupons.push({ code: 'FRIEND20', discount: 20, type: 'flat', minOrder: 0, status: 'available', desc: '$20 flat off — referral reward' });
      saveStorage(STORAGE_KEYS.COUPONS, state.coupons);
      updateDashNavBadges();
    }

    dom.inviteFeedback.textContent = `Invite sent to ${name}!`;
    dom.inviteFeedback.style.color = '#137c47';
    dom.inviteFriendForm.reset();
    renderDashInvite();
    showToast(`Invite sent to ${name}!`);
  });

  // FAQ Search
  dom.supportFaqSearch.addEventListener('input', (e) => {
    renderFaqList(e.target.value);
  });

  // Concierge Chat Form
  dom.conciergeChatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = dom.conciergeChatInput.value.trim();
    if (!text) return;
    dom.conciergeChatInput.value = '';
    addConciergeMessage(text);
  });

  // Support Ticket Form
  dom.supportTicketForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = dom.ticketMessage.value.trim();
    if (!message) {
      dom.ticketFeedback.textContent = 'Please describe your question or issue.';
      dom.ticketFeedback.style.color = 'var(--accent-coral)';
      return;
    }

    const ticket = {
      id: generateId(),
      topic: dom.ticketTopic.value,
      relatedOrder: dom.ticketOrderSelect.value || '',
      message,
      date: new Date().toISOString(),
      status: 'Open',
    };

    state.tickets.push(ticket);
    saveStorage(STORAGE_KEYS.TICKETS, state.tickets);
    dom.ticketFeedback.textContent = `Ticket TK-${ticket.id} submitted! Concierge will reply within 2 hours.`;
    dom.ticketFeedback.style.color = '#137c47';
    dom.supportTicketForm.reset();
    renderTicketsList();
    showToast('Support ticket submitted!');
  });

  // Report Issue Form
  dom.reportIssueForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const summary = dom.issueSummary.value.trim();
    const steps = dom.issueSteps.value.trim();

    if (!summary) {
      dom.issueFeedback.textContent = 'Please enter an issue summary.';
      dom.issueFeedback.style.color = 'var(--accent-coral)';
      return;
    }
    if (!steps) {
      dom.issueFeedback.textContent = 'Please describe steps to reproduce.';
      dom.issueFeedback.style.color = 'var(--accent-coral)';
      return;
    }

    const issue = {
      id: generateId(),
      category: dom.issueCategory.value,
      severity: dom.issueSeverity.value,
      area: dom.issueArea.value,
      summary,
      steps,
      diagnostics: dom.issueIncludeDiag.checked ? dom.issueDiagPreview.textContent : '',
      date: new Date().toISOString(),
      status: 'Open',
    };

    state.issues.push(issue);
    saveStorage(STORAGE_KEYS.ISSUES, state.issues);
    dom.issueFeedback.textContent = `Issue #${issue.id} submitted! Thank you for helping improve FASHIONISTA.`;
    dom.issueFeedback.style.color = '#137c47';
    dom.reportIssueForm.reset();
    dom.issueIncludeDiag.checked = true;
    renderDashReport();
    showToast('Issue report submitted!');
  });

  dom.issueIncludeDiag.addEventListener('change', () => {
    renderDiagPreview();
  });

  // Checkout Events
  dom.checkoutCloseBtn.addEventListener('click', () => closeAllOverlays());
  dom.checkoutForm.addEventListener('submit', handleCheckoutSubmit);

  if (dom.checkoutCouponSelect) {
    dom.checkoutCouponSelect.addEventListener('change', (e) => {
      state.activePromoCode = e.target.value || null;
      saveStorage(STORAGE_KEYS.PROMO, state.activePromoCode);
      renderCart();
      renderCheckoutSummary();
    });
  }

  if (dom.checkoutSigninShortcut) {
    dom.checkoutSigninShortcut.addEventListener('click', () => {
      openGoogleAuth();
    });
  }

  dom.checkoutViewOrderBtn.addEventListener('click', () => {
    closeAllOverlays(false);
    if (state.user) {
      openDashboard('orders');
    } else {
      state.pendingDashboardTab = 'orders';
      openOverlay(dom.loginModal);
      showToast('Sign in to view your full Order History!');
    }
  });

  dom.checkoutContinueBtn.addEventListener('click', () => {
    closeAllOverlays();
  });

  dom.checkoutSavedAddresses.addEventListener('change', (e) => {
    const radio = e.target.closest('[data-co-addr]');
    if (!radio) return;
    const addr = state.addresses.find((a) => a.id === radio.dataset.coAddr);
    if (addr) {
      dom.coName.value = addr.recipient;
      dom.coPhone.value = addr.phone || '';
      dom.coStreet.value = addr.street;
      dom.coCity.value = addr.city;
      dom.coZip.value = addr.zip;
    }
  });
}

/* ==========================================================================
   24. Initialization
   ========================================================================== */
function init() {
  if (dom.currencySelect) {
    dom.currencySelect.value = state.currency;
  }
  updateCurrencyLabels();
  updateSidebarCounts();
  renderProductGrid();
  renderCart();
  renderWishlist();
  syncAuthUI();
  startFlashSaleCountdown();
  bindEvents();
}

document.addEventListener('DOMContentLoaded', init);
