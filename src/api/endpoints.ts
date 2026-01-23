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
  GET_PROFILE: '/users/profile',
  UPDATE_PROFILE: '/users/profile',
  GET_ADDRESSES: '/users/addresses',
  ADD_ADDRESS: '/users/addresses',
  UPDATE_ADDRESS: (id: string) => `/users/addresses/${id}`,
  DELETE_ADDRESS: (id: string) => `/users/addresses/${id}`,
  GET_WISHLIST: '/users/wishlist',
  ADD_TO_WISHLIST: '/users/wishlist',
  REMOVE_FROM_WISHLIST: (productId: string) => `/users/wishlist/${productId}`,
  CHANGE_PASSWORD: '/users/change-password',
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
  GET_ORDERS: '/admin/orders',
  GET_ANALYTICS: '/admin/analytics',
};

// Category Endpoints
export const CATEGORY_ENDPOINTS = {
  GET_ALL: '/categories',
  CREATE: '/categories',
  UPDATE: (id: string) => `/categories/${id}`,
  DELETE: (id: string) => `/categories/${id}`,
};
