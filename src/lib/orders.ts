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
