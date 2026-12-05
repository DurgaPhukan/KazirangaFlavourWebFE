import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { PackageOpen } from 'lucide-react';
import { orderApi } from '@/api/services';
import { Container, EmptyState } from '@/components/common/Section';
import { formatDate, formatINR } from '@/lib/format';
import { LABEL, STATUS_TONE, groupByCheckout } from '@/lib/orders';
import { cn } from '@/lib/utils';

export default function Orders() {
  const { data, isLoading, isError } = useQuery({ queryKey: ['orders'], queryFn: orderApi.list });
  const groups = data ? groupByCheckout(data) : [];
  return (
    <Container className="py-8 sm:py-10">
      <h1 className="mb-6 text-3xl font-semibold sm:mb-8 sm:text-4xl">My orders</h1>
      {isLoading ? <div className="space-y-4">{[1, 2].map((i) => <div key={i} className="h-40 animate-pulse rounded-2xl bg-muted" />)}</div>
        : isError ? <EmptyState title="Couldn't load your orders" />
        : !groups.length ? <EmptyState title="No orders yet" text="When you place an order it will show up here." action={<Link to="/products" className="font-semibold text-primary underline">Start shopping</Link>} />
        : <div className="space-y-6">{groups.map(({ key, parcels, createdAt }) => {
          const multi = parcels.length > 1;
          const grand = parcels.reduce((s, o) => s + (o.finalPrice ?? o.totalAmount), 0);
          return (
            <section key={key} className="overflow-hidden rounded-2xl border border-border bg-card">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/50 px-4 py-3 text-sm sm:px-5">
                <div>
                  <p className="font-semibold">{multi ? `Order placed ${formatDate(createdAt)}` : <Link to={`/orders/${parcels[0]._id}`} className="hover:text-primary">{parcels[0].orderId}</Link>}</p>
                  <p className="text-muted-foreground">{multi ? `${parcels.length} parcels from different sellers · shipped separately` : formatDate(createdAt)}</p>
                </div>
                <p className="font-bold">{formatINR(grand)}</p>
              </div>
              <div className="divide-y divide-border">
                {parcels.map((o) => (
                  <div key={o._id} className="px-4 py-4 sm:px-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                      <p className="flex items-center gap-2 font-semibold">
                        {multi && <PackageOpen className="h-4 w-4 text-primary" />}
                        {multi ? `Parcel ${o.parcelIndex} of ${o.parcelCount}` : LABEL[o.status]}
                        {o.sellerName && <span className="font-normal text-muted-foreground">· {o.sellerName}</span>}
                      </p>
                      <span className={cn('rounded-full px-3 py-1 text-xs font-bold', STATUS_TONE[o.status] || 'bg-muted')}>{LABEL[o.status] ?? o.status}</span>
                    </div>
                    <ul className="mt-3 space-y-3">{o.items.map((i, k) => (
                      <li key={k} className="flex items-center gap-3">
                        {i.image && <img src={i.image} alt="" className="h-12 w-12 shrink-0 rounded-lg object-cover sm:h-14 sm:w-14" />}
                        <div className="min-w-0 flex-1 text-sm"><p className="truncate font-medium">{i.name}</p><p className="text-muted-foreground">Qty {i.quantity} · {formatINR(i.price)}</p></div>
                      </li>))}</ul>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span className="text-muted-foreground">{o.trackingNumber ? <>{o.courier ? `${o.courier} · ` : ''}Tracking: <b className="select-all text-foreground">{o.trackingNumber}</b></> : multi ? o.orderId : ' '}</span>
                      <Link to={`/orders/${o._id}`} className="font-semibold text-primary hover:underline">{multi ? 'Track parcel' : 'View details'} →</Link>
                    </div>
                  </div>))}
              </div>
            </section>);
        })}</div>}
    </Container>
  );
}
