import { apiClient } from '@/api/client';
import { VENDOR_ENDPOINTS } from '@/api/endpoints';
import type { ApiResponse } from '@/types';

export const vendorApi = {
  // Get vendor dashboard stats
  getDashboard: async () => {
    const response = await apiClient.get(VENDOR_ENDPOINTS.GET_DASHBOARD);
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data;
    }

    throw new Error('Failed to fetch dashboard');
  },

  // Get vendor products
  getProducts: async (page: number = 1, limit: number = 20) => {
    const response = await apiClient.get(VENDOR_ENDPOINTS.GET_PRODUCTS, {
      params: { page, limit },
    });
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data;
    }

    return { products: [], pagination: {} };
  },

  // Get vendor orders
  getOrders: async (page: number = 1, limit: number = 20, status?: string) => {
    const params: any = { page, limit };
    if (status) params.status = status;

    const response = await apiClient.get(VENDOR_ENDPOINTS.GET_ORDERS, { params });
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data;
    }

    return { orders: [], pagination: {} };
  },

  // Update vendor profile
  updateProfile: async (data: {
    businessName?: string;
    businessDescription?: string;
    businessAddress?: string;
    gstNumber?: string;
    bankDetails?: any;
  }) => {
    const response = await apiClient.put(VENDOR_ENDPOINTS.UPDATE_PROFILE, data);
    const apiData = response.data as ApiResponse<any>;

    if (apiData.success) {
      return apiData.data.vendor;
    }

    throw new Error(apiData.message || 'Failed to update profile');
  },

  // Get analytics
  getAnalytics: async () => {
    const response = await apiClient.get(VENDOR_ENDPOINTS.GET_ANALYTICS);
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data;
    }

    return {};
  },

  // Update inventory
  updateInventory: async (productId: string, stock: number) => {
    const response = await apiClient.put(
      VENDOR_ENDPOINTS.UPDATE_INVENTORY(productId),
      { stock }
    );
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data.product;
    }

    throw new Error(data.message || 'Failed to update inventory');
  },
};
