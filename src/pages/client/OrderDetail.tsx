import { Link, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Bike, Check, Package } from 'lucide-react';
import toast from 'react-hot-toast';
import { orderApi } from '@/api/services';
import { Container, EmptyState } from '@/components/common/Section';
import { FALLBACK_IMAGE, formatDate, formatINR, getErrorMessage } from '@/lib/format';
import { cn } from '@/lib/utils';
import { LABEL, STATUS_TONE, STEPS, formatDateTime, isTerminalBad } from '@/lib/orders';
import type { ApiOrderItem } from '@/types/api';

const pid = (i: ApiOrderItem) => (typeof i.productId === 'string' ? i.productId : i.productId._id);

function ReviewBox({ item }: { item: ApiOrderItem }) {
  return <Link to={`/products/${pid(item)}#reviews`} className="mt-2 inline-block text-sm font-semibold text-primary hover:underline">Rate &amp; review this product</Link>;
}

export default function OrderDetail() {
  const { id = '' } = useParams();
  const qc = useQueryClient();
  const { data: o, isLoading, isError } = useQuery({ queryKey: ['order', id], queryFn: () => orderApi.get(id) });
  const cancel = useMutation({
    mutationFn: () => orderApi.cancel(id),
    onSuccess: () => { toast.success('Order cancelled'); qc.invalidateQueries({ queryKey: ['order', id] }); qc.invalidateQueries({ queryKey: ['orders'] }); },
    onError: (e) => toast.error(getErrorMessage(e)),
  });
  if (isLoading) return <Container className="py-12"><div className="h-96 animate-pulse rounded-2xl bg-muted" /></Container>;
  if (isError || !o) return <EmptyState title="Order not found" action={<Link to="/orders" className="font-semibold text-primary underline">Back to my orders</Link>} />;

  const cancelled = o.status === 'cancelled' || o.status === 'returned';
  const canCancel = ['pending', 'confirmed', 'processing'].includes(o.status);
  const hist = o.statusHistory ?? [];
  const a = o.shippingAddress;
  const multi = (o.parcelCount ?? 1) > 1;

  return (
    <Container className="max-w-4xl py-10">
      <Link to="/orders" className="text-sm font-medium text-muted-foreground hover:text-foreground">← All orders</Link>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          {multi && <p className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-accent">Parcel {o.parcelIndex} of {o.parcelCount}{o.sellerName ? ` · sold by ${o.sellerName}` : ''}</p>}
          <h1 className="text-2xl font-semibold sm:text-4xl">Order {o.orderId}</h1><p className="text-sm text-muted-foreground">Placed on {formatDate(o.createdAt)}{!multi && o.sellerName ? ` · sold by ${o.sellerName}` : ''}</p></div>
        {canCancel && <button disabled={cancel.isPending} onClick={() => confirm(multi ? 'Cancel this parcel? Your other parcels are not affected.' : 'Cancel this order?') && cancel.mutate()} className="h-10 rounded-lg border border-destructive px-4 text-sm font-semibold text-destructive hover:bg-destructive hover:text-destructive-foreground disabled:opacity-60">{multi ? 'Cancel this parcel' : 'Cancel order'}</button>}
      </div>

      {multi && o.siblings && o.siblings.length > 0 && (
        <section className="mt-5 rounded-2xl border border-border bg-card p-4 sm:p-5">
          <p className="text-sm"><b>Your order was split into {o.parcelCount} parcels</b> because the items are sold by different sellers. Each parcel is confirmed, shipped and tracked on its own.</p>
          <ul className="mt-3 divide-y divide-border text-sm">
            {o.siblings.map((sb) => (
              <li key={sb._id}><Link to={`/orders/${sb._id}`} className="flex flex-wrap items-center justify-between gap-2 py-2.5 hover:text-primary">
                <span>Parcel {sb.parcelIndex} · {sb.sellerName ?? 'Seller'} <span className="text-muted-foreground">· {sb.itemCount} item{sb.itemCount > 1 ? 's' : ''}</span></span>
                <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-bold', STATUS_TONE[sb.status])}>{LABEL[sb.status] ?? sb.status}</span>
              </Link></li>))}
          </ul>
        </section>)}

      <section className="mt-6 rounded-2xl border border-border bg-card p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-semibold">{multi ? `Parcel ${o.parcelIndex} progress` : 'Order progress'}</h2>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-success/15 px-3 py-1 text-xs font-bold text-success"><span className="h-2 w-2 animate-pulse rounded-full bg-success" />Live</span>
        </div>
        {o.status === 'out_for_delivery' && <div className="mb-5 flex items-center gap-3 rounded-xl bg-primary/10 p-4 text-sm font-medium text-primary"><Bike className="h-5 w-5" />{multi ? 'This parcel is' : 'Your order is'} out for delivery — keep your phone handy{o.paymentMethod === 'cod' ? ` and ${formatINR(o.finalPrice ?? o.totalAmount)} ready to pay` : ''}.</div>}
        <ol>
          {(cancelled ? hist.map((h) => h.status) : [...STEPS]).map((st, i, arr) => {
            const ev = hist.find((h) => h.status === st);
            const done = !!ev; const current = done && i === arr.map((x) => !!hist.find((h) => h.status === x)).lastIndexOf(true);
            const bad = isTerminalBad(st);
            return (
              <li key={st} className="relative flex gap-4 pb-6 last:pb-0">
                {i < arr.length - 1 && <span className={cn('absolute left-[15px] top-8 h-[calc(100%-2rem)] w-0.5', done && !current ? 'bg-primary' : 'bg-border')} />}
                <span className={cn('z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 text-xs font-bold', bad ? 'border-destructive bg-destructive text-destructive-foreground' : done ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card text-muted-foreground', current && !bad && 'ring-4 ring-primary/20')}>{done ? <Check className="h-4 w-4" /> : i + 1}</span>
                <div className="flex-1">
                  <p className={cn('font-semibold', !done && 'text-muted-foreground')}>{LABEL[st]}</p>
                  {ev ? <p className="text-sm text-muted-foreground">{formatDateTime(ev.at)}{ev.note ? ` · ${ev.note}` : ''}</p> : st === 'delivered' && o.estimatedDelivery ? <p className="text-sm text-muted-foreground">Expected by {formatDate(o.estimatedDelivery)}</p> : null}
                </div>
              </li>);
          })}
        </ol>
        {(o.trackingNumber || o.courier) && <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl bg-muted/60 p-4 text-sm"><Package className="h-4 w-4 text-primary" />{o.courier && <>Courier: <b>{o.courier}</b> ·</>} {o.trackingNumber && <>Tracking no: <b className="select-all">{o.trackingNumber}</b></>}</p>}
      </section>

      <div className="mt-6 grid gap-6 md:grid-cols-[1fr_300px]">
        <section className="rounded-2xl border border-border bg-card">
          <ul className="divide-y divide-border">
            {o.items.map((i, k) => (
              <li key={k} className="p-5">
                <div className="flex gap-4">
                  <img src={i.image || FALLBACK_IMAGE} alt="" className="h-16 w-16 rounded-xl object-cover" />
                  <div className="flex-1"><Link to={`/products/${pid(i)}`} className="font-display font-semibold hover:text-primary">{i.name}</Link><p className="text-sm text-muted-foreground">Qty {i.quantity} × {formatINR(i.price)}</p></div>
                  <b>{formatINR(i.price * i.quantity)}</b>
                </div>
                {o.status === 'delivered' && <ReviewBox item={i} />}
              </li>))}
          </ul>
        </section>
        <aside className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-5 text-sm">
            <h2 className="font-display text-lg font-semibold">Delivery address</h2>
            <p className="mt-2 font-medium">{a.name}</p>
            <p className="text-muted-foreground">{a.addressLine1}{a.addressLine2 ? `, ${a.addressLine2}` : ''}<br />{a.city}, {a.state} {a.postalCode}<br />{a.phoneNumber}</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5 text-sm">
            <h2 className="font-display text-lg font-semibold">{multi ? 'Payment for this parcel' : 'Payment'}</h2>
            <dl className="mt-3 space-y-2">
              <div className="flex justify-between"><dt className="text-muted-foreground">Method</dt><dd className="uppercase">{o.paymentMethod}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{formatINR(o.totalAmount)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd>{o.shippingCost ? formatINR(o.shippingCost) : 'Free'}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">GST</dt><dd>{formatINR(o.taxAmount || 0)}</dd></div>
              <div className="flex justify-between border-t border-border pt-2 text-base font-bold"><dt>Total</dt><dd>{formatINR(o.finalPrice ?? o.totalAmount)}</dd></div>
            </dl>
          </div>
        </aside>
      </div>
    </Container>
  );
}
