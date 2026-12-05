import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { catalogApi } from '@/api/services';
import { vendorApi } from '@/api/dashboard';
import ImageManager from '@/components/common/ImageManager';
import { getErrorMessage } from '@/lib/format';
import type { ApiProduct } from '@/types/api';
import { authField } from '../auth/Login';

const label = 'block text-sm font-medium';

/** Create or edit a product. Pass `product` to edit. */
export default function ProductForm({ product }: { product?: ApiProduct }) {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { data: cats } = useQuery({ queryKey: ['categories'], queryFn: catalogApi.categories });
  const [images, setImages] = useState<string[]>(product?.images ?? []);
  const [f, setF] = useState({
    name: product?.name ?? '', description: product?.description ?? '', price: product ? String(product.price) : '',
    discountPrice: product?.discountPrice ? String(product.discountPrice) : '', category: product ? String(product.category) : '',
    weight: product?.weight ?? '', unit: product?.unit ?? 'g', stock: product ? String(product.stock) : '10',
    tags: product?.tags?.join(', ') ?? '', isFeatured: product?.isFeatured ?? false,
  });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  const save = useMutation({
    mutationFn: () => {
      const body = {
        name: f.name.trim(), description: f.description.trim(), price: Number(f.price),
        category: f.category, images, weight: f.weight || undefined, unit: f.unit || undefined, stock: Number(f.stock),
        tags: f.tags.split(',').map((t) => t.trim()).filter(Boolean), isFeatured: f.isFeatured,
      };
      return product
        ? vendorApi.updateProduct(product._id, { ...body, discountPrice: f.discountPrice ? Number(f.discountPrice) : null })
        : vendorApi.createProduct({ ...body, discountPrice: f.discountPrice ? Number(f.discountPrice) : undefined });
    },
    onSuccess: () => {
      toast.success(product ? 'Product updated' : 'Product created');
      qc.invalidateQueries({ queryKey: ['vendor'] });
      qc.invalidateQueries({ queryKey: ['product'] });
      qc.invalidateQueries({ queryKey: ['products'] });
      navigate('/vendor/products');
    },
    onError: (e) => toast.error(getErrorMessage(e)),
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!images.length) return toast.error('Add at least one photo');
    if (f.discountPrice && Number(f.discountPrice) >= Number(f.price)) return toast.error('Sale price must be lower than the regular price');
    save.mutate();
  };

  return (
    <form onSubmit={submit} className="grid max-w-3xl gap-4 rounded-2xl border border-border bg-card p-4 sm:grid-cols-2 sm:p-6">
      <div className="sm:col-span-2"><span className={`${label} mb-2`}>Photos</span><ImageManager value={images} onChange={setImages} /></div>
      <label className={`${label} sm:col-span-2`}>Product name<input required minLength={3} className={`${authField} mt-1.5`} value={f.name} onChange={set('name')} /></label>
      <label className={`${label} sm:col-span-2`}>Description<textarea required minLength={10} rows={4} placeholder="At least 10 characters" className={`${authField} mt-1.5 h-auto py-3`} value={f.description} onChange={set('description')} /></label>
      <label className={label}>Price (₹)<input required type="number" min={1} className={`${authField} mt-1.5`} value={f.price} onChange={set('price')} /></label>
      <label className={label}>Sale price (₹, optional)<input type="number" min={1} className={`${authField} mt-1.5`} value={f.discountPrice} onChange={set('discountPrice')} /></label>
      <label className={label}>Category<select required className={`${authField} mt-1.5`} value={f.category} onChange={set('category')}><option value="">Select category…</option>{cats?.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}</select></label>
      <label className={label}>Stock<input required type="number" min={0} className={`${authField} mt-1.5`} value={f.stock} onChange={set('stock')} /></label>
      <label className={label}>Weight, e.g. 250<input className={`${authField} mt-1.5`} value={f.weight} onChange={set('weight')} /></label>
      <label className={label}>Unit, e.g. g<input className={`${authField} mt-1.5`} value={f.unit} onChange={set('unit')} /></label>
      <label className={`${label} sm:col-span-2`}>Tags (comma separated)<input className={`${authField} mt-1.5`} value={f.tags} onChange={set('tags')} /></label>
      <label className="flex items-center gap-3 text-sm font-medium sm:col-span-2"><input type="checkbox" checked={f.isFeatured} onChange={(e) => setF({ ...f, isFeatured: e.target.checked })} className="h-4 w-4 accent-[rgb(var(--primary))]" />Feature this product (bestseller badge)</label>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button disabled={save.isPending} className="h-12 flex-1 rounded-lg bg-primary px-6 font-semibold text-primary-foreground disabled:opacity-60 sm:flex-none">{save.isPending ? 'Saving…' : product ? 'Save changes' : 'Create product'}</button>
        <button type="button" onClick={() => navigate('/vendor/products')} className="h-12 rounded-lg border border-border px-6 font-semibold hover:bg-muted">Cancel</button>
      </div>
    </form>
  );
}
