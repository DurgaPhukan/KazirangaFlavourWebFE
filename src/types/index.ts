// API Response Types
export * from './api';

// Product Types
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  originalPrice?: number;
  discountPercent?: number;
  category: string;
  subcategory?: string;
  images: string[];
  image?: string;
  weight?: string;
  unit?: string;
  stock: number;
  rating: number;
  reviews: number;
  reviewCount?: number;
  isFeatured?: boolean;
  vendor: string | {
    id: string;
    name: string;
    logo: string;
  };
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

// User Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  name?: string;
  role: 'customer' | 'vendor' | 'admin';
  phoneNumber: string;
  avatar?: string;
  addresses?: Address[];
  createdAt: string;
}

// Customer Types
export interface Customer extends User {
  role: 'customer';
  address: Address[];
  wishlist: string[]; // Product IDs
  savedCards: PaymentMethod[];
}

// Vendor Types
export interface Vendor extends User {
  role: 'vendor';
  shopName: string;
  shopDescription: string;
  shopImage: string;
  bankDetails: BankDetails;
  isVerified: boolean;
  rating: number;
  reviews: number;
}

// Address Type
export interface Address {
  id: string;
  userId?: string;
  name: string;
  phoneNumber: string;
  addressLine1: string;
  addressLine2?: string;
  landmark?: string;
  city: string;
  state: string;
  postalCode: string;
  country?: string;
  type: 'home' | 'office' | 'other';
  isDefault?: boolean;
}

// Payment Types
export type PaymentMethod = 'card' | 'upi' | 'netbanking' | 'wallet';

export interface PaymentCard {
  id: string;
  cardNumber: string;
  expiryDate: string;
  cardHolder: string;
  isDefault: boolean;
}

export interface BankDetails {
  accountHolderName: string;
  accountNumber: string;
  bankName: string;
  ifscCode: string;
}

// Cart Types
export interface CartItem {
  productId: string;
  quantity: number;
  price: number;
  product: Product;
}

export interface Cart {
  id: string;
  userId: string;
  items: CartItem[];
  totalPrice: number;
  updatedAt: string;
}

// Order Types
export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'out_for_delivery' | 'delivered' | 'cancelled' | 'returned';

export interface Order {
  _id?: string;
  id?: string;
  orderId: string;
  customerId: string;
  customerName?: string;
  items: OrderItem[];
  shippingAddress: Address;
  billingAddress: Address;
  paymentMethod: PaymentMethod;
  orderStatus?: OrderStatus;
  status?: OrderStatus;
  totalAmount: number;
  totalPrice?: number;
  finalPrice?: number;
  shippingCost?: number;
  discount?: number;
  discountApplied?: number;
  taxAmount?: number;
  paymentStatus: 'pending' | 'processing' | 'paid' | 'failed' | 'refunded' | 'cod';
  notes?: string;
  createdAt: string;
  updatedAt: string;
  orderDate?: string;
  estimatedDelivery?: string;
}

export interface OrderItem {
  _id?: string;
  productId: {
    _id?: string;
    name: string;
    images?: string[];
    price: number;
  } | string;
  vendorId?: {
    _id?: string;
    shopName: string;
  } | string;
  name: string;
  quantity: number;
  price: number;
  image?: string;
  product?: Product;
}

// Review Types
export interface Review {
  id: string;
  productId: string;
  userId: string;
  rating: number;
  title: string;
  comment: string;
  images?: string[];
  helpful: number;
  createdAt: string;
}

// Pagination
export interface PaginationParams {
  page: number;
  limit: number;
  sort?: string;
  order?: 'asc' | 'desc';
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

// API Response
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
  pagination?: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}

// Filter Types
export interface ProductFilters {
  category?: string;
  priceMin?: number;
  priceMax?: number;
  rating?: number;
  inStock?: boolean;
  search?: string;
}
