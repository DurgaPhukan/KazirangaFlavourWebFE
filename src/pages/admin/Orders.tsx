import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { adminApi, vendorApi, type DashOrder } from '@/api/dashboard';
import { DataTable, PageTitle, Pager, Pill, when } from '@/components/common/Dash';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ACTION, LABEL, NEXT, formatDateTime } from '@/lib/orders';
import { formatINR, getErrorMessage } from '@/lib/format';
import { cn } from '@/lib/utils';

export const pagesOf = (p?: { pages?: number; totalPages?: number }) => p?.pages ?? p?.totalPages;
const input = 'h-10 w-full rounded-lg border border-input bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring/30';

function OrderDialog({ order, kind, onClose }: { order: DashOrder; kind: 'admin' | 'vendor'; onClose: () => void }) {
  const api = kind === 'admin' ? adminApi : vendorApi;
  const qc = useQueryClient();
  const [ship, setShip] = useState({ courier: '', trackingNumber: '', estimatedDelivery: '' });
  const [asking, setAsking] = useState<string | null>(null);
  const set = useMutation({
    mutationFn: ({ status, extra }: { status: string; extra?: object }) => api.setOrderStatus(order._id, status, extra),
    onSuccess: () => { toast.success('Order updated — customer notified'); setAsking(null); qc.invalidateQueries({ queryKey: [kind] }); },
    onError: (e) => toast.error(getErrorMessage(e)),
  });
  const next = NEXT[order.status] ?? [];
  const customer = typeof order.customerId === 'object' ? order.customerId : undefined;
  const a = order.shippingAddress;
  const go = (st: string) => { if (st === 'shipped') setAsking('shipped'); else if (st !== 'cancelled' || confirm('Cancel this order? Stock will be restored.')) set.mutate({ status: st }); };

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogHeader><DialogTitle className="flex items-center gap-3">{order.orderId}<Pill>{order.status}</Pill></DialogTitle>{(order.parcelCount ?? 1) > 1 && <p className="text-sm text-muted-foreground">Parcel {order.parcelIndex} of {order.parcelCount} — the customer's other items are fulfilled separately by other sellers.</p>}</DialogHeader>
        <div className="grid gap-4 text-sm sm:grid-cols-2">
          <div className="rounded-xl bg-muted/60 p-4"><p className="font-semibold">Customer</p><p>{customer?.firstName} {customer?.lastName}</p><p className="text-muted-foreground">{customer?.email}</p></div>
          <div className="rounded-xl bg-muted/60 p-4"><p className="font-semibold">Deliver to</p><p>{a.name} · {a.phoneNumber}</p><p className="text-muted-foreground">{a.addressLine1}{a.addressLine2 ? `, ${a.addressLine2}` : ''}, {a.city}, {a.state} {a.postalCode}</p></div>
        </div>
        <ul className="divide-y divide-border rounded-xl border border-border text-sm">
          {order.items.map((i, k) => <li key={k} className="flex justify-between p-3"><span>{i.quantity} × {i.name}</span><b>{formatINR(i.price * i.quantity)}</b></li>)}
          <li className="flex justify-between bg-muted/40 p-3 font-bold"><span>Total · {order.paymentMethod.toUpperCase()} · <Pill>{order.paymentStatus}</Pill></span><span>{formatINR(order.finalPrice ?? order.totalAmount)}</span></li>
        </ul>
        {(order.trackingNumber || order.courier) && <p className="text-sm">Courier <b>{order.courier || '—'}</b> · Tracking <b>{order.trackingNumber || '—'}</b>{order.estimatedDelivery && <> · ETA <b>{when(order.estimatedDelivery)}</b></>}</p>}

        {asking === 'shipped' ? (
          <form onSubmit={(e) => { e.preventDefault(); set.mutate({ status: 'shipped', extra: { courier: ship.courier || undefined, trackingNumber: ship.trackingNumber || undefined, estimatedDelivery: ship.estimatedDelivery ? new Date(ship.estimatedDelivery).toISOString() : undefined } }); }} className="space-y-3 rounded-xl border border-border p-4">
            <p className="font-semibold">Shipping details (shown to the customer)</p>
            <div className="grid gap-3 sm:grid-cols-3">
              <input placeholder="Courier (e.g. Delhivery)" className={input} value={ship.courier} onChange={(e) => setShip({ ...ship, courier: e.target.value })} />
              <input placeholder="Tracking number" className={input} value={ship.trackingNumber} onChange={(e) => setShip({ ...ship, trackingNumber: e.target.value })} />
              <input type="date" aria-label="Estimated delivery" className={input} value={ship.estimatedDelivery} onChange={(e) => setShip({ ...ship, estimatedDelivery: e.target.value })} />
            </div>
            <div className="flex gap-2"><button disabled={set.isPending} className="h-10 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground disabled:opacity-60">Mark as shipped</button><button type="button" onClick={() => setAsking(null)} className="px-3 text-sm">Back</button></div>
          </form>
        ) : next.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {next.map((st, i) => (
              <button key={st} disabled={set.isPending} onClick={() => go(st)} className={cn('h-10 rounded-lg px-5 text-sm font-semibold disabled:opacity-60', st === 'cancelled' || st === 'returned' ? 'border border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground' : i === 0 ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'border border-border hover:bg-muted')}>{ACTION[st]}</button>))}
          </div>)}

        <div><p className="mb-2 text-sm font-semibold">History</p>
          <ol className="space-y-2 border-l-2 border-border pl-4 text-sm">
            {[...(order.statusHistory ?? [])].reverse().map((h, i) => <li key={i}><b>{LABEL[h.status] ?? h.status}</b> <span className="text-muted-foreground">· {formatDateTime(h.at)}{h.byRole ? ` · by ${h.byRole}` : ''}</span></li>)}
          </ol>
        </div>
      </DialogContent>
    </Dialog>
  );
}

