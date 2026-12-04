import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowRight, Truck } from 'lucide-react';
import { useAuth, useCart } from '@/hooks';
import { useCartSync } from '@/hooks/useCartSync';
import { removeFromCart, setQuantity } from '@/store/slices/cartSlice';
import { Container, EmptyState } from '@/components/common/Section';
import { FREE_SHIPPING_THRESHOLD, formatINR } from '@/lib/format';

export default function Cart() {
  const { items, subtotal, shipping, tax, total, savings, dispatch } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { blocked } = useCartSync();

  if (items.length === 0) return <EmptyState title="Your cart is empty" text="Looks like you haven't added anything yet." action={<Link to="/products" className="inline-flex h-11 items-center rounded-lg bg-primary px-6 font-semibold text-primary-foreground">Browse products</Link>} />;
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;

  return (
    <Container className="py-10">
      <h1 className="mb-8 text-4xl font-semibold">Your cart</h1>
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          <div className="flex items-center gap-3 rounded-2xl bg-muted/70 p-4 text-sm"><Truck className="h-5 w-5 text-primary" />
            {remaining > 0 ? <span>Add <b>{formatINR(remaining)}</b> more for free shipping</span> : <span className="font-semibold text-success">You've unlocked free shipping 🎉</span>}
          </div>
          {items.map((i) => (
            <div key={i.productId} className="flex gap-4 rounded-2xl border border-border bg-card p-4">
              <Link to={`/products/${i.productId}`}><img src={i.image} alt={i.name} className="h-24 w-24 rounded-xl object-cover sm:h-28 sm:w-28" /></Link>
              <div className="flex flex-1 flex-col">
                <div className="flex justify-between gap-3">
                  <Link to={`/products/${i.productId}`} className="font-display text-lg font-semibold leading-snug hover:text-primary">{i.name}</Link>
                  <button onClick={() => dispatch(removeFromCart(i.productId))} aria-label="Remove" className="text-muted-foreground hover:text-destructive"><Trash2 className="h-5 w-5" /></button>
                </div>
                {i.unit && <p className="text-xs text-muted-foreground">{i.unit}</p>}
                {i.issue === 'unavailable' ? <p className="mt-1 text-xs font-semibold text-destructive">No longer available — please remove</p>
                  : i.stock <= 0 ? <p className="mt-1 text-xs font-semibold text-destructive">Out of stock — please remove</p>
                  : i.stock <= 5 ? <p className="mt-1 text-xs font-semibold text-warning">Only {i.stock} left</p> : null}
                <div className="mt-auto flex items-end justify-between pt-3">
                  <div className="inline-flex h-10 items-center rounded-lg border border-border">
                    <button className="grid h-10 w-10 place-items-center" onClick={() => dispatch(setQuantity({ productId: i.productId, quantity: i.quantity - 1 }))} aria-label="Decrease"><Minus className="h-4 w-4" /></button>
                    <span className="w-8 text-center text-sm font-semibold">{i.quantity}</span>
                    <button className="grid h-10 w-10 place-items-center" onClick={() => dispatch(setQuantity({ productId: i.productId, quantity: i.quantity + 1 }))} aria-label="Increase"><Plus className="h-4 w-4" /></button>
                  </div>
                  <span className="text-lg font-bold">{formatINR(i.price * i.quantity)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <aside className="h-fit rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-32">
          <h2 className="font-display text-xl font-semibold">Order summary</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{formatINR(subtotal)}</dd></div>
            {savings > 0 && <div className="flex justify-between text-success"><dt>You save</dt><dd>{formatINR(savings)}</dd></div>}
            <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd>{shipping ? formatINR(shipping) : 'Free'}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">GST (5%)</dt><dd>{formatINR(tax)}</dd></div>
            <div className="flex justify-between border-t border-border pt-4 text-lg font-bold"><dt>Total</dt><dd>{formatINR(total)}</dd></div>
          </dl>
          <button disabled={blocked} onClick={() => navigate(isAuthenticated ? '/checkout' : '/login?next=/checkout')} className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50">Checkout <ArrowRight className="h-4 w-4" /></button>
          {blocked && <p className="mt-3 text-center text-xs text-destructive">Remove unavailable items to continue.</p>}
          {!isAuthenticated && !blocked && <p className="mt-3 text-center text-xs text-muted-foreground">You'll sign in or create an account at the next step. Your cart is saved.</p>}
          <Link to="/products" className="mt-3 block text-center text-sm font-medium text-muted-foreground hover:text-foreground">Continue shopping</Link>
        </aside>
      </div>
    </Container>
  );
}
