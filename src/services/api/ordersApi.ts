import { apiClient } from '@/api/client';
import { ORDER_ENDPOINTS } from '@/api/endpoints';
import type { Order } from '@/types';

export type { Order };

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
}

export interface CreateOrderData {
  items: OrderItem[];
  shippingAddress: {
    name: string;
    phoneNumber: string;
    addressLine1: string;
    addressLine2?: string;
    landmark?: string;
    city: string;
    state: string;
    postalCode: string;
    country?: string;
  };
  billingAddress?: {
    name: string;
    phoneNumber: string;
    addressLine1: string;
    addressLine2?: string;
    landmark?: string;
    city: string;
    state: string;
    postalCode: string;
    country?: string;
  };
  paymentMethod: 'card' | 'upi' | 'netbanking' | 'wallet' | 'cod';
  notes?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export const ordersApi = {
  // Get user orders
  getUserOrders: async (
    userId: string = '',
    page: number = 1,
    pageSize: number = 10
  ): Promise<PaginatedResponse<Order>> => {
    const response = await apiClient.get(ORDER_ENDPOINTS.GET_ALL, {
      params: { page, limit: pageSize },
    });

    if (response.data.success && response.data.data) {
      const orders = response.data.data.orders || [];
      const pagination = response.data.data.pagination || {};
      
      return {
        data: orders,
        total: pagination.total || orders.length,
        page: pagination.page || page,
        pageSize: pagination.limit || pageSize,
        totalPages: pagination.totalPages || Math.ceil((pagination.total || orders.length) / pageSize),
      };
    }

    return { data: [], total: 0, page, pageSize, totalPages: 0 };
  },
  
  // Get order by ID
  getOrderById: async (orderId: string): Promise<Order> => {
    const response = await apiClient.get(ORDER_ENDPOINTS.GET_BY_ID(orderId));

    if (response.data.success && response.data.data) {
      return response.data.data.order;
    }

    throw new Error('Order not found');
  },
  
  // Create order
  createOrder: async (orderData: CreateOrderData): Promise<Order> => {
    const response = await apiClient.post(ORDER_ENDPOINTS.CREATE, orderData);

    if (response.data.success && response.data.data) {
      return response.data.data.order;
    }

    throw new Error(response.data.message || 'Failed to create order');
  },
  
  // Cancel order
  cancelOrder: async (orderId: string): Promise<Order> => {
    const response = await apiClient.put(`/orders/${orderId}/status`, {
      status: 'cancelled',
    });

    if (response.data.success) {
      return response.data.data.order;
    }

    throw new Error(response.data.message || 'Failed to cancel order');
  },
};
