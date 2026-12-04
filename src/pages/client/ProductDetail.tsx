import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Heart, Minus, Plus, ShieldCheck, ShoppingBag, Star, Truck, RotateCcw, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { catalogApi } from '@/api/services';
import ProductGrid from '@/components/client/ProductGrid';
import { toCartLine } from '@/components/client/ProductCard';
import { Container, EmptyState, SectionHeading } from '@/components/common/Section';
import { useCart } from '@/hooks';
import { useWishlist } from '@/hooks/useWishlist';
import { addToCart } from '@/store/slices/cartSlice';
import { FALLBACK_IMAGE, formatDate, formatINR, formatWeight } from '@/lib/format';
import { cn } from '@/lib/utils';
import { usePageTitle } from '@/hooks/usePageTitle';
import type { ApiVendorRef } from '@/types/api';

const Stars = ({ value, className = 'h-4 w-4' }: { value: number; className?: string }) => (
  <span className="inline-flex">{[1, 2, 3, 4, 5].map((n) => <Star key={n} className={cn(className, n <= Math.round(value) ? 'fill-gold text-gold' : 'text-border')} />)}</span>
);

export default function ProductDetail() {
  const { id = '', productId } = useParams();
  const pid = productId || id;
  const navigate = useNavigate();
  const { dispatch } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const [qty, setQty] = useState(1);
  const [img, setImg] = useState(0);

  const { data: p, isLoading, isError } = useQuery({ queryKey: ['product', pid], queryFn: () => catalogApi.product(pid) });
  const { data: reviews } = useQuery({ queryKey: ['reviews', pid], queryFn: () => catalogApi.reviews(pid), enabled: !!pid });
  const { data: related } = useQuery({ queryKey: ['related', p?.category], queryFn: () => catalogApi.products({ category: p!.category, limit: 5 }), enabled: !!p?.category });

  usePageTitle(p?.name);

  if (isLoading) return <Container className="grid gap-10 py-12 md:grid-cols-2"><div className="aspect-square animate-pulse rounded-3xl bg-muted" /><div className="space-y-4"><div className="h-10 w-3/4 animate-pulse rounded bg-muted" /><div className="h-24 animate-pulse rounded bg-muted" /></div></Container>;
  if (isError || !p) return <EmptyState title="Product not found" text="It may have been removed or is no longer available." action={<Link to="/products" className="font-semibold text-primary underline">Back to shop</Link>} />;

  const price = p.discountPrice || p.price;
  const sale = !!p.discountPrice && p.discountPrice < p.price;
  const out = p.stock <= 0;
  const images = p.images?.length ? p.images : [FALLBACK_IMAGE];
  const vendor = typeof p.vendorId === 'object' ? (p.vendorId as ApiVendorRef) : undefined;
  const liked = isWishlisted(p._id);
  const add = () => { dispatch(addToCart(toCartLine(p, qty))); toast.success(`${qty} × ${p.name} added`); };

  return (
    <Container className="py-8 sm:py-12">
      <nav className="mb-6 flex items-center gap-1.5 text-sm text-muted-foreground"><Link to="/" className="hover:text-foreground">Home</Link><ChevronRight className="h-3.5 w-3.5" /><Link to="/products" className="hover:text-foreground">Shop</Link><ChevronRight className="h-3.5 w-3.5" /><span className="truncate text-foreground">{p.name}</span></nav>
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="aspect-square overflow-hidden rounded-3xl bg-muted">
            <img src={images[img]} alt={p.name} onError={(e) => { (e.target as HTMLImageElement).src = FALLBACK_IMAGE; }} className="h-full w-full object-cover" />
          </div>
          {images.length > 1 && <div className="mt-3 flex gap-3">{images.map((src, i) => <button key={i} onClick={() => setImg(i)} className={cn('h-20 w-20 overflow-hidden rounded-xl border-2', i === img ? 'border-primary' : 'border-transparent opacity-70')}><img src={src} alt="" className="h-full w-full object-cover" /></button>)}</div>}
        </div>
        <div>
          {vendor && <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{vendor.shopName}</p>}
          <h1 className="mt-2 text-4xl font-semibold leading-tight sm:text-5xl">{p.name}</h1>
          <div className="mt-3 flex items-center gap-2 text-sm"><Stars value={p.rating} /><span className="font-semibold">{p.rating ? p.rating.toFixed(1) : 'No ratings yet'}</span>{p.reviewCount > 0 && <span className="text-muted-foreground">· {p.reviewCount} reviews</span>}</div>
          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-4xl font-bold">{formatINR(price)}</span>
            {sale && <><span className="text-lg text-muted-foreground line-through">{formatINR(p.price)}</span><span className="rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-accent-foreground">Save {Math.round(((p.price - price) / p.price) * 100)}%</span></>}
          </div>
          {p.weight && <p className="mt-1 text-sm text-muted-foreground">Net weight: {formatWeight(p.weight, p.unit)}</p>}
          <p className="mt-6 leading-relaxed text-muted-foreground">{p.description}</p>
          <p className={cn('mt-5 text-sm font-semibold', out ? 'text-destructive' : p.stock <= 10 ? 'text-warning' : 'text-success')}>{out ? 'Currently out of stock' : p.stock <= 10 ? `Only ${p.stock} left — order soon` : '● In stock'}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="inline-flex h-12 items-center rounded-lg border border-border bg-card">
              <button className="grid h-12 w-12 place-items-center disabled:opacity-40" disabled={qty <= 1} onClick={() => setQty(qty - 1)} aria-label="Decrease"><Minus className="h-4 w-4" /></button>
              <span className="w-8 text-center font-semibold">{qty}</span>
              <button className="grid h-12 w-12 place-items-center disabled:opacity-40" disabled={qty >= p.stock} onClick={() => setQty(qty + 1)} aria-label="Increase"><Plus className="h-4 w-4" /></button>
            </div>
            <button disabled={out} onClick={add} className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-6 font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50"><ShoppingBag className="h-5 w-5" />Add to cart</button>
            <button onClick={() => toggle(p._id)} aria-label="Wishlist" className="grid h-12 w-12 place-items-center rounded-lg border border-border bg-card transition hover:bg-muted"><Heart className={cn('h-5 w-5', liked && 'fill-accent text-accent')} /></button>
          </div>
          <button disabled={out} onClick={() => { add(); navigate('/checkout'); }} className="mt-3 h-12 w-full rounded-lg border-2 border-primary font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground disabled:opacity-50">Buy now</button>
          <ul className="mt-8 grid gap-3 rounded-2xl bg-muted/70 p-5 text-sm sm:grid-cols-3">
            <li className="flex items-center gap-2"><Truck className="h-5 w-5 text-primary" />Free shipping ₹499+</li>
            <li className="flex items-center gap-2"><RotateCcw className="h-5 w-5 text-primary" />Easy returns</li>
            <li className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-primary" />Secure checkout</li>
          </ul>
        </div>
      </div>

      <section className="mt-20">
        <h2 className="mb-6 text-2xl font-semibold sm:text-3xl">Customer reviews</h2>
        {reviews && reviews.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {reviews.map((r) => (
              <div key={r._id} className="rounded-2xl border border-border bg-card p-5">
                <div className="flex items-center justify-between"><Stars value={r.rating} /><span className="text-xs text-muted-foreground">{formatDate(r.createdAt)}</span></div>
                <h3 className="mt-3 font-display text-lg font-semibold">{r.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{r.comment}</p>
                {typeof r.userId === 'object' && r.userId?.firstName && <p className="mt-3 text-xs font-semibold">— {r.userId.firstName}</p>}
              </div>
            ))}
          </div>
        ) : <p className="rounded-2xl border border-dashed border-border p-8 text-center text-muted-foreground">No reviews yet. Purchase this product to be the first to review it.</p>}
      </section>

      {related && related.data.filter((r) => r._id !== p._id).length > 0 && (
        <section className="mt-20">
          <SectionHeading title="You may also like" to="/products" />
          <ProductGrid products={related.data.filter((r) => r._id !== p._id).slice(0, 4)} />
        </section>
      )}
    </Container>
  );
}
