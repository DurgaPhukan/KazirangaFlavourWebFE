import { apiClient } from '@/api/client';
import { CART_ENDPOINTS } from '@/api/endpoints';
import type { ApiResponse } from '@/types';

export interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  product?: any;
}

export interface Cart {
  items: CartItem[];
  total: number;
  itemCount: number;
}

export const cartApi = {
  // Get user cart
  getCart: async (): Promise<Cart> => {
    const response = await apiClient.get(CART_ENDPOINTS.GET);
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      const cart = data.data.cart;
      return {
        items: cart.items || [],
        total: cart.total || 0,
        itemCount: cart.items?.length || 0,
      };
    }

    return { items: [], total: 0, itemCount: 0 };
  },

  // Add item to cart
  addItem: async (productId: string, quantity: number = 1): Promise<Cart> => {
    const response = await apiClient.post(CART_ENDPOINTS.ADD_ITEM, {
      productId,
      quantity,
    });
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data.cart;
    }

    throw new Error(data.message || 'Failed to add to cart');
  },

  // Update cart item quantity
  updateItem: async (itemId: string, quantity: number): Promise<Cart> => {
    const response = await apiClient.put(CART_ENDPOINTS.UPDATE_ITEM(itemId), {
      quantity,
    });
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data.cart;
    }

    throw new Error(data.message || 'Failed to update cart');
  },

  // Remove item from cart
  removeItem: async (itemId: string): Promise<Cart> => {
    const response = await apiClient.delete(CART_ENDPOINTS.REMOVE_ITEM(itemId));
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data.cart;
    }

    throw new Error(data.message || 'Failed to remove item');
  },

  // Clear cart
  clearCart: async (): Promise<void> => {
    const response = await apiClient.delete(CART_ENDPOINTS.CLEAR);
    const data = response.data as ApiResponse<any>;

    if (!data.success) {
      throw new Error(data.message || 'Failed to clear cart');
    }
  },
};
