import { apiClient } from '@/api/client';
import { AUTH_ENDPOINTS } from '@/api/endpoints';
import type { User as UserType, ApiResponse } from '@/types';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  role?: 'customer' | 'vendor';
}

export interface AuthResponse {
  user: UserType;
  token: string;
}

export const authApi = {
  // Login user
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await apiClient.post(AUTH_ENDPOINTS.LOGIN, { email, password });
    const data = response.data as ApiResponse<AuthResponse>;
    
    if (data.success && data.data) {
      return data.data;
    }
    
    throw new Error(data.message || 'Login failed');
  },

  // Register new user
  register: async (data: RegisterData): Promise<AuthResponse> => {
    const response = await apiClient.post(AUTH_ENDPOINTS.REGISTER, data);
    const apiData = response.data as ApiResponse<AuthResponse>;
    
    if (apiData.success && apiData.data) {
      return apiData.data;
    }
    
    throw new Error(apiData.message || 'Registration failed');
  },

  // Get current user
  getCurrentUser: async (): Promise<UserType> => {
    const response = await apiClient.get('/auth/me');
    const data = response.data as ApiResponse<any>;
    
    if (data.success) {
      const user = data.data.user;
      localStorage.setItem('user', JSON.stringify(user));
      return user;
    }
    
    throw new Error('Failed to fetch user');
  },

  // Update profile
  updateProfile: async (data: Partial<UserType>): Promise<UserType> => {
    const response = await apiClient.put('/user/profile', data);
    const apiData = response.data as ApiResponse<any>;
    
    if (apiData.success) {
      const user = apiData.data.user;
      localStorage.setItem('user', JSON.stringify(user));
      return user;
    }
    
    throw new Error(apiData.message || 'Failed to update profile');
  },

  // Logout user
  logout: async (): Promise<void> => {
    try {
      await apiClient.post(AUTH_ENDPOINTS.LOGOUT);
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear local storage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  },

  // Get stored user from localStorage
  getStoredUser: (): UserType | null => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch {
        return null;
      }
    }
    return null;
  },

  // Get stored token
  getStoredToken: (): string | null => {
    return localStorage.getItem('token');
  },

  // Check if user is authenticated
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('token');
  },
};
