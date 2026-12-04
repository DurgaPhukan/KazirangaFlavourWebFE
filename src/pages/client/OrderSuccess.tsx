import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { CheckCircle2 } from 'lucide-react';
import { orderApi } from '@/api/services';
import { Container } from '@/components/common/Section';
import { formatINR } from '@/lib/format';

export default function OrderSuccess() {
  const { id = '' } = useParams();
  const { data: o } = useQuery({ queryKey: ['order', id], queryFn: () => orderApi.get(id) });
  return (
    <Container className="max-w-xl py-20 text-center">
      <CheckCircle2 className="mx-auto h-20 w-20 text-success" />
      <h1 className="mt-6 text-4xl font-semibold sm:text-5xl">Thank you — order placed!</h1>
      {o ? (
        <>
          <p className="mt-3 text-muted-foreground">Order <b className="text-foreground">{o.orderId}</b> is placed. The seller will confirm it shortly — this page and your order tracker update live, no refresh needed.</p>
          <div className="mt-8 rounded-2xl border border-border bg-card p-5 text-left text-sm">
            <ul className="space-y-1">{o.items.map((i, k) => <li key={k} className="flex justify-between"><span>{i.quantity} × {i.name}</span><span>{formatINR(i.price * i.quantity)}</span></li>)}</ul>
            <p className="mt-3 flex justify-between border-t border-border pt-3 text-base font-bold"><span>Total ({o.paymentMethod === 'cod' ? 'pay on delivery' : o.paymentMethod})</span><span>{formatINR(o.finalPrice ?? o.totalAmount)}</span></p>
            <p className="mt-3 text-muted-foreground">Delivering to {o.shippingAddress.name}, {o.shippingAddress.city} {o.shippingAddress.postalCode}</p>
          </div>
        </>) : <p className="mt-3 text-muted-foreground">Your order is confirmed.</p>}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to={`/orders/${id}`} className="inline-flex h-12 items-center rounded-lg bg-primary px-7 font-semibold text-primary-foreground">Track order</Link>
        <Link to="/products" className="inline-flex h-12 items-center rounded-lg border border-border px-7 font-semibold hover:bg-muted">Keep shopping</Link>
      </div>
    </Container>
  );
}
