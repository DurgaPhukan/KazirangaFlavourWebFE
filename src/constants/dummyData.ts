import type { Product, User, Order, Vendor, Category } from '@/types';

// Empty exports - use real data from backend APIs instead
export const dummyVendors: Vendor[] = [];

export const dummyCategories: Category[] = [];

export const dummyProducts: Product[] = [];

export const dummyUser: User = {
  id: '',
  firstName: '',
  lastName: '',
  name: '',
  email: '',
  phoneNumber: '',
  role: 'customer',
  createdAt: '',
  addresses: [],
};

export const dummyOrders: Order[] = [];
