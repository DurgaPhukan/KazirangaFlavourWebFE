import { simulateDelay } from './config';
import type { PaginatedResponse } from './config';
import { dummyProducts } from '@/constants/dummyData';
import type { Product } from '@/types';

export type { Product };

export interface ProductFilters {
  category?: string;
  priceMin?: number;
  priceMax?: number;
  rating?: number;
  search?: string;
  sortBy?: 'price-asc' | 'price-desc' | 'rating' | 'newest' | 'featured';
}

export const productsApi = {
  // Get all products with filters and pagination
  getProducts: async (
    filters?: ProductFilters,
    page: number = 1,
    pageSize: number = 12
  ): Promise<PaginatedResponse<Product>> => {
    await simulateDelay();
    
    let filtered = [...dummyProducts];
    
    // Apply filters
    if (filters?.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower)
      );
    }
    
    if (filters?.category) {
      filtered = filtered.filter(p => p.category === filters.category);
    }
    
    if (filters?.priceMin !== undefined) {
      filtered = filtered.filter(p => p.price >= filters.priceMin!);
    }
    
    if (filters?.priceMax !== undefined) {
      filtered = filtered.filter(p => p.price <= filters.priceMax!);
    }
    
    if (filters?.rating) {
      filtered = filtered.filter(p => p.rating >= filters.rating!);
    }
    
    // Apply sorting
    if (filters?.sortBy) {
      switch (filters.sortBy) {
        case 'price-asc':
          filtered.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          filtered.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          filtered.sort((a, b) => b.rating - a.rating);
          break;
        case 'newest':
          filtered.sort((a, b) => b.id.localeCompare(a.id));
          break;
        case 'featured':
          filtered.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
          break;
      }
    }
    
    const total = filtered.length;
    const totalPages = Math.ceil(total / pageSize);
    const start = (page - 1) * pageSize;
    const data = filtered.slice(start, start + pageSize);
    
    return {
      data,
      total,
      page,
      pageSize,
      totalPages,
    };
  },
  
  // Get single product by ID
  getProductById: async (id: string): Promise<Product> => {
    await simulateDelay(500);
    const product = dummyProducts.find(p => p.id === id);
    
    if (!product) {
      throw new Error('Product not found');
    }
    
    return product;
  },
  
  // Get featured products
  getFeaturedProducts: async (limit: number = 8): Promise<Product[]> => {
    await simulateDelay(600);
    return dummyProducts.filter(p => p.isFeatured).slice(0, limit);
  },
  
  // Get related products
  getRelatedProducts: async (productId: string, limit: number = 4): Promise<Product[]> => {
    await simulateDelay(500);
    const product = dummyProducts.find(p => p.id === productId);
    
    if (!product) return [];
    
    return dummyProducts
      .filter(p => p.id !== productId && p.category === product.category)
      .slice(0, limit);
  },
};
