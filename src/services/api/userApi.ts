import { apiClient } from '@/api/client';
import { USER_ENDPOINTS } from '@/api/endpoints';
import type { ApiResponse, Address } from '@/types';

export interface WishlistItem {
  id: string;
  productId: string;
  product?: any;
  createdAt?: string;
}

export const userApi = {
  // Get user profile
  getProfile: async () => {
    const response = await apiClient.get(USER_ENDPOINTS.GET_PROFILE);
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data.user;
    }

    throw new Error('Failed to fetch profile');
  },

  // Update user profile
  updateProfile: async (data: {
    firstName?: string;
    lastName?: string;
    phoneNumber?: string;
    avatar?: string;
  }) => {
    const response = await apiClient.put(USER_ENDPOINTS.UPDATE_PROFILE, data);
    const apiData = response.data as ApiResponse<any>;

    if (apiData.success) {
      return apiData.data.user;
    }

    throw new Error(apiData.message || 'Failed to update profile');
  },

  // Change password
  changePassword: async (currentPassword: string, newPassword: string) => {
    const response = await apiClient.post(USER_ENDPOINTS.CHANGE_PASSWORD, {
      currentPassword,
      newPassword,
    });
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return;
    }

    throw new Error(data.message || 'Failed to change password');
  },

  // Get user addresses
  getAddresses: async (): Promise<Address[]> => {
    try {
      const response = await apiClient.get(USER_ENDPOINTS.GET_ADDRESSES);
      const data = response.data as ApiResponse<any>;

      if (data.success) {
        return data.data.addresses || [];
      }

      throw new Error(data.message || 'Failed to fetch addresses');
    } catch (error: any) {
      console.error('Error fetching addresses:', error);
      return [];
    }
  },

  // Get single address
  getAddress: async (id: string): Promise<Address | null> => {
    try {
      const response = await apiClient.get(USER_ENDPOINTS.GET_ADDRESS(id));
      const data = response.data as ApiResponse<any>;

      if (data.success) {
        return data.data.address || null;
      }

      throw new Error(data.message || 'Failed to fetch address');
    } catch (error: any) {
      console.error('Error fetching address:', error);
      return null;
    }
  },

  // Add new address
  addAddress: async (address: Omit<Address, 'id' | 'userId'>): Promise<Address> => {
    try {
      const response = await apiClient.post(USER_ENDPOINTS.ADD_ADDRESS, address);
      const data = response.data as ApiResponse<any>;

      console.log('Add address response:', data);

      if (data.success && data.data && data.data.address) {
        return data.data.address;
      }

      throw new Error(data.message || 'Failed to add address');
    } catch (error: any) {
      console.error('Add address error:', error);
      const message = error.response?.data?.message || error.message || 'Failed to add address';
      throw new Error(message);
    }
  },

  // Update address
  updateAddress: async (id: string, address: Partial<Omit<Address, 'id' | 'userId'>>): Promise<Address> => {
    try {
      const response = await apiClient.put(
        USER_ENDPOINTS.UPDATE_ADDRESS(id),
        address
      );
      const data = response.data as ApiResponse<any>;

      if (data.success) {
        return data.data.address;
      }

      throw new Error(data.message || 'Failed to update address');
    } catch (error: any) {
      const message = error.response?.data?.message || error.message || 'Failed to update address';
      throw new Error(message);
    }
  },

  // Delete address
  deleteAddress: async (id: string): Promise<void> => {
    try {
      const response = await apiClient.delete(USER_ENDPOINTS.DELETE_ADDRESS(id));
      const data = response.data as ApiResponse<any>;

      if (!data.success) {
        throw new Error(data.message || 'Failed to delete address');
      }
    } catch (error: any) {
      const message = error.response?.data?.message || error.message || 'Failed to delete address';
      throw new Error(message);
    }
  },

  // Get wishlist
  getWishlist: async (): Promise<WishlistItem[]> => {
    const response = await apiClient.get(USER_ENDPOINTS.GET_WISHLIST);
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data.wishlist || [];
    }

    return [];
  },

  // Add to wishlist
  addToWishlist: async (productId: string) => {
    const response = await apiClient.post(USER_ENDPOINTS.ADD_TO_WISHLIST, {
      productId,
    });
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data.wishlistItem;
    }

    throw new Error(data.message || 'Failed to add to wishlist');
  },

  // Remove from wishlist
  removeFromWishlist: async (id: string) => {
    const response = await apiClient.delete(
      USER_ENDPOINTS.REMOVE_FROM_WISHLIST(id)
    );
    const data = response.data as ApiResponse<any>;

    if (!data.success) {
      throw new Error(data.message || 'Failed to remove from wishlist');
    }
  },
};
