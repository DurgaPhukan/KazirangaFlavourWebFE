import { apiClient } from '@/api/client';
import { ADMIN_ENDPOINTS } from '@/api/endpoints';
import type { ApiResponse } from '@/types';

export const adminApi = {
  // Get admin dashboard
  getDashboard: async () => {
    const response = await apiClient.get(ADMIN_ENDPOINTS.GET_DASHBOARD);
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data;
    }

    throw new Error('Failed to fetch dashboard');
  },

  // Get all users
  getUsers: async (page: number = 1, limit: number = 20, filters?: any) => {
    const params: any = { page, limit, ...filters };

    const response = await apiClient.get(ADMIN_ENDPOINTS.GET_USERS, { params });
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data;
    }

    return { users: [], pagination: {} };
  },

  // Get all vendors
  getVendors: async (page: number = 1, limit: number = 20, status?: string) => {
    const params: any = { page, limit };
    if (status) params.status = status;

    const response = await apiClient.get(ADMIN_ENDPOINTS.GET_VENDORS, { params });
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data;
    }

    return { vendors: [], pagination: {} };
  },

  // Verify vendor
  verifyVendor: async (
    vendorId: string,
    status: 'verified' | 'rejected',
    rejectionReason?: string
  ) => {
    const response = await apiClient.put(
      ADMIN_ENDPOINTS.VERIFY_VENDOR(vendorId),
      { status, rejectionReason }
    );
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data.vendor;
    }

    throw new Error(data.message || 'Failed to verify vendor');
  },

  // Get all products
  getProducts: async (page: number = 1, limit: number = 20, filters?: any) => {
    const params: any = { page, limit, ...filters };

    const response = await apiClient.get(ADMIN_ENDPOINTS.GET_PRODUCTS, { params });
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data;
    }

    return { products: [], pagination: {} };
  },

  // Toggle product status
  toggleProductStatus: async (productId: string) => {
    const response = await apiClient.put(
      ADMIN_ENDPOINTS.TOGGLE_PRODUCT_STATUS(productId)
    );
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data.product;
    }

    throw new Error(data.message || 'Failed to toggle product status');
  },

  // Get all orders
  getOrders: async (page: number = 1, limit: number = 20, filters?: any) => {
    const params: any = { page, limit, ...filters };

    const response = await apiClient.get(ADMIN_ENDPOINTS.GET_ORDERS, { params });
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data;
    }

    return { orders: [], pagination: {} };
  },

  // Get analytics
  getAnalytics: async () => {
    const response = await apiClient.get(ADMIN_ENDPOINTS.GET_ANALYTICS);
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data;
    }

    return {};
  },
};
