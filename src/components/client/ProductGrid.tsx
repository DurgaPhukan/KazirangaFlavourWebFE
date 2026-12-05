import type { ApiProduct } from '@/types/api';
import ProductCard from './ProductCard';

export const ProductSkeleton = () => (
  <div className="overflow-hidden rounded-2xl border border-border bg-card">
    <div className="aspect-square animate-pulse bg-muted" />
    <div className="space-y-3 p-4"><div className="h-3 w-1/3 animate-pulse rounded bg-muted" /><div className="h-5 w-4/5 animate-pulse rounded bg-muted" /><div className="h-6 w-1/3 animate-pulse rounded bg-muted" /></div>
  </div>
);

export default function ProductGrid({ products, loading, count = 4, sidebar }: { products?: ApiProduct[]; loading?: boolean; count?: number; sidebar?: boolean }) {
  return (
    <div className={`grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 ${sidebar ? 'xl:grid-cols-4' : 'lg:grid-cols-4'}`}>
      {loading ? Array.from({ length: count }, (_, i) => <ProductSkeleton key={i} />) : products?.map((p) => <ProductCard key={p._id} product={p} />)}
    </div>
  );
}
