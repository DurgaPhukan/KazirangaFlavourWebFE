export const NEXT: Record<string, string[]> = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['processing', 'cancelled'],
  processing: ['shipped', 'cancelled'],
  shipped: ['out_for_delivery', 'delivered', 'returned'],
  out_for_delivery: ['delivered', 'returned'],
  delivered: ['returned'],
  cancelled: [],
  returned: [],
};

/** Button label for moving an order INTO a status */
export const ACTION: Record<string, string> = {
  confirmed: 'Confirm order', processing: 'Start packing', shipped: 'Mark shipped', out_for_delivery: 'Out for delivery',
  delivered: 'Mark delivered', cancelled: 'Cancel order', returned: 'Mark returned',
};

export const LABEL: Record<string, string> = {
  pending: 'Order placed', confirmed: 'Confirmed', processing: 'Packing', shipped: 'Shipped', out_for_delivery: 'Out for delivery',
  delivered: 'Delivered', cancelled: 'Cancelled', returned: 'Returned',
};

/** Happy-path steps shown on the customer timeline */
export const STEPS = ['pending', 'confirmed', 'processing', 'shipped', 'out_for_delivery', 'delivered'] as const;
export const isTerminalBad = (s: string) => s === 'cancelled' || s === 'returned';

export const formatDateTime = (d: string | Date) =>
  new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }).format(new Date(d));

export const STATUS_TONE: Record<string, string> = { pending: 'bg-warning/15 text-warning', confirmed: 'bg-info/15 text-info', processing: 'bg-info/15 text-info', shipped: 'bg-primary/15 text-primary', out_for_delivery: 'bg-primary/15 text-primary', delivered: 'bg-success/15 text-success', cancelled: 'bg-destructive/15 text-destructive', returned: 'bg-muted text-muted-foreground' };

/** Group the customer's orders by checkout; orders placed before parcels existed form a group of one. */
export const groupByCheckout = <T extends { _id: string; checkoutId?: string; createdAt: string }>(orders: T[]) => {
  const map = new Map<string, T[]>();
  for (const o of orders) map.set(o.checkoutId ?? o._id, [...(map.get(o.checkoutId ?? o._id) ?? []), o]);
  return [...map.entries()]
    .map(([key, parcels]) => ({ key, parcels: parcels.sort((a, b) => ((a as any).parcelIndex ?? 1) - ((b as any).parcelIndex ?? 1)), createdAt: parcels[0].createdAt }))
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
};
