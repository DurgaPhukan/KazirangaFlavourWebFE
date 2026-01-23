// API Configuration and utilities

export const API_BASE_URL = '/api';
export const API_TIMEOUT = 5000;

// Simulate network delay for mock API calls
export const simulateDelay = (ms: number = 800): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// Mock API error responses
export class ApiError extends Error {
  statusCode: number;
  errors?: Record<string, string[]>;
  
  constructor(
    message: string,
    statusCode: number = 500,
    errors?: Record<string, string[]>
  ) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

// Response wrapper type
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

// Pagination types
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Generic API helper
export const mockApiCall = async <T>(
  data: T,
  delay: number = 800,
  shouldFail: boolean = false
): Promise<ApiResponse<T>> => {
  await simulateDelay(delay);
  
  if (shouldFail) {
    throw new ApiError('Mock API error', 500);
  }
  
  return {
    data,
    success: true,
    message: 'Success',
  };
};
