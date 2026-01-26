import { apiClient } from '@/api/client';
import { CATEGORY_ENDPOINTS } from '@/api/endpoints';
import type { ApiResponse } from '@/types';

export interface Category {
  id: string;
  name: string;
  description?: string;
  image?: string;
  isActive?: boolean;
}

export const categoryApi = {
  // Get all categories
  getCategories: async (_page?: number, _limit?: number): Promise<{ data: Category[] }> => {
    const response = await apiClient.get(CATEGORY_ENDPOINTS.GET_ALL);
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return { data: data.data.categories || [] };
    }

    return { data: [] };
  },

  // Get single category
  getCategoryById: async (id: string): Promise<Category> => {
    const response = await apiClient.get(CATEGORY_ENDPOINTS.GET_BY_ID(id));
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data.category;
    }

    throw new Error('Category not found');
  },

  // Create category (admin only)
  createCategory: async (data: {
    name: string;
    description?: string;
    image?: string;
  }): Promise<Category> => {
    const response = await apiClient.post(CATEGORY_ENDPOINTS.CREATE, data);
    const apiData = response.data as ApiResponse<any>;

    if (apiData.success) {
      return apiData.data.category;
    }

    throw new Error(apiData.message || 'Failed to create category');
  },

  // Update category (admin only)
  updateCategory: async (
    id: string,
    categoryData: Partial<Category>
  ): Promise<Category> => {
    const response = await apiClient.put(CATEGORY_ENDPOINTS.UPDATE(id), categoryData);
    const apiData = response.data as ApiResponse<any>;

    if (apiData.success) {
      return apiData.data.category;
    }

    throw new Error(apiData.message || 'Failed to update category');
  },

  // Delete category (admin only)
  deleteCategory: async (id: string): Promise<void> => {
    const response = await apiClient.delete(CATEGORY_ENDPOINTS.DELETE(id));
    const data = response.data as ApiResponse<any>;

    if (!data.success) {
      throw new Error(data.message || 'Failed to delete category');
    }
  },
};
