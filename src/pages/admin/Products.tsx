import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { adminApi } from '@/api/dashboard';
import { DataTable, PageTitle, Pager, Pill } from '@/components/common/Dash';
import { FALLBACK_IMAGE, formatINR, getErrorMessage } from '@/lib/format';
import { pagesOf } from './Orders';

export default function Products() {
  const [page, setPage] = useState(1);
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['admin', 'products', page], queryFn: () => adminApi.products(page) });
  const toggle = useMutation({ mutationFn: adminApi.toggleProduct, onSuccess: () => { toast.success('Product updated'); qc.invalidateQueries({ queryKey: ['admin', 'products'] }); }, onError: (e) => toast.error(getErrorMessage(e)) });
  return (
    <>
      <PageTitle title="Products" />
      <DataTable rows={data?.products} loading={isLoading} cols={[
        { h: 'Product', cell: (p) => <span className="flex items-center gap-3"><img src={p.images?.[0] || FALLBACK_IMAGE} alt="" className="h-10 w-10 rounded-lg object-cover" /><span className="font-semibold">{p.name}</span></span> },
        { h: 'Price', cell: (p) => formatINR(p.discountPrice || p.price) },
        { h: 'Stock', cell: (p) => p.stock },
        { h: 'Visibility', cell: (p) => <Pill>{(p as { isActive?: boolean }).isActive === false ? 'inactive' : 'active'}</Pill> },
        { h: '', cell: (p) => <button onClick={() => toggle.mutate(p._id)} className="text-sm font-semibold text-primary hover:underline">Toggle</button> },
      ]} />
      <Pager page={page} pages={pagesOf(data?.pagination)} onPage={setPage} />
    </>
  );
}
