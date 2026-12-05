import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Banknote, CreditCard, Lock, Smartphone } from 'lucide-react';
import { orderApi, userApi } from '@/api/services';
import { useCartSync } from '@/hooks/useCartSync';
import type { ApiAddress } from '@/types/api';
import { useAuth, useCart } from '@/hooks';
import { clearCart } from '@/store/slices/cartSlice';
import { Container } from '@/components/common/Section';
import { formatINR, getErrorMessage } from '@/lib/format';
import { cn } from '@/lib/utils';

const field = 'h-11 w-full rounded-lg border border-input bg-card px-3.5 text-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/30';
const STATES = ['Assam', 'Arunachal Pradesh', 'Delhi', 'Karnataka', 'Maharashtra', 'Meghalaya', 'Nagaland', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal', 'Other'];

export default function Checkout() {
  const { items, subtotal, shipping, tax, total, dispatch } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { blocked } = useCartSync();
  const { data: saved } = useQuery({ queryKey: ['addresses'], queryFn: userApi.addresses });
  const [saveIt, setSaveIt] = useState(true);
  const [picked, setPicked] = useState<string>('');
  const [f, setF] = useState({ name: user ? `${user.firstName} ${user.lastName}` : '', phoneNumber: user?.phoneNumber || '', addressLine1: '', addressLine2: '', city: '', state: 'Assam', postalCode: '' });
  const [method, setMethod] = useState<'cod' | 'upi'>('cod');
  const [notes, setNotes] = useState('');
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  const place = useMutation({
    mutationFn: orderApi.create,
    onSuccess: ({ order, checkoutId, orders }) => { dispatch(clearCart()); qc.invalidateQueries({ queryKey: ['orders'] }); navigate(`/order-success/${orders.length > 1 ? checkoutId : order._id}`, { replace: true }); },
    onError: (e) => toast.error(getErrorMessage(e, 'Could not place order')),
  });

  if (items.length === 0 && !place.isSuccess) return <Navigate to="/cart" replace />;

  const pickSaved = (a: ApiAddress) => {
    setPicked(a.id || '');
    setF({ name: a.name || '', phoneNumber: a.phoneNumber || '', addressLine1: a.addressLine1, addressLine2: a.addressLine2 || '', city: a.city, state: a.state, postalCode: a.postalCode });
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (blocked) return toast.error('Remove unavailable items from your cart first');
    if (!/^\d{10}$/.test(f.phoneNumber)) return toast.error('Enter a valid 10-digit phone number');
    if (!/^\d{6}$/.test(f.postalCode)) return toast.error('Enter a valid 6-digit PIN code');
    if (saveIt && !picked) userApi.addAddress({ ...f, country: 'India', type: 'home', isDefault: !saved?.length } as ApiAddress).then(() => qc.invalidateQueries({ queryKey: ['addresses'] })).catch(() => undefined);
    place.mutate({ items: items.map((i) => ({ productId: i.productId, quantity: i.quantity, price: i.price })), shippingAddress: { ...f, country: 'India' }, paymentMethod: method, notes: notes || undefined });
  };

  return (
    <Container className="py-10">
      <h1 className="mb-8 text-4xl font-semibold">Checkout</h1>
      <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1fr_400px]">
        <div className="space-y-8">
          <section className="rounded-2xl border border-border bg-card p-6">
            <h2 className="mb-5 font-display text-xl font-semibold">Delivery address</h2>
            {!!saved?.length && (
              <div className="mb-5 grid gap-3 sm:grid-cols-2">
                {saved.map((a) => (
                  <button type="button" key={a.id} onClick={() => pickSaved(a)} className={cn('rounded-xl border-2 p-3 text-left text-sm transition', picked === a.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50')}>
                    <span className="font-semibold">{a.name}</span>{a.isDefault && <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold uppercase">Default</span>}
                    <span className="block text-muted-foreground">{a.addressLine1}, {a.city} {a.postalCode}</span>
                  </button>))}
                <button type="button" onClick={() => { setPicked(''); setF({ ...f, addressLine1: '', addressLine2: '', city: '', postalCode: '' }); }} className="rounded-xl border-2 border-dashed border-border p-3 text-sm font-medium text-muted-foreground hover:border-primary/50">+ Use a new address</button>
              </div>)}
            <div className="grid gap-4 sm:grid-cols-2">
              <input required placeholder="Full name" className={field} value={f.name} onChange={set('name')} />
              <input required placeholder="Phone (10 digits)" inputMode="numeric" maxLength={10} className={field} value={f.phoneNumber} onChange={set('phoneNumber')} />
              <input required placeholder="House no., street, area" className={cn(field, 'sm:col-span-2')} value={f.addressLine1} onChange={set('addressLine1')} />
              <input placeholder="Landmark / apartment (optional)" className={cn(field, 'sm:col-span-2')} value={f.addressLine2} onChange={set('addressLine2')} />
              <input required placeholder="City" className={field} value={f.city} onChange={set('city')} />
              <input required placeholder="PIN code" inputMode="numeric" maxLength={6} className={field} value={f.postalCode} onChange={set('postalCode')} />
              <select className={cn(field, 'sm:col-span-2')} value={f.state} onChange={set('state')} aria-label="State">{STATES.map((s) => <option key={s}>{s}</option>)}</select>
            </div>
            {!picked && <label className="mt-4 flex items-center gap-2 text-sm"><input type="checkbox" checked={saveIt} onChange={(e) => setSaveIt(e.target.checked)} className="h-4 w-4 accent-[rgb(var(--primary))]" />Save this address for next time</label>}
          </section>
          <section className="rounded-2xl border border-border bg-card p-6">
            <h2 className="mb-5 font-display text-xl font-semibold">Payment</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {([['cod', 'Cash on delivery', 'Pay when it arrives', Banknote], ['upi', 'UPI / Online', 'Coming soon', Smartphone]] as const).map(([v, t, s, Icon]) => (
                <button type="button" key={v} disabled={v === 'upi'} onClick={() => setMethod(v)} className={cn('flex items-center gap-3 rounded-xl border-2 p-4 text-left transition disabled:cursor-not-allowed disabled:opacity-50', method === v ? 'border-primary bg-primary/5' : 'border-border')}>
                  <Icon className="h-6 w-6 text-primary" /><span><span className="block font-semibold">{t}</span><span className="text-xs text-muted-foreground">{s}</span></span>
                </button>
              ))}
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground"><CreditCard className="h-3.5 w-3.5" />Online payments will be enabled shortly.</p>
            <textarea placeholder="Order notes (optional)" rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} className={cn(field, 'mt-5 h-auto py-3')} />
          </section>
        </div>
        <aside className="h-fit rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-32">
          <h2 className="font-display text-xl font-semibold">Your order</h2>
          <ul className="mt-5 max-h-64 space-y-4 overflow-y-auto">
            {items.map((i) => <li key={i.productId} className="flex gap-3"><img src={i.image} alt="" className="h-14 w-14 rounded-lg object-cover" /><div className="flex-1 text-sm"><p className="line-clamp-1 font-medium">{i.name}</p><p className="text-muted-foreground">Qty {i.quantity}</p></div><span className="text-sm font-semibold">{formatINR(i.price * i.quantity)}</span></li>)}
          </ul>
          <dl className="mt-5 space-y-2.5 border-t border-border pt-5 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{formatINR(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd>{shipping ? formatINR(shipping) : 'Free'}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">GST (5%)</dt><dd>{formatINR(tax)}</dd></div>
            <div className="flex justify-between border-t border-border pt-3 text-lg font-bold"><dt>Total</dt><dd>{formatINR(total)}</dd></div>
          </dl>
          <button disabled={place.isPending || blocked} className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"><Lock className="h-4 w-4" />{place.isPending ? 'Placing order…' : `Place order · ${formatINR(total)}`}</button>
          <p className="mt-3 text-center text-xs text-muted-foreground">Prices and stock are verified by our servers when you order. <Link to="/cart" className="underline">Edit cart</Link></p>
        </aside>
      </form>
    </Container>
  );
}
