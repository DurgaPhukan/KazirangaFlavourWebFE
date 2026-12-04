import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { adminApi } from '@/api/dashboard';
import { DataTable, PageTitle, Pager, Pill } from '@/components/common/Dash';
import { getErrorMessage } from '@/lib/format';
import { pagesOf } from './Orders';

export default function Vendors() {
  const [page, setPage] = useState(1);
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['admin', 'vendors', page], queryFn: () => adminApi.vendors(page) });
  const verify = useMutation({
    mutationFn: ({ id, status }: { id: string; status: 'verified' | 'rejected' }) => adminApi.verifyVendor(id, status, status === 'rejected' ? 'Rejected by admin' : undefined),
    onSuccess: () => { toast.success('Seller updated'); qc.invalidateQueries({ queryKey: ['admin'] }); },
    onError: (e) => toast.error(getErrorMessage(e)),
  });
  return (
    <>
      <PageTitle title="Sellers" sub="Approve new sellers before they can list products" />
      <DataTable rows={data?.vendors} loading={isLoading} cols={[
        { h: 'Shop', cell: (v) => <><p className="font-semibold">{v.shopName}</p><p className="text-xs text-muted-foreground">{v.userId?.email}</p></> },
        { h: 'Products', cell: (v) => v.totalProducts ?? 0 },
        { h: 'Status', cell: (v) => <Pill>{v.isVerified ? 'verified' : v.verificationStatus}</Pill> },
        { h: '', className: 'text-right', cell: (v) => (
          <span className="inline-flex gap-3 text-sm font-semibold">
            {!v.isVerified && <button onClick={() => verify.mutate({ id: v._id, status: 'verified' })} className="text-success hover:underline">Approve</button>}
            {v.verificationStatus !== 'rejected' && <button onClick={() => verify.mutate({ id: v._id, status: 'rejected' })} className="text-destructive hover:underline">{v.isVerified ? 'Suspend' : 'Reject'}</button>}
          </span>) },
      ]} />
      <Pager page={page} pages={pagesOf(data?.pagination)} onPage={setPage} />
    </>
  );
}
