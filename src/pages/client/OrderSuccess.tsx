import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { CheckCircle2, PackageOpen } from 'lucide-react';
import { orderApi } from '@/api/services';
import { Container } from '@/components/common/Section';
import { formatINR } from '@/lib/format';
import { LABEL, STATUS_TONE } from '@/lib/orders';
import { cn } from '@/lib/utils';

export default function OrderSuccess() {
  const { id = '' } = useParams();
  // `id` is a checkout id (several sellers) or a single order id; the group endpoint accepts both
  const { data } = useQuery({ queryKey: ['order', 'group', id], queryFn: () => orderApi.group(id) });
  const parcels = data?.orders ?? [];
  const multi = parcels.length > 1;
  const first = parcels[0];
  const grand = parcels.reduce((s, o) => s + (o.finalPrice ?? o.totalAmount), 0);

  return (
    <Container className="max-w-2xl py-12 text-center sm:py-20">
      <CheckCircle2 className="mx-auto h-16 w-16 text-success sm:h-20 sm:w-20" />
      <h1 className="mt-6 text-3xl font-semibold sm:text-5xl">Thank you — order placed!</h1>
      {first ? (
        <>
          <p className="mt-3 text-muted-foreground">
            {multi
              ? <>Your items come from <b className="text-foreground">{parcels.length} different sellers</b>, so each seller confirms, packs and ships their own parcel. Every parcel has its own tracking and may arrive on a different day.</>
              : <>Order <b className="text-foreground">{first.orderId}</b> is placed. The seller will confirm it shortly — your order tracker updates live, no refresh needed.</>}
          </p>
          <div className="mt-8 space-y-4 text-left">
            {parcels.map((o) => (
              <div key={o._id} className="rounded-2xl border border-border bg-card p-4 text-sm sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="flex items-center gap-2 font-semibold">
                    {multi && <PackageOpen className="h-4 w-4 text-primary" />}
                    {multi ? `Parcel ${o.parcelIndex} of ${o.parcelCount}` : 'Your order'}{o.sellerName && <span className="font-normal text-muted-foreground">· sold by {o.sellerName}</span>}
                  </p>
                  <span className={cn('rounded-full px-2.5 py-1 text-xs font-bold', STATUS_TONE[o.status])}>{LABEL[o.status] ?? o.status}</span>
                </div>
                <ul className="mt-3 space-y-1">{o.items.map((i, k) => <li key={k} className="flex justify-between gap-3"><span>{i.quantity} × {i.name}</span><span className="shrink-0">{formatINR(i.price * i.quantity)}</span></li>)}</ul>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                  <span className="text-muted-foreground">{o.orderId} · {formatINR(o.finalPrice ?? o.totalAmount)} incl. shipping &amp; GST</span>
                  <Link to={`/orders/${o._id}`} className="font-semibold text-primary hover:underline">Track {multi ? 'this parcel' : 'order'} →</Link>
                </div>
              </div>))}
            <p className="flex justify-between rounded-2xl bg-muted/60 px-5 py-4 text-base font-bold"><span>Total ({first.paymentMethod === 'cod' ? 'pay on delivery, parcel by parcel' : first.paymentMethod})</span><span>{formatINR(grand)}</span></p>
            <p className="text-center text-muted-foreground">Delivering to {first.shippingAddress.name}, {first.shippingAddress.city} {first.shippingAddress.postalCode}</p>
          </div>
        </>) : <p className="mt-3 text-muted-foreground">Your order is confirmed.</p>}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/orders" className="inline-flex h-12 items-center rounded-lg bg-primary px-7 font-semibold text-primary-foreground">{multi ? 'Track all parcels' : 'My orders'}</Link>
        <Link to="/products" className="inline-flex h-12 items-center rounded-lg border border-border px-7 font-semibold hover:bg-muted">Keep shopping</Link>
      </div>
    </Container>
  );
}
