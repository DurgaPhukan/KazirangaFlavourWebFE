import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Bike, Check, Package, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import { catalogApi, orderApi } from '@/api/services';
import { Container, EmptyState } from '@/components/common/Section';
import { FALLBACK_IMAGE, formatDate, formatINR, getErrorMessage } from '@/lib/format';
import { cn } from '@/lib/utils';
import { LABEL, STEPS, formatDateTime, isTerminalBad } from '@/lib/orders';
import type { ApiOrderItem } from '@/types/api';

const pid = (i: ApiOrderItem) => (typeof i.productId === 'string' ? i.productId : i.productId._id);

function ReviewBox({ item }: { item: ApiOrderItem }) {
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ rating: 5, title: '', comment: '' });
  const qc = useQueryClient();
  const send = useMutation({
    mutationFn: () => catalogApi.addReview(pid(item), f),
    onSuccess: () => { toast.success('Thanks for your review!'); setOpen(false); qc.invalidateQueries({ queryKey: ['reviews'] }); qc.invalidateQueries({ queryKey: ['product'] }); },
    onError: (e) => toast.error(getErrorMessage(e, 'Could not submit review')),
  });
  if (!open) return <button onClick={() => setOpen(true)} className="mt-2 text-sm font-semibold text-primary hover:underline">Write a review</button>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); send.mutate(); }} className="mt-3 space-y-3 rounded-xl bg-muted/60 p-4">
      <div className="flex gap-1">{[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} onClick={() => setF({ ...f, rating: n })} aria-label={`${n} stars`}><Star className={cn('h-6 w-6', n <= f.rating ? 'fill-gold text-gold' : 'text-border')} /></button>)}</div>
      <input required minLength={3} placeholder="Headline" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} className="h-10 w-full rounded-lg border border-input bg-card px-3 text-sm" />
      <textarea required minLength={10} rows={3} placeholder="Tell others what you thought (min 10 characters)" value={f.comment} onChange={(e) => setF({ ...f, comment: e.target.value })} className="w-full rounded-lg border border-input bg-card px-3 py-2 text-sm" />
      <div className="flex gap-2"><button disabled={send.isPending} className="h-9 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:opacity-60">Submit</button><button type="button" onClick={() => setOpen(false)} className="h-9 px-3 text-sm">Cancel</button></div>
    </form>
  );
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

  return (
    <Container className="max-w-4xl py-10">
      <Link to="/orders" className="text-sm font-medium text-muted-foreground hover:text-foreground">← All orders</Link>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-3xl font-semibold sm:text-4xl">Order {o.orderId}</h1><p className="text-sm text-muted-foreground">Placed on {formatDate(o.createdAt)}</p></div>
        {canCancel && <button disabled={cancel.isPending} onClick={() => confirm('Cancel this order?') && cancel.mutate()} className="h-10 rounded-lg border border-destructive px-4 text-sm font-semibold text-destructive hover:bg-destructive hover:text-destructive-foreground disabled:opacity-60">Cancel order</button>}
      </div>

      <section className="mt-6 rounded-2xl border border-border bg-card p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-semibold">Order progress</h2>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-success/15 px-3 py-1 text-xs font-bold text-success"><span className="h-2 w-2 animate-pulse rounded-full bg-success" />Live</span>
        </div>
        {o.status === 'out_for_delivery' && <div className="mb-5 flex items-center gap-3 rounded-xl bg-primary/10 p-4 text-sm font-medium text-primary"><Bike className="h-5 w-5" />Your order is out for delivery — keep your phone handy{o.paymentMethod === 'cod' ? ` and ${formatINR(o.finalPrice ?? o.totalAmount)} ready to pay` : ''}.</div>}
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
            <h2 className="font-display text-lg font-semibold">Payment</h2>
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
