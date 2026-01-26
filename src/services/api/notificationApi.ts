import { apiClient } from '@/api/client';
import { NOTIFICATION_ENDPOINTS } from '@/api/endpoints';
import type { ApiResponse } from '@/types';

export interface Notification {
  _id: string;
  userId: string;
  type: 'order' | 'payment' | 'promotion' | 'system' | 'review' | 'vendor';
  title: string;
  message: string;
  data?: Record<string, any>;
  isRead: boolean;
  readAt?: Date;
  actionUrl?: string;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
  updatedAt: Date;
}

export const notificationApi = {
  // Get notifications
  getNotifications: async (params?: { limit?: number; page?: number; unreadOnly?: boolean }) => {
    const response = await apiClient.get(NOTIFICATION_ENDPOINTS.GET_NOTIFICATIONS, { params });
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data;
    }

    return { notifications: [], pagination: {}, unreadCount: 0 };
  },

  // Get unread count
  getUnreadCount: async (): Promise<number> => {
    try {
      const response = await apiClient.get(NOTIFICATION_ENDPOINTS.GET_UNREAD_COUNT);
      const data = response.data as ApiResponse<any>;

      if (data.success) {
        return data.data.unreadCount || 0;
      }
      return 0;
    } catch (error) {
      console.error('Error fetching unread count:', error);
      return 0;
    }
  },

  // Mark notification as read
  markAsRead: async (id: string) => {
    const response = await apiClient.put(NOTIFICATION_ENDPOINTS.MARK_AS_READ(id));
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data.notification;
    }

    throw new Error('Failed to mark notification as read');
  },

  // Mark all as read
  markAllAsRead: async () => {
    const response = await apiClient.put(NOTIFICATION_ENDPOINTS.MARK_ALL_AS_READ);
    const data = response.data as ApiResponse<any>;

    if (!data.success) {
      throw new Error('Failed to mark all notifications as read');
    }
  },

  // Delete notification
  deleteNotification: async (id: string) => {
    const response = await apiClient.delete(NOTIFICATION_ENDPOINTS.DELETE_NOTIFICATION(id));
    const data = response.data as ApiResponse<any>;

    if (!data.success) {
      throw new Error('Failed to delete notification');
    }
  },

  // Delete all read notifications
  deleteAllRead: async () => {
    const response = await apiClient.delete(NOTIFICATION_ENDPOINTS.DELETE_ALL_READ);
    const data = response.data as ApiResponse<any>;

    if (data.success) {
      return data.data;
    }

    throw new Error('Failed to delete read notifications');
  },
};
