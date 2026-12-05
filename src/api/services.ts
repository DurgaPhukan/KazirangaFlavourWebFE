import { http } from './client';
import type { ApiAddress, ApiCategory, ApiOrder, ApiProduct, ApiReview, ApiUser, ReviewComment, ReviewList, Pagination, WishlistItem } from '../types/api';

export interface ProductQuery {
  page?: number; limit?: number; search?: string; category?: string; minPrice?: number; maxPrice?: number;
  rating?: number; inStock?: boolean; sort?: string; vendor?: string;
}

const clean = <T extends object>(o: T) =>
  Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== '' && v !== null));

export const authApi = {
  login: async (body: { email: string; password: string }) =>
    (await http.post<{ data: { user: ApiUser; token: string } }>('/auth/login', body)).data.data,
  register: async (body: { email: string; password: string; firstName: string; lastName: string; phoneNumber: string }) =>
    (await http.post<{ data: { user: ApiUser; token: string } }>('/auth/register', body)).data.data,
  forgotPassword: async (email: string) => (await http.post<{ message: string }>('/auth/forgot-password', { email })).data.message,
  resetPassword: async (body: { token: string; password: string }) => (await http.post<{ message: string }>('/auth/reset-password', body)).data.message,
  me: async () => (await http.get<{ data: { user: ApiUser } }>('/auth/me')).data.data.user,
};

export const catalogApi = {
  products: async (q: ProductQuery = {}) => {
    const { data } = await http.get<{ data: ApiProduct[]; pagination: Pagination }>('/products', { params: clean(q) });
    return data;
  },
  product: async (id: string) => (await http.get<{ data: { product: ApiProduct } }>(`/products/${id}`)).data.data.product,
  trending: async () => (await http.get<{ data: { products: ApiProduct[] } }>('/products/trending')).data.data.products,
  categories: async () => (await http.get<{ data: { categories: ApiCategory[] } }>('/categories')).data.data.categories,
  reviews: async (id: string, params: { page?: number; limit?: number; sort?: string } = {}) =>
    (await http.get<{ data: ReviewList }>(`/products/${id}/reviews`, { params })).data.data,
  addReview: async (productId: string, body: { rating: number; title?: string; comment: string }) =>
    (await http.post<{ data: { review: ApiReview } }>(`/products/${productId}/reviews`, body)).data.data.review,
  updateReview: async (id: string, body: { rating?: number; title?: string; comment?: string }) =>
    (await http.put<{ data: { review: ApiReview } }>(`/products/reviews/${id}`, body)).data.data.review,
  deleteReview: async (id: string) => http.delete(`/products/reviews/${id}`),
  likeReview: async (id: string) => (await http.post<{ data: { liked: boolean; likeCount: number } }>(`/products/reviews/${id}/like`)).data.data,
  comments: async (id: string) => (await http.get<{ data: { comments: ReviewComment[] } }>(`/products/reviews/${id}/comments`)).data.data.comments,
  addComment: async (id: string, text: string) => (await http.post<{ data: { comment: ReviewComment } }>(`/products/reviews/${id}/comments`, { text })).data.data.comment,
  deleteComment: async (id: string) => http.delete(`/products/review-comments/${id}`),
  suggest: async (q: string) => (await http.get<{ data: ApiProduct[] }>('/products', { params: { search: q, limit: 5 } })).data.data,
};

export interface CreateOrderInput {
  items: { productId: string; quantity: number; price: number }[];
  shippingAddress: Required<Pick<ApiAddress, 'name' | 'phoneNumber' | 'addressLine1' | 'city' | 'state' | 'postalCode'>> & Partial<ApiAddress>;
  paymentMethod: 'cod' | 'upi' | 'card' | 'netbanking' | 'wallet';
  notes?: string;
}

export const orderApi = {
  /** A checkout with items from several sellers comes back as one order (parcel) per seller. */
  create: async (body: CreateOrderInput) => (await http.post<{ data: { order: ApiOrder; orders: ApiOrder[]; checkoutId: string } }>('/orders', body)).data.data,
  group: async (ref: string) => (await http.get<{ data: { checkoutId: string | null; orders: ApiOrder[] } }>(`/orders/group/${ref}`)).data.data,
  list: async () => (await http.get<{ data: { orders: ApiOrder[] } }>('/orders')).data.data.orders,
  get: async (id: string) => (await http.get<{ data: { order: ApiOrder } }>(`/orders/${id}`)).data.data.order,
  cancel: async (id: string) => (await http.post<{ data: { order: ApiOrder } }>(`/orders/${id}/cancel`)).data.data.order,
};

export const userApi = {
  wishlist: async () => (await http.get<{ data: { wishlist: WishlistItem[] } }>('/user/wishlist')).data.data.wishlist,
  addWishlist: async (productId: string) => http.post('/user/wishlist', { productId }),
  removeWishlist: async (itemId: string) => http.delete(`/user/wishlist/${itemId}`),
  updateProfile: async (body: Partial<Pick<ApiUser, 'firstName' | 'lastName' | 'phoneNumber'>>) =>
    (await http.put<{ data: { user: ApiUser } }>('/user/profile', body)).data.data.user,
  addresses: async () => (await http.get<{ data: { addresses: ApiAddress[] } }>('/user/addresses')).data.data.addresses,
  addAddress: async (body: ApiAddress) => http.post('/user/addresses', body),
  updateAddress: async (id: string, body: Partial<ApiAddress>) => http.put(`/user/addresses/${id}`, body),
  changePassword: async (body: { currentPassword: string; newPassword: string }) => http.post('/user/change-password', body),
  deleteAddress: async (id: string) => http.delete(`/user/addresses/${id}`),
};

export interface AppNotification { _id: string; title: string; message: string; isRead: boolean; createdAt: string; actionUrl?: string; type: string }
export const notificationApi = {
  list: async () => (await http.get<{ data: { notifications: AppNotification[] } }>('/notifications', { params: { limit: 10 } })).data.data.notifications,
  page: async (p: { page: number; type?: string; unreadOnly?: boolean }) =>
    (await http.get<{ data: { notifications: AppNotification[]; pagination: { totalPages: number; total: number } } }>('/notifications', { params: { limit: 15, page: p.page, type: p.type || undefined, unreadOnly: p.unreadOnly || undefined } })).data.data,
  remove: async (id: string) => http.delete(`/notifications/${id}`),
  clearRead: async () => http.delete('/notifications/read'),
  unread: async () => (await http.get<{ data: { unreadCount: number } }>('/notifications/unread-count')).data.data.unreadCount,
  markRead: async (id: string) => http.put(`/notifications/${id}/read`),
  markAll: async () => http.put('/notifications/read-all'),
};
