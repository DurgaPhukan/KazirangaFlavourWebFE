import { apiClient } from '@/api/client';
import { PRODUCT_ENDPOINTS } from '@/api/endpoints';
import type { Product, ApiResponse } from '@/types';

export type { Product };

export interface ProductFilters {
  category?: string;
  priceMin?: number;
  priceMax?: number;
  rating?: number;
  search?: string;
  sortBy?: 'price-asc' | 'price-desc' | 'rating' | 'newest' | 'featured';
  page?: number;
  pageSize?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export const productsApi = {
  // Get all products with filters and pagination
  getProducts: async (
    page: number = 1,
    pageSize: number = 12,
    filters?: ProductFilters
  ): Promise<PaginatedResponse<Product>> => {
    const params: any = {
      page: String(filters?.page || page),
      limit: String(filters?.pageSize || pageSize),
    };

    if (filters?.search) params.q = filters.search;
    if (filters?.category) params.category = filters.category;
    if (filters?.priceMin !== undefined) params.minPrice = String(filters.priceMin);
    if (filters?.priceMax !== undefined) params.maxPrice = String(filters.priceMax);
    if (filters?.rating !== undefined) params.rating = String(filters.rating);
    if (filters?.sortBy) {
      // Map frontend sort to backend sort
      const sortMap: Record<string, string> = {
        'price-asc': 'price_asc',
        'price-desc': 'price_desc',
        'rating': 'rating_desc',
        'newest': 'createdAt_desc',
        'featured': 'soldCount_desc',
      };
      params.sort = sortMap[filters.sortBy] || 'createdAt_desc';
    }

    const response = await apiClient.get(PRODUCT_ENDPOINTS.GET_ALL, { params });
    const data = response.data as ApiResponse<any>;

    if (data.success && data.pagination) {
      // Backend returns: { success, data: [], pagination: { total, page, limit, pages } }
      return {
        data: data.data || [],
        total: data.pagination.total,
        page: data.pagination.page,
        pageSize: data.pagination.limit,
        totalPages: data.pagination.pages,
      };
    }

    return { data: [], total: 0, page: 1, pageSize, totalPages: 0 };
  },
  
  // Get single product by ID
  getProductById: async (id: string): Promise<Product> => {
    const response = await apiClient.get(PRODUCT_ENDPOINTS.GET_BY_ID(id));
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data.product || data.data;
    }

    throw new Error('Product not found');
  },
  
  // Get featured products (using trending as featured)
  getFeaturedProducts: async (page: number = 1, limit: number = 8): Promise<PaginatedResponse<Product>> => {
    const response = await apiClient.get(PRODUCT_ENDPOINTS.GET_TRENDING, {
      params: { limit },
    });
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      const products = data.data.products || [];
      
      return {
        data: products,
        total: products.length,
        page: 1,
        pageSize: limit,
        totalPages: 1,
      };
    }

    return { data: [], total: 0, page: 1, pageSize: limit, totalPages: 0 };
  },
  
  // Get related products (products from same category)
  getRelatedProducts: async (productId: string, limit: number = 4): Promise<Product[]> => {
    try {
      // First get the product to know its category
      const product = await productsApi.getProductById(productId);
      
      if (product.categoryId) {
        const response = await apiClient.get(
          PRODUCT_ENDPOINTS.GET_BY_CATEGORY(product.categoryId),
          { params: { page: 1, limit: limit + 1 } }
        );
        const data = response.data as ApiResponse<any>;

        if (data.success) {
          const products = data.data.products || [];
          // Filter out the current product and limit results
          return products.filter((p: Product) => p.id !== productId).slice(0, limit);
        }
      }
    } catch (error) {
      console.error('Error fetching related products:', error);
    }

    return [];
  },
};
