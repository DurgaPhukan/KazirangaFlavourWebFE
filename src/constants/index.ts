// API Constants
// VITE_API_BASE_URL (set at build time) wins. Without it: local dev talks to the local API, while a production build
// talks to the live API, so a missing build variable can never ship a site that calls localhost.
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.PROD ? 'https://api.kazirangaflavours.trade/api' : 'http://localhost:3001/api');
export const API_TIMEOUT = 30000;

// Routes
export const ROUTES = {
  // Public Routes
  HOME: '/',
  ABOUT: '/about',
  CONTACT: '/contact',
  LOGIN: '/login',
  REGISTER: '/register',
  
  // Client Routes
  PRODUCTS: '/products',
  PRODUCT_DETAIL: '/products/:id',
  CART: '/cart',
  CHECKOUT: '/checkout',
  ORDERS: '/orders',
  ORDER_DETAIL: '/orders/:id',
  WISHLIST: '/wishlist',
  PROFILE: '/profile',
  ACCOUNT_SETTINGS: '/account-settings',
  
  // Vendor Routes
  VENDOR_DASHBOARD: '/vendor/dashboard',
  VENDOR_PRODUCTS: '/vendor/products',
  VENDOR_INVENTORY: '/vendor/inventory',
  VENDOR_ORDERS: '/vendor/orders',
  VENDOR_ANALYTICS: '/vendor/analytics',
  VENDOR_SETTINGS: '/vendor/settings',
  
  // Admin Routes
  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_USERS: '/admin/users',
  ADMIN_PRODUCTS: '/admin/products',
  ADMIN_ORDERS: '/admin/orders',
  ADMIN_VENDORS: '/admin/vendors',
  ADMIN_ANALYTICS: '/admin/analytics',
  ADMIN_SETTINGS: '/admin/settings',
};

// Category Options
export const PRODUCT_CATEGORIES = [
  'Spices & Seasonings',
  'Rice & Grains',
  'Oils & Ghee',
  'Beverages',
  'Snacks',
  'Dairy Products',
  'Preserved Foods',
  'Cooking Essentials',
];

// Order Status Options
export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  RETURNED: 'returned',
};

export const ORDER_STATUS_LABELS: Record<string, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  processing: 'Processing',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
  returned: 'Returned',
};

export const ORDER_STATUS_COLORS: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-blue-100 text-blue-800',
  processing: 'bg-purple-100 text-purple-800',
  shipped: 'bg-indigo-100 text-indigo-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
  returned: 'bg-orange-100 text-orange-800',
};

// Pagination
export const ITEMS_PER_PAGE = 12;
export const ITEMS_PER_PAGE_TABLE = 10;

// Form Validation
export const REGEX = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^[0-9]{10}$/,
  PINCODE: /^[0-9]{6}$/,
  CARD_NUMBER: /^[0-9]{16}$/,
};

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  USER: 'user',
  CART: 'cart',
  FAVORITES: 'favorites',
  THEME: 'theme',
};

// Sorting Options
export const SORT_OPTIONS = [
  { label: 'Newest', value: 'createdAt_desc' },
  { label: 'Oldest', value: 'createdAt_asc' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Rating: High to Low', value: 'rating_desc' },
  { label: 'Most Popular', value: 'reviews_desc' },
];

// Payment Methods
export const PAYMENT_METHODS = [
  { id: 'credit_card', label: 'Credit Card' },
  { id: 'debit_card', label: 'Debit Card' },
  { id: 'upi', label: 'UPI' },
  { id: 'net_banking', label: 'Net Banking' },
  { id: 'wallet', label: 'Digital Wallet' },
  { id: 'cod', label: 'Cash on Delivery' },
];
