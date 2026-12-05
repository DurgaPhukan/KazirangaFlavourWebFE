import { http } from './client';
import type { ApiAddress, ApiCategory, ApiOrder, ApiProduct, ApiUser, Pagination } from '../types/api';

export interface AdminStats { totalUsers: number; totalCustomers: number; totalVendors: number; activeVendors: number; totalProducts: number; activeProducts: number; totalOrders: number; pendingOrders: number; totalCategories: number; totalRevenue: number }
export interface VendorStats { totalProducts: number; activeProducts: number; outOfStockProducts: number; totalOrders: number; pendingOrders: number; totalRevenue: number }
export interface AdminVendor { _id: string; shopName: string; shopDescription?: string; isVerified: boolean; verificationStatus: string; totalProducts?: number; rating?: number; userId?: { firstName?: string; lastName?: string; email?: string } }
export interface DashOrder extends Omit<ApiOrder, 'shippingAddress'> { customerId?: { firstName?: string; lastName?: string; email?: string } | string; shippingAddress: ApiAddress }
export interface OrderExtra { trackingNumber?: string; courier?: string; estimatedDelivery?: string; note?: string }
type Page<K extends string, T> = { data: { [P in K]: T[] } & { pagination?: Pagination } };

const q = (page = 1, extra: Record<string, string | undefined> = {}) => ({ params: { page, limit: 15, ...Object.fromEntries(Object.entries(extra).filter(([, v]) => v)) } });

export interface Insights {
  series: { date: string; orders: number; revenue: number }[];
  today: { orders: number; revenue: number }; yesterday: { orders: number; revenue: number };
  week: { orders: number; revenue: number }; prevWeek: { orders: number; revenue: number };
  statusCounts: Record<string, number>;
  topProducts: { _id: string; name: string; image?: string; units: number; revenue: number }[];
  lowStock: { _id: string; name: string; stock: number; images?: string[] }[];
  recentOrders: { _id: string; orderId: string; status: string; finalPrice: number; createdAt: string; customerId?: { firstName?: string; lastName?: string } }[];
  pendingSellers: number;
}

export const adminApi = {
  insights: async () => (await http.get<{ data: Insights }>('/admin/insights')).data.data,
  dashboard: async () => (await http.get<{ data: { stats: AdminStats; pendingActions: { title: string; count: number; link: string }[] } }>('/admin/dashboard')).data.data,
  users: async (page = 1, f: { search?: string; role?: string } = {}) => (await http.get<Page<'users', ApiUser & { isActive: boolean; createdAt: string }>>('/admin/users', q(page, f))).data.data,
  setUserActive: (id: string, isActive: boolean) => http.put(`/admin/users/${id}`, { isActive }),
  vendors: async (page = 1) => (await http.get<Page<'vendors', AdminVendor>>('/admin/vendors', q(page))).data.data,
  verifyVendor: (id: string, status: 'verified' | 'rejected', rejectionReason?: string) => http.put(`/admin/vendors/${id}/verify`, { status, rejectionReason }),
  products: async (page = 1) => (await http.get<Page<'products', ApiProduct>>('/admin/products', q(page))).data.data,
  toggleProduct: (id: string) => http.put(`/admin/products/${id}/toggle-status`),
  orders: async (page = 1, f: { status?: string; search?: string } = {}) => (await http.get<Page<'orders', DashOrder>>('/admin/orders', q(page, f))).data.data,
  setOrderStatus: (id: string, status: string, extra: OrderExtra = {}) => http.put(`/admin/orders/${id}`, { status, ...extra }),
};

export interface ProductInput { name: string; description: string; price: number; discountPrice?: number | null; category: string; images: string[]; weight?: string; unit?: string; stock: number; tags: string[]; isFeatured: boolean }

export const vendorApi = {
  dashboard: async () => (await http.get<{ data: { stats: VendorStats; vendor: AdminVendor } }>('/vendor/dashboard')).data.data,
  products: async (page = 1) => (await http.get<Page<'products', ApiProduct & { category: ApiCategory | string }>>('/vendor/products', q(page))).data.data,
  orders: async (page = 1) => (await http.get<Page<'orders', DashOrder>>('/vendor/orders', q(page))).data.data,
  setOrderStatus: (id: string, status: string, extra: OrderExtra = {}) => http.put(`/vendor/orders/${id}/status`, { status, ...extra }),
  setStock: (id: string, stock: number) => http.put(`/vendor/inventory/${id}`, { stock }),
  createProduct: (b: ProductInput) => http.post('/products', b),
  updateProduct: (id: string, b: Partial<ProductInput>) => http.put(`/products/${id}`, b),
  uploadImage: async (file: File) => {
    const fd = new FormData();
    fd.append('file', file);
    return (await http.post<{ data: { url: string } }>('/vendor/upload-image', fd, { headers: { 'Content-Type': 'multipart/form-data' } })).data.data.url;
  },
  deleteProduct: (id: string) => http.delete(`/products/${id}`),
};

export const categoryAdminApi = {
  create: (b: { name: string; slug: string; description?: string; image?: string }) => http.post('/categories', b),
  remove: (id: string) => http.delete(`/categories/${id}`),
};
