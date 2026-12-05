import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ImagePlus, Link2, Loader2, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { vendorApi } from '@/api/dashboard';
import { FALLBACK_IMAGE, getErrorMessage } from '@/lib/format';
import { cn } from '@/lib/utils';

const MAX_MB = 5;

/** Manage a product's photos: upload files or paste URLs, reorder, remove. The first photo is the main one. */
export default function ImageManager({ value, onChange, max = 8 }: { value: string[]; onChange: (v: string[]) => void; max?: number }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(0);
  const [url, setUrl] = useState('');
  const room = max - value.length;

  const move = (i: number, d: -1 | 1) => {
    const next = [...value];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    onChange(next);
  };

  const upload = async (files: FileList | null) => {
    if (!files?.length) return;
    const picked = [...files].slice(0, room);
    if (files.length > room) toast(`Only ${max} photos allowed — added the first ${room}`, { icon: 'ℹ️' });
    setBusy(picked.length);
    const done: string[] = [];
    for (const f of picked) {
      if (!/^image\/(jpeg|png|webp|gif)$/.test(f.type)) { toast.error(`${f.name}: use a JPG, PNG, WebP or GIF image`); setBusy((n) => n - 1); continue; }
      if (f.size > MAX_MB * 1024 * 1024) { toast.error(`${f.name} is larger than ${MAX_MB} MB`); setBusy((n) => n - 1); continue; }
      try { done.push(await vendorApi.uploadImage(f)); } catch (e) { toast.error(`${f.name}: ${getErrorMessage(e, 'Upload failed')}`); }
      setBusy((n) => n - 1);
    }
    if (done.length) onChange([...value, ...done]);
    if (fileRef.current) fileRef.current.value = '';
  };

  const addUrl = () => {
    const u = url.trim();
    if (!/^https?:\/\/\S+$/i.test(u)) return toast.error('Paste a full image link starting with https://');
    if (value.includes(u)) return toast.error('That photo is already added');
    onChange([...value, u]);
    setUrl('');
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {value.map((src, i) => (
          <div key={src + i} className={cn('group relative aspect-square overflow-hidden rounded-xl border bg-muted', i === 0 ? 'border-primary ring-2 ring-primary/30' : 'border-border')}>
            <img src={src} alt={`Photo ${i + 1}`} onError={(e) => { (e.target as HTMLImageElement).src = FALLBACK_IMAGE; }} className="h-full w-full object-cover" />
            {i === 0 && <span className="absolute left-1.5 top-1.5 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold uppercase text-primary-foreground">Main</span>}
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 to-transparent p-1.5 text-white">
              <span className="flex">
                <button type="button" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move earlier" className="grid h-7 w-7 place-items-center rounded-full hover:bg-white/20 disabled:opacity-30"><ArrowLeft className="h-4 w-4" /></button>
                <button type="button" disabled={i === value.length - 1} onClick={() => move(i, 1)} aria-label="Move later" className="grid h-7 w-7 place-items-center rounded-full hover:bg-white/20 disabled:opacity-30"><ArrowRight className="h-4 w-4" /></button>
              </span>
              <button type="button" onClick={() => onChange(value.filter((_, k) => k !== i))} aria-label="Remove photo" className="grid h-7 w-7 place-items-center rounded-full hover:bg-destructive"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
        {Array.from({ length: busy }, (_, i) => <div key={`b${i}`} className="grid aspect-square place-items-center rounded-xl border border-dashed border-border bg-muted/60"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>)}
        {room - busy > 0 && (
          <button type="button" onClick={() => fileRef.current?.click()} className="grid aspect-square place-items-center rounded-xl border-2 border-dashed border-border text-center text-xs font-medium text-muted-foreground transition hover:border-primary hover:text-primary">
            <span><ImagePlus className="mx-auto mb-1 h-6 w-6" />Add photos</span>
          </button>)}
      </div>
      <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple hidden onChange={(e) => upload(e.target.files)} />
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Link2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={url} onChange={(e) => setUrl(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addUrl(); } }} disabled={room <= 0} placeholder="…or paste an image link (https://…)" aria-label="Image URL" className="h-10 w-full rounded-lg border border-input bg-card pl-9 pr-3 text-base outline-none focus:border-ring focus:ring-2 focus:ring-ring/30 sm:text-sm" />
        </div>
        <button type="button" onClick={addUrl} disabled={!url.trim() || room <= 0} className="h-10 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted disabled:opacity-50">Add</button>
      </div>
      <p className="text-xs text-muted-foreground">{value.length}/{max} photos · JPG, PNG, WebP or GIF up to {MAX_MB} MB · the first photo is shown in listings; use the arrows to reorder.</p>
    </div>
  );
}
