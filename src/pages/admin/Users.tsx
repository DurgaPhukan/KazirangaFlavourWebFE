import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { adminApi } from '@/api/dashboard';
import { DataTable, PageTitle, Pager, Pill, when } from '@/components/common/Dash';
import { getErrorMessage } from '@/lib/format';
import { pagesOf } from './Orders';

export default function Users() {
  const [page, setPage] = useState(1);
  const qc = useQueryClient();
  const [q, setQ] = useState('');
  const [role, setRole] = useState('');
  const [dq, setDq] = useState('');
  useEffect(() => { const t = setTimeout(() => { setDq(q.trim()); setPage(1); }, 300); return () => clearTimeout(t); }, [q]);
  const { data, isLoading } = useQuery({ queryKey: ['admin', 'users', page, dq, role], queryFn: () => adminApi.users(page, { search: dq || undefined, role: role || undefined }) });
  const toggle = useMutation({ mutationFn: ({ id, on }: { id: string; on: boolean }) => adminApi.setUserActive(id, on), onSuccess: () => { toast.success('User updated'); qc.invalidateQueries({ queryKey: ['admin', 'users'] }); }, onError: (e) => toast.error(getErrorMessage(e)) });
  return (
    <>
      <PageTitle title="Users" sub={data?.pagination ? `${(data.pagination as { total?: number }).total ?? ''} accounts` : undefined} />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or email…" aria-label="Search users" className="h-10 w-full max-w-xs rounded-lg border border-input bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring/30" />
        {['', 'customer', 'vendor', 'admin'].map((r) => <button key={r} onClick={() => { setRole(r); setPage(1); }} className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold capitalize transition ${role === r ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card hover:bg-muted'}`}>{r || 'All'}</button>)}
      </div>
      <DataTable rows={data?.users} loading={isLoading} cols={[
        { h: 'Name', cell: (u) => <><p className="font-semibold">{u.firstName} {u.lastName}</p><p className="text-xs text-muted-foreground">{u.email}</p></> },
        { h: 'Role', cell: (u) => <Pill tone="info">{u.role}</Pill> },
        { h: 'Joined', cell: (u) => when(u.createdAt) },
        { h: 'Status', cell: (u) => <Pill>{u.isActive ? 'active' : 'inactive'}</Pill> },
        { h: '', cell: (u) => u.role === 'admin' ? null : <button onClick={() => toggle.mutate({ id: u.id, on: !u.isActive })} className="text-sm font-semibold text-primary hover:underline">{u.isActive ? 'Deactivate' : 'Activate'}</button> },
      ]} />
      <Pager page={page} pages={pagesOf(data?.pagination)} onPage={setPage} />
    </>
  );
}
