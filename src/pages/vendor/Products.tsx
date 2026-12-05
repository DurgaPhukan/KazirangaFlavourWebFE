import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { vendorApi } from '@/api/dashboard';
import { DataTable, PageTitle, Pager } from '@/components/common/Dash';
import { FALLBACK_IMAGE, formatINR, getErrorMessage } from '@/lib/format';
import { pagesOf } from '../admin/Orders';

export default function VendorProducts() {
  const [page, setPage] = useState(1);
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['vendor', 'products', page], queryFn: () => vendorApi.products(page) });
  const refresh = () => qc.invalidateQueries({ queryKey: ['vendor'] });
  const stock = useMutation({ mutationFn: ({ id, n }: { id: string; n: number }) => vendorApi.setStock(id, n), onSuccess: () => { toast.success('Stock updated'); refresh(); }, onError: (e) => toast.error(getErrorMessage(e)) });
  const del = useMutation({ mutationFn: vendorApi.deleteProduct, onSuccess: () => { toast.success('Product removed'); refresh(); }, onError: (e) => toast.error(getErrorMessage(e)) });
  return (
    <>
      <PageTitle title="My products" action={<Link to="/vendor/add-product" className="inline-flex h-10 items-center rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground">Add product</Link>} />
      <DataTable rows={data?.products} loading={isLoading} empty="You haven't added any products yet." cols={[
        { h: 'Product', cell: (p) => <span className="flex items-center gap-3"><img src={p.images?.[0] || FALLBACK_IMAGE} alt="" className="h-10 w-10 shrink-0 rounded-lg object-cover" /><span><Link to={`/products/${p._id}`} className="font-semibold hover:text-primary">{p.name}</Link><span className="block text-xs text-muted-foreground">{p.images?.length ?? 0} photo{p.images?.length === 1 ? '' : 's'}</span></span></span> },
        { h: 'Price', cell: (p) => formatINR(p.discountPrice || p.price) },
        { h: 'Stock', cell: (p) => (
          <input type="number" min={0} defaultValue={p.stock} aria-label="Stock" className="h-9 w-20 rounded-lg border border-border bg-card px-2"
            onBlur={(e) => { const n = Number(e.target.value); if (n !== p.stock && n >= 0) stock.mutate({ id: p._id, n }); }} />) },
        { h: '', cell: (p) => <span className="inline-flex gap-4"><Link to={`/vendor/products/${p._id}/edit`} className="text-sm font-semibold text-primary hover:underline">Edit</Link><button onClick={() => confirm(`Remove ${p.name}?`) && del.mutate(p._id)} className="text-sm font-semibold text-destructive hover:underline">Remove</button></span> },
      ]} />
      <Pager page={page} pages={pagesOf(data?.pagination)} onPage={setPage} />
    </>
  );
}
