import { simulateDelay } from './config';
import type { PaginatedResponse } from './config';

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: {
    fullName: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    pincode: string;
  };
  paymentMethod: 'cod' | 'card' | 'upi' | 'netbanking';
  createdAt: string;
  updatedAt: string;
  deliveredAt?: string;
}

// Mock orders data
const mockOrders: Order[] = [
  {
    id: 'ORD-2026-001',
    userId: 'user-1',
    items: [
      {
        id: 'item-1',
        productId: '1',
        productName: 'Assam Black Tea Premium',
        productImage: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=300',
        quantity: 2,
        price: 499,
        total: 998,
      },
    ],
    subtotal: 998,
    shipping: 50,
    tax: 99.8,
    total: 1147.8,
    status: 'delivered',
    shippingAddress: {
      fullName: 'John Doe',
      phone: '+91 98765 43210',
      addressLine1: '123 Main Street',
      city: 'Guwahati',
      state: 'Assam',
      pincode: '781001',
    },
    paymentMethod: 'cod',
    createdAt: '2026-01-15T10:30:00Z',
    updatedAt: '2026-01-20T14:20:00Z',
    deliveredAt: '2026-01-20T14:20:00Z',
  },
];

export const ordersApi = {
  // Get user orders
  getUserOrders: async (
    userId: string,
    page: number = 1,
    pageSize: number = 10
  ): Promise<PaginatedResponse<Order>> => {
    await simulateDelay();
    
    const userOrders = mockOrders.filter(o => o.userId === userId);
    const total = userOrders.length;
    const totalPages = Math.ceil(total / pageSize);
    const start = (page - 1) * pageSize;
    const data = userOrders.slice(start, start + pageSize);
    
    return {
      data,
      total,
      page,
      pageSize,
      totalPages,
    };
  },
  
  // Get order by ID
  getOrderById: async (orderId: string): Promise<Order> => {
    await simulateDelay(500);
    
    const order = mockOrders.find(o => o.id === orderId);
    
    if (!order) {
      throw new Error('Order not found');
    }
    
    return order;
  },
  
  // Create order
  createOrder: async (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<Order> => {
    await simulateDelay(1000);
    
    const newOrder: Order = {
      ...orderData,
      id: `ORD-2026-${String(mockOrders.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    mockOrders.push(newOrder);
    
    return newOrder;
  },
  
  // Cancel order
  cancelOrder: async (orderId: string): Promise<Order> => {
    await simulateDelay(800);
    
    const orderIndex = mockOrders.findIndex(o => o.id === orderId);
    
    if (orderIndex === -1) {
      throw new Error('Order not found');
    }
    
    mockOrders[orderIndex].status = 'cancelled';
    mockOrders[orderIndex].updatedAt = new Date().toISOString();
    
    return mockOrders[orderIndex];
  },
};
