import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { catalogApi } from '@/api/services';
import { categoryAdminApi } from '@/api/dashboard';
import { DataTable, PageTitle } from '@/components/common/Dash';
import { getErrorMessage } from '@/lib/format';
import { authField } from '../auth/Login';

const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function CategoryManagement() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['categories'], queryFn: catalogApi.categories });
  const [f, setF] = useState({ name: '', image: '', description: '' });
  const done = () => qc.invalidateQueries({ queryKey: ['categories'] });
  const add = useMutation({ mutationFn: () => categoryAdminApi.create({ ...f, slug: slugify(f.name), image: f.image || undefined, description: f.description || undefined }), onSuccess: () => { toast.success('Category added'); setF({ name: '', image: '', description: '' }); done(); }, onError: (e) => toast.error(getErrorMessage(e)) });
  const del = useMutation({ mutationFn: categoryAdminApi.remove, onSuccess: () => { toast.success('Category removed'); done(); }, onError: (e) => toast.error(getErrorMessage(e)) });
  return (
    <>
      <PageTitle title="Categories" />
      <form onSubmit={(e) => { e.preventDefault(); add.mutate(); }} className="mb-6 grid gap-3 rounded-2xl border border-border bg-card p-5 md:grid-cols-[1fr_1fr_1fr_auto]">
        <input required minLength={2} placeholder="Name" className={authField} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <input placeholder="Image URL" className={authField} value={f.image} onChange={(e) => setF({ ...f, image: e.target.value })} />
        <input placeholder="Description" className={authField} value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} />
        <button disabled={add.isPending} className="h-12 rounded-lg bg-primary px-6 font-semibold text-primary-foreground disabled:opacity-60">Add</button>
      </form>
      <DataTable rows={data} loading={isLoading} cols={[
        { h: 'Name', cell: (c) => <span className="flex items-center gap-3">{c.image && <img src={c.image} alt="" className="h-10 w-10 rounded-lg object-cover" />}<b>{c.name}</b></span> },
        { h: 'Slug', cell: (c) => c.slug },
        { h: '', cell: (c) => <button onClick={() => confirm(`Delete ${c.name}?`) && del.mutate(c._id)} className="text-sm font-semibold text-destructive hover:underline">Delete</button> },
      ]} />
    </>
  );
}
