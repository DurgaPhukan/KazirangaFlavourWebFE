// Auth Endpoints
export const AUTH_ENDPOINTS = {
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  LOGOUT: '/auth/logout',
  REFRESH_TOKEN: '/auth/refresh-token',
  VERIFY_EMAIL: '/auth/verify-email',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
};

// Product Endpoints
export const PRODUCT_ENDPOINTS = {
  GET_ALL: '/products',
  GET_BY_ID: (id: string) => `/products/${id}`,
  CREATE: '/products',
  UPDATE: (id: string) => `/products/${id}`,
  DELETE: (id: string) => `/products/${id}`,
  GET_BY_CATEGORY: (category: string) => `/products/category/${category}`,
  GET_TRENDING: '/products/trending',
  GET_SEARCH: '/products/search',
  GET_REVIEWS: (id: string) => `/products/${id}/reviews`,
  CREATE_REVIEW: (id: string) => `/products/${id}/reviews`,
};

// Cart Endpoints
export const CART_ENDPOINTS = {
  GET: '/cart',
  ADD_ITEM: '/cart/items',
  UPDATE_ITEM: (itemId: string) => `/cart/items/${itemId}`,
  REMOVE_ITEM: (itemId: string) => `/cart/items/${itemId}`,
  CLEAR: '/cart/clear',
  GET_TOTAL: '/cart/total',
};

// Order Endpoints
export const ORDER_ENDPOINTS = {
  GET_ALL: '/orders',
  GET_BY_ID: (id: string) => `/orders/${id}`,
  CREATE: '/orders',
  UPDATE_STATUS: (id: string) => `/orders/${id}/status`,
  CANCEL: (id: string) => `/orders/${id}/cancel`,
  GET_INVOICE: (id: string) => `/orders/${id}/invoice`,
};

// User Endpoints
export const USER_ENDPOINTS = {
  GET_PROFILE: '/user/profile',
  UPDATE_PROFILE: '/user/profile',
  GET_ADDRESSES: '/user/addresses',
  GET_ADDRESS: (id: string) => `/user/addresses/${id}`,
  ADD_ADDRESS: '/user/addresses',
  UPDATE_ADDRESS: (id: string) => `/user/addresses/${id}`,
  DELETE_ADDRESS: (id: string) => `/user/addresses/${id}`,
  GET_WISHLIST: '/user/wishlist',
  ADD_TO_WISHLIST: '/user/wishlist',
  REMOVE_FROM_WISHLIST: (productId: string) => `/user/wishlist/${productId}`,
  CHANGE_PASSWORD: '/user/change-password',
};

// Vendor Endpoints
export const VENDOR_ENDPOINTS = {
  GET_DASHBOARD: '/vendor/dashboard',
  GET_PRODUCTS: '/vendor/products',
  CREATE_PRODUCT: '/vendor/products',
  UPDATE_PRODUCT: (id: string) => `/vendor/products/${id}`,
  DELETE_PRODUCT: (id: string) => `/vendor/products/${id}`,
  GET_ORDERS: '/vendor/orders',
  GET_ANALYTICS: '/vendor/analytics',
  GET_EARNINGS: '/vendor/earnings',
  UPDATE_PROFILE: '/vendor/profile',
  UPDATE_INVENTORY: (productId: string) => `/vendor/inventory/${productId}`,
};

// Admin Endpoints
export const ADMIN_ENDPOINTS = {
  GET_DASHBOARD: '/admin/dashboard',
  GET_USERS: '/admin/users',
  GET_USER: (id: string) => `/admin/users/${id}`,
  UPDATE_USER: (id: string) => `/admin/users/${id}`,
  DELETE_USER: (id: string) => `/admin/users/${id}`,
  GET_VENDORS: '/admin/vendors',
  VERIFY_VENDOR: (id: string) => `/admin/vendors/${id}/verify`,
  GET_PRODUCTS: '/admin/products',
  TOGGLE_PRODUCT_STATUS: (id: string) => `/admin/products/${id}/toggle-status`,
  GET_ORDERS: '/admin/orders',
  GET_ORDER_DETAILS: (id: string) => `/admin/orders/${id}`,
  UPDATE_ORDER: (id: string) => `/admin/orders/${id}`,
  GET_ANALYTICS: '/admin/analytics',
};

// Category Endpoints
export const CATEGORY_ENDPOINTS = {
  GET_ALL: '/categories',
  GET_BY_ID: (id: string) => `/categories/${id}`,
  CREATE: '/categories',
  UPDATE: (id: string) => `/categories/${id}`,
  DELETE: (id: string) => `/categories/${id}`,
};

// Notification Endpoints
export const NOTIFICATION_ENDPOINTS = {
  GET_NOTIFICATIONS: '/notifications',
  GET_UNREAD_COUNT: '/notifications/unread-count',
  MARK_AS_READ: (id: string) => `/notifications/${id}/read`,
  MARK_ALL_AS_READ: '/notifications/read-all',
  DELETE_NOTIFICATION: (id: string) => `/notifications/${id}`,
  DELETE_ALL_READ: '/notifications/read',
  CREATE_NOTIFICATION: '/notifications',
};
