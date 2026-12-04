import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { orderApi } from '@/api/services';
import { Container, EmptyState } from '@/components/common/Section';
import { formatDate, formatINR } from '@/lib/format';
import { cn } from '@/lib/utils';

const tone: Record<string, string> = { pending: 'bg-warning/15 text-warning', confirmed: 'bg-info/15 text-info', processing: 'bg-info/15 text-info', shipped: 'bg-primary/15 text-primary', out_for_delivery: 'bg-primary/15 text-primary', delivered: 'bg-success/15 text-success', cancelled: 'bg-destructive/15 text-destructive', returned: 'bg-muted text-muted-foreground' };

export default function Orders() {
  const { data, isLoading, isError } = useQuery({ queryKey: ['orders'], queryFn: orderApi.list });
  return (
    <Container className="py-10">
      <h1 className="mb-8 text-4xl font-semibold">My orders</h1>
      {isLoading ? <div className="space-y-4">{[1, 2].map((i) => <div key={i} className="h-40 animate-pulse rounded-2xl bg-muted" />)}</div>
        : isError ? <EmptyState title="Couldn't load your orders" />
        : !data?.length ? <EmptyState title="No orders yet" text="When you place an order it will show up here." action={<Link to="/products" className="font-semibold text-primary underline">Start shopping</Link>} />
        : <div className="space-y-5">{data.map((o) => (
          <div key={o._id} className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/50 px-5 py-3 text-sm">
              <div><Link to={`/orders/${o._id}`} className="font-semibold hover:text-primary">{o.orderId}</Link><p className="text-muted-foreground">{formatDate(o.createdAt)}</p></div>
              <span className={cn('rounded-full px-3 py-1 text-xs font-bold capitalize', tone[o.status] || 'bg-muted')}>{o.status.replace(/_/g, ' ')}</span>
              <p className="font-bold">{formatINR(o.finalPrice ?? o.totalAmount)}</p>
            </div>
            <ul className="divide-y divide-border">{o.items.map((i, k) => (
              <li key={k} className="flex items-center gap-4 px-5 py-4">
                {i.image && <img src={i.image} alt="" className="h-14 w-14 rounded-lg object-cover" />}
                <div className="flex-1 text-sm"><p className="font-medium">{i.name}</p><p className="text-muted-foreground">Qty {i.quantity} · {formatINR(i.price)}</p></div>
              </li>))}</ul>
            <div className="flex items-center justify-between border-t border-border px-5 py-3 text-sm"><span className="text-muted-foreground">{o.trackingNumber ? <>Tracking: <b className="text-foreground">{o.trackingNumber}</b></> : ' '}</span><Link to={`/orders/${o._id}`} className="font-semibold text-primary hover:underline">View details →</Link></div>
          </div>))}</div>}
    </Container>
  );
}
