import { useSearchParams } from 'react-router-dom';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';
import { catalogApi } from '@/api/services';
import ProductGrid from '@/components/client/ProductGrid';
import { Container, EmptyState } from '@/components/common/Section';
import { cn } from '@/lib/utils';

const SORTS = [
  { v: 'relevance', l: 'Best match' }, { v: 'createdAt_desc', l: 'Newest' }, { v: 'rating_desc', l: 'Top rated' },
  { v: 'price_asc', l: 'Price: low to high' }, { v: 'price_desc', l: 'Price: high to low' },
];
const PRICES = [{ l: 'Any price' }, { l: 'Under ₹250', max: 250 }, { l: '₹250 – ₹500', min: 250, max: 500 }, { l: '₹500 – ₹1000', min: 500, max: 1000 }, { l: 'Over ₹1000', min: 1000 }];

export default function Products() {
  const [sp, setSp] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const page = Number(sp.get('page') || 1);
  const search = sp.get('search') || '';
  const category = sp.get('category') || '';
  const vendor = sp.get('vendor') || '';
  const sort = sp.get('sort') || (search ? 'relevance' : 'createdAt_desc');
  const minPrice = sp.get('min') ? Number(sp.get('min')) : undefined;
  const maxPrice = sp.get('max') ? Number(sp.get('max')) : undefined;
  const inStock = sp.get('inStock') === '1';

  const set = (patch: Record<string, string | undefined>) => {
    const next = new URLSearchParams(sp);
    Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    if (!('page' in patch)) next.delete('page');
    setSp(next);
  };

  const { data: categories } = useQuery({ queryKey: ['categories'], queryFn: catalogApi.categories });
  const { data, isLoading, isError } = useQuery({
    queryKey: ['products', { page, search, category, vendor, sort, minPrice, maxPrice, inStock }],
    queryFn: () => catalogApi.products({ page, limit: 12, search, category, vendor, sort: sort === 'relevance' ? undefined : sort, minPrice, maxPrice, inStock: inStock || undefined }),
    placeholderData: keepPreviousData,
  });
  const activeCat = categories?.find((c) => c._id === category);
  const pages = data?.pagination.pages ?? 1;
  const firstVendor = data?.data[0]?.vendorId;
  const sellerName = vendor && typeof firstVendor === 'object' ? firstVendor.shopName : undefined;

  const Filters = (
    <div className="space-y-8">
      <div>
        <h3 className="mb-3 font-display text-lg font-semibold">Category</h3>
        <div className="flex flex-col gap-1">
          {[{ _id: '', name: 'All products' }, ...(categories ?? [])].map((c) => (
            <button key={c._id} onClick={() => set({ category: c._id || undefined })}
              className={cn('rounded-lg px-3 py-2 text-left text-sm transition hover:bg-muted', category === c._id && 'bg-primary font-semibold text-primary-foreground hover:bg-primary')}>{c.name}</button>
          ))}
        </div>
      </div>
      <div>
        <h3 className="mb-3 font-display text-lg font-semibold">Price</h3>
        <div className="flex flex-col gap-1">
          {PRICES.map((p) => {
            const on = (p.min ?? undefined) === minPrice && (p.max ?? undefined) === maxPrice;
            return <button key={p.l} onClick={() => set({ min: p.min?.toString(), max: p.max?.toString() })}
              className={cn('rounded-lg px-3 py-2 text-left text-sm transition hover:bg-muted', on && 'bg-primary font-semibold text-primary-foreground hover:bg-primary')}>{p.l}</button>;
          })}
        </div>
      </div>
      <label className="flex cursor-pointer items-center gap-3 text-sm font-medium">
        <input type="checkbox" checked={inStock} onChange={(e) => set({ inStock: e.target.checked ? '1' : undefined })} className="h-4 w-4 accent-[rgb(var(--primary))]" /> In stock only
      </label>
    </div>
  );

  return (
    <>
      <section className="border-b border-border bg-muted/60">
        <Container className="py-8 sm:py-12">
          <h1 className="break-words text-3xl font-semibold sm:text-5xl">{search ? `Results for “${search}”` : vendor ? (sellerName ? `From ${sellerName}` : 'From this seller') : activeCat?.name || 'The full pantry'}</h1>
          <p className="mt-2 text-muted-foreground">{vendor ? 'Everything this seller offers on Kaziranga Flavours.' : activeCat?.description || 'Authentic produce from Assam — tea, spices, rice, pickles and sweets.'}</p>
        </Container>
      </section>
      <Container className="grid gap-6 py-6 sm:gap-10 sm:py-10 lg:grid-cols-[250px_1fr]">
        <aside className="hidden lg:block">{Filters}</aside>
        <div>
          <div className="mb-6 flex items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">{data ? `${data.pagination.total} product${data.pagination.total === 1 ? '' : 's'}` : ' '}</p>
            <div className="flex items-center gap-2">
              <button onClick={() => setFiltersOpen(true)} className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm font-medium lg:hidden"><SlidersHorizontal className="h-4 w-4" />Filters</button>
              <select value={sort} onChange={(e) => set({ sort: e.target.value })} aria-label="Sort" className="h-10 rounded-lg border border-border bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring/30">
                {SORTS.filter((s) => search || s.v !== 'relevance').map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}
              </select>
            </div>
          </div>
          {isError ? <EmptyState title="We couldn't load products" text="Please check your connection and try again." />
            : data && data.data.length === 0 ? <EmptyState title="Nothing matches yet" text="Try a different search or clear some filters." action={<button onClick={() => setSp({})} className="font-semibold text-primary underline">Clear filters</button>} />
            : <ProductGrid sidebar products={data?.data} loading={isLoading} count={12} />}
          {pages > 1 && (
            <nav className="mt-12 flex items-center justify-center gap-1.5" aria-label="Pagination">
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button key={n} onClick={() => { set({ page: n === 1 ? undefined : String(n) }); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className={cn('h-10 w-10 rounded-lg border border-border text-sm font-semibold transition hover:bg-muted', n === page && 'border-primary bg-primary text-primary-foreground hover:bg-primary')}>{n}</button>
              ))}
            </nav>
          )}
        </div>
      </Container>
      {filtersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setFiltersOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-80 max-w-[85%] overflow-y-auto bg-background p-6 shadow-2xl">
            <button className="mb-4" onClick={() => setFiltersOpen(false)} aria-label="Close"><X /></button>
            {Filters}
          </div>
        </div>
      )}
    </>
  );
}
