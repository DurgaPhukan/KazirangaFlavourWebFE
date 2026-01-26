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

  // Get order details for editing
  getOrderForEdit: async (orderId: string) => {
    const response = await apiClient.get(`/vendor/orders/${orderId}`);
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data;
    }

    throw new Error(data.message || 'Failed to fetch order details');
  },

  // Get order details
  getOrderDetails: async (orderId: string) => {
    const response = await apiClient.get(`/vendor/orders/${orderId}`);
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data;
    }

    throw new Error(data.message || 'Failed to fetch order details');
  },

  // Update order status
  updateOrderStatus: async (orderId: string, status: string, notes?: string) => {
    const response = await apiClient.put(`/vendor/orders/${orderId}/status`, {
      status,
      notes,
    });
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data.order;
    }

    throw new Error(data.message || 'Failed to update order status');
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
  getAnalytics: async (dateRange: string = '30days', customStart?: string, customEnd?: string) => {
    const params: any = { dateRange };
    
    // Add custom date range if provided
    if (customStart && customEnd) {
      params.startDate = customStart;
      params.endDate = customEnd;
    }

    const response = await apiClient.get(VENDOR_ENDPOINTS.GET_ANALYTICS, { params });
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data;
    }

    return {};
  },

  // Get earnings
  getEarnings: async () => {
    const response = await apiClient.get(VENDOR_ENDPOINTS.GET_EARNINGS);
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

  // Create product
  createProduct: async (productData: any) => {
    const response = await apiClient.post('/products', productData);
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data.product;
    }

    throw new Error(data.message || 'Failed to create product');
  },

  // Update product
  updateProduct: async (productId: string, productData: any) => {
    const response = await apiClient.put(`/products/${productId}`, productData);
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data.product;
    }

    throw new Error(data.message || 'Failed to update product');
  },

  // Delete product
  deleteProduct: async (productId: string) => {
    const response = await apiClient.delete(`/products/${productId}`);
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return true;
    }

    throw new Error(data.message || 'Failed to delete product');
  },
};
