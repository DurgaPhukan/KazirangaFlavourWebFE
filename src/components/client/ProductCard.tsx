import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import type { ApiProduct } from '@/types/api';
import { formatINR, formatWeight, FALLBACK_IMAGE } from '@/lib/format';
import { useCart } from '@/hooks';
import { addToCart } from '@/store/slices/cartSlice';
import { useWishlist } from '@/hooks/useWishlist';
import { cn } from '@/lib/utils';

export const toCartLine = (p: ApiProduct, quantity = 1) => ({
  productId: p._id, name: p.name, image: p.images?.[0] || FALLBACK_IMAGE, price: p.discountPrice || p.price,
  originalPrice: p.price, quantity, stock: p.stock, unit: p.weight ? formatWeight(p.weight, p.unit) : undefined,
});

export default function ProductCard({ product }: { product: ApiProduct }) {
  const { dispatch } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const liked = isWishlisted(product._id);
  const sale = product.discountPrice && product.discountPrice < product.price;
  const pct = sale ? Math.round(((product.price - product.discountPrice!) / product.price) * 100) : 0;
  const out = product.stock <= 0;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10">
      <Link to={`/products/${product._id}`} className="relative block aspect-square overflow-hidden bg-muted">
        <img src={product.images?.[0] || FALLBACK_IMAGE} alt={product.name} loading="lazy"
          onError={(e) => { (e.target as HTMLImageElement).src = FALLBACK_IMAGE; }}
          className={cn('h-full w-full object-cover transition-transform duration-700 group-hover:scale-105', out && 'opacity-60 grayscale')} />
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {sale && <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-accent-foreground">{pct}% OFF</span>}
          {out && <span className="rounded-full bg-foreground px-2.5 py-1 text-xs font-bold text-background">Sold out</span>}
          {!out && product.isFeatured && !sale && <span className="rounded-full bg-gold px-2.5 py-1 text-xs font-bold text-brand">Bestseller</span>}
        </div>
      </Link>
      <button onClick={() => toggle(product._id)} aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
        className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-card/90 shadow backdrop-blur transition hover:scale-110">
        <Heart className={cn('h-4 w-4', liked ? 'fill-accent text-accent' : 'text-foreground')} />
      </button>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="h-3.5 w-3.5 fill-gold text-gold" />
          <span className="font-semibold text-foreground">{product.rating ? product.rating.toFixed(1) : 'New'}</span>
          {product.reviewCount > 0 && <span>({product.reviewCount})</span>}
          {product.weight && <span className="ml-auto">{formatWeight(product.weight, product.unit)}</span>}
        </div>
        <Link to={`/products/${product._id}`} className="line-clamp-2 font-display text-[17px] font-semibold leading-snug hover:text-primary">{product.name}</Link>
        {typeof product.vendorId === 'object' && product.vendorId?.shopName && <p className="-mt-1 truncate text-xs text-muted-foreground">by {product.vendorId.shopName}</p>}
        <div className="mt-auto flex items-end justify-between pt-2">
          <div>
            <span className="text-lg font-bold">{formatINR(product.discountPrice || product.price)}</span>
            {sale && <span className="ml-2 text-sm text-muted-foreground line-through">{formatINR(product.price)}</span>}
          </div>
          <button disabled={out} aria-label="Add to cart"
            onClick={() => { dispatch(addToCart(toCartLine(product))); toast.success('Added to cart'); }}
            className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground transition hover:scale-105 hover:bg-primary/90 disabled:opacity-40">
            <ShoppingBag className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