const FILTERS = ['all', 'pending', 'confirmed', 'processing', 'shipped', 'out_for_delivery', 'delivered', 'cancelled'];

export default function Orders({ kind = 'admin' }: { kind?: 'admin' | 'vendor' }) {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState('all');
  const [openId, setOpenId] = useState<string | null>(null);
  const [q, setQ] = useState('');
  const [dq, setDq] = useState('');
  useEffect(() => { const t = setTimeout(() => { setDq(q.trim()); setPage(1); }, 300); return () => clearTimeout(t); }, [q]);
  const server = kind === 'admin' ? { status: filter === 'all' ? undefined : filter, search: dq || undefined } : {};
  const { data, isLoading } = useQuery({ queryKey: [kind, 'orders', page, server], queryFn: () => (kind === 'admin' ? adminApi.orders(page, server) : vendorApi.orders(page)) });
  const rows = (data?.orders ?? []).filter((o) => kind === 'admin' || filter === 'all' || o.status === filter);
  const open = data?.orders.find((o) => o._id === openId);
  const pending = (data?.orders ?? []).filter((o) => o.status === 'pending').length;

  return (
    <>
      <PageTitle title="Orders" sub={`${kind === 'vendor' ? 'Orders containing your products' : 'All customer orders'} · updates live`} action={pending > 0 ? <span className="rounded-full bg-accent px-3 py-1 text-sm font-bold text-accent-foreground">{pending} awaiting confirmation</span> : undefined} />
      {kind === 'admin' && <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by order ID, customer name or email…" aria-label="Search orders" className="mb-3 h-10 w-full max-w-md rounded-lg border border-input bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring/30" />}
      <div className="mb-4 flex flex-wrap gap-2">{FILTERS.map((f) => <button key={f} onClick={() => { setFilter(f); setPage(1); }} className={cn('rounded-full border px-3.5 py-1.5 text-xs font-semibold capitalize transition', filter === f ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card hover:bg-muted')}>{f === 'all' ? 'All' : LABEL[f]}</button>)}</div>
      <DataTable rows={rows} loading={isLoading} empty="No orders here." cols={[
        { h: 'Order', cell: (o) => <button onClick={() => setOpenId(o._id)} className="text-left"><p className="font-semibold hover:text-primary">{o.orderId}</p><p className="text-xs text-muted-foreground">{when(o.createdAt)}{(o.parcelCount ?? 1) > 1 ? ` · parcel ${o.parcelIndex}/${o.parcelCount}` : ''}</p></button> },
        { h: 'Customer', cell: (o) => typeof o.customerId === 'object' ? <><p>{o.customerId?.firstName} {o.customerId?.lastName}</p><p className="text-xs text-muted-foreground">{o.shippingAddress?.city}</p></> : <span className="text-muted-foreground">{o.shippingAddress?.city}</span> },
        { h: 'Items', cell: (o) => <span className="line-clamp-2 max-w-56 text-muted-foreground">{o.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}</span> },
        { h: 'Total', cell: (o) => <b>{formatINR(o.finalPrice ?? o.totalAmount)}</b> },
        { h: 'Payment', cell: (o) => <Pill>{o.paymentStatus}</Pill> },
        { h: 'Status', cell: (o) => <Pill>{o.status}</Pill> },
        { h: '', className: 'text-right', cell: (o) => { const n = NEXT[o.status]?.[0]; return <span className="inline-flex gap-2">{n && <button onClick={() => setOpenId(o._id)} className="h-8 rounded-lg bg-primary px-3 text-xs font-semibold text-primary-foreground hover:bg-primary/90">{ACTION[n]}</button>}<button onClick={() => setOpenId(o._id)} className="h-8 rounded-lg border border-border px-3 text-xs font-semibold hover:bg-muted">Details</button></span>; } },
      ]} />
      <Pager page={page} pages={pagesOf(data?.pagination)} onPage={setPage} />
      {open && <OrderDialog key={open._id + open.status} order={open} kind={kind} onClose={() => setOpenId(null)} />}
    </>
  );
}
