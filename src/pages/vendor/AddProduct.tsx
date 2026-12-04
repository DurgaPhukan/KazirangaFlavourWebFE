import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { catalogApi } from '@/api/services';
import { vendorApi } from '@/api/dashboard';
import { PageTitle } from '@/components/common/Dash';
import { getErrorMessage } from '@/lib/format';
import { authField } from '../auth/Login';

export default function AddProduct() {
  const navigate = useNavigate();
  const { data: cats } = useQuery({ queryKey: ['categories'], queryFn: catalogApi.categories });
  const [f, setF] = useState({ name: '', description: '', price: '', discountPrice: '', category: '', image: '', weight: '', unit: 'g', stock: '10', tags: '', isFeatured: false });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  const create = useMutation({
    mutationFn: () => vendorApi.createProduct({
      name: f.name, description: f.description, price: Number(f.price), discountPrice: f.discountPrice ? Number(f.discountPrice) : undefined,
      category: f.category, images: [f.image], weight: f.weight || undefined, unit: f.unit || undefined, stock: Number(f.stock),
      tags: f.tags.split(',').map((t) => t.trim()).filter(Boolean), isFeatured: f.isFeatured,
    }),
    onSuccess: () => { toast.success('Product created'); navigate('/vendor/products'); },
    onError: (e) => toast.error(getErrorMessage(e)),
  });
  return (
    <>
      <PageTitle title="Add a product" sub="Image upload to cloud storage comes with deployment — for now paste an image URL." />
      <form onSubmit={(e) => { e.preventDefault(); create.mutate(); }} className="grid max-w-3xl gap-4 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2">
        <input required minLength={3} placeholder="Product name" className={`${authField} sm:col-span-2`} value={f.name} onChange={set('name')} />
        <textarea required minLength={10} rows={4} placeholder="Description (min 10 characters)" className={`${authField} h-auto py-3 sm:col-span-2`} value={f.description} onChange={set('description')} />
        <input required type="number" min={1} placeholder="Price (₹)" className={authField} value={f.price} onChange={set('price')} />
        <input type="number" min={1} placeholder="Sale price (₹, optional)" className={authField} value={f.discountPrice} onChange={set('discountPrice')} />
        <select required className={authField} value={f.category} onChange={set('category')} aria-label="Category"><option value="">Select category…</option>{cats?.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}</select>
        <input required type="number" min={0} placeholder="Stock" className={authField} value={f.stock} onChange={set('stock')} />
        <input required type="url" placeholder="Image URL (https://…)" className={`${authField} sm:col-span-2`} value={f.image} onChange={set('image')} />
        <input placeholder="Weight, e.g. 250" className={authField} value={f.weight} onChange={set('weight')} />
        <input placeholder="Unit, e.g. g" className={authField} value={f.unit} onChange={set('unit')} />
        <input placeholder="Tags (comma separated)" className={`${authField} sm:col-span-2`} value={f.tags} onChange={set('tags')} />
        <button disabled={create.isPending} className="h-12 rounded-lg bg-primary font-semibold text-primary-foreground disabled:opacity-60 sm:col-span-2">{create.isPending ? 'Saving…' : 'Create product'}</button>
      </form>
    </>
  );
}
