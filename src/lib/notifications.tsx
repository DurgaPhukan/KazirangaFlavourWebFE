import { Bell, MessageSquare, Package, Store, Tag, Wallet, type LucideIcon } from 'lucide-react';

export const TYPE_META: Record<string, { label: string; icon: LucideIcon }> = {
  order: { label: 'Orders', icon: Package },
  payment: { label: 'Payments', icon: Wallet },
  review: { label: 'Reviews', icon: MessageSquare },
  vendor: { label: 'Sellers', icon: Store },
  promotion: { label: 'Offers', icon: Tag },
  system: { label: 'System', icon: Bell },
};
export const typeIcon = (t: string) => TYPE_META[t]?.icon ?? Bell;
export const notificationsPath = (role?: string) => (role === 'admin' ? '/admin/notifications' : role === 'vendor' ? '/vendor/notifications' : '/notifications');
