import { simulateDelay, ApiError } from './config';

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  role: 'customer' | 'vendor' | 'admin';
  createdAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Mock user data
const mockUsers: User[] = [
  {
    id: 'user-1',
    email: 'customer@example.com',
    name: 'John Doe',
    phone: '+91 98765 43210',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    role: 'customer',
    createdAt: new Date().toISOString(),
  },
];

export const authApi = {
  // Login
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    await simulateDelay(1000);
    
    const user = mockUsers.find(u => u.email === credentials.email);
    
    if (!user || credentials.password !== 'password123') {
      throw new ApiError('Invalid email or password', 401);
    }
    
    return {
      user,
      token: 'mock-jwt-token-' + Date.now(),
    };
  },
  
  // Register
  register: async (data: RegisterData): Promise<AuthResponse> => {
    await simulateDelay(1200);
    
    // Check if email already exists
    if (mockUsers.some(u => u.email === data.email)) {
      throw new ApiError('Email already exists', 400);
    }
    
    const newUser: User = {
      id: 'user-' + Date.now(),
      email: data.email,
      name: data.name,
      phone: data.phone,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.name}`,
      role: 'customer',
      createdAt: new Date().toISOString(),
    };
    
    mockUsers.push(newUser);
    
    return {
      user: newUser,
      token: 'mock-jwt-token-' + Date.now(),
    };
  },
  
  // Get current user
  getCurrentUser: async (): Promise<User> => {
    await simulateDelay(500);
    
    // Return first user as logged in user
    return mockUsers[0];
  },
  
  // Update profile
  updateProfile: async (userId: string, data: Partial<User>): Promise<User> => {
    await simulateDelay(800);
    
    const userIndex = mockUsers.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
      throw new ApiError('User not found', 404);
    }
    
    mockUsers[userIndex] = { ...mockUsers[userIndex], ...data };
    
    return mockUsers[userIndex];
  },
  
  // Logout
  logout: async (): Promise<void> => {
    await simulateDelay(300);
  },
};
