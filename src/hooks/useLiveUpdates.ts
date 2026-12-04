import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { API_BASE_URL } from '@/constants';
import { useAuth } from './useStore';

interface LiveEvent { type: 'order:new' | 'order:updated' | 'notification'; orderId?: string; orderNumber?: string; status?: string; message?: string; kind?: string; title?: string }

/** Opens one Server-Sent-Events stream per signed-in user and refreshes affected data instantly. */
export const useLiveUpdates = () => {
  const { token, user } = useAuth();
  const qc = useQueryClient();
  const role = user?.role;

  useEffect(() => {
    if (!token) return;
    const es = new EventSource(`${API_BASE_URL}/events?token=${encodeURIComponent(token)}`);
    const handle = (e: MessageEvent) => {
      const ev = JSON.parse(e.data) as LiveEvent;
      ['orders', 'order', 'admin', 'vendor', 'notifications'].forEach((k) => qc.invalidateQueries({ queryKey: [k] }));
      if (ev.type === 'notification') {
        // order-related kinds already toast via order events; surface the rest (new sellers, stock alerts, reviews…) for staff
        if (role !== 'customer' && ev.kind && ev.kind !== 'order' && ev.title) toast(`${ev.title}${ev.message ? ` — ${ev.message}` : ''}`, { icon: '🔔', duration: 6000 });
        return;
      }
      if (role === 'customer') {
        if (ev.type === 'order:updated') toast(`Order ${ev.orderNumber}: ${ev.message ?? ev.status}`, { icon: ev.status === 'out_for_delivery' ? '🛵' : ev.status === 'delivered' ? '🎉' : '📦', duration: 6000 });
      } else if (ev.type === 'order:new') {
        toast(`New order ${ev.orderNumber}`, { icon: '🛍️', duration: 6000 });
      }
    };
    es.addEventListener('order:new', handle as EventListener);
    es.addEventListener('order:updated', handle as EventListener);
    es.addEventListener('notification', handle as EventListener);
    return () => es.close(); // EventSource reconnects automatically on network drops
  }, [token, role, qc]);
};
