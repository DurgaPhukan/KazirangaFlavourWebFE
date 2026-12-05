import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { FALLBACK_IMAGE } from '@/lib/format';
import { cn } from '@/lib/utils';

const onErr = (e: React.SyntheticEvent<HTMLImageElement>) => { (e.target as HTMLImageElement).src = FALLBACK_IMAGE; };

/** Main image + arrows, swipe, dots/thumbnails and a full-screen viewer. Works with 1..n photos. */
export default function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const touch = useRef<number | null>(null);
  const n = images.length;
  const go = useCallback((d: number) => setI((cur) => (cur + d + n) % n), [n]);

  useEffect(() => {
    if (!zoom) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setZoom(false); else if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1); };
    document.addEventListener('keydown', key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = prev; };
  }, [zoom, go]);

  const swipe = {
    onTouchStart: (e: React.TouchEvent) => { touch.current = e.touches[0].clientX; },
    onTouchEnd: (e: React.TouchEvent) => {
      if (touch.current == null || n < 2) return;
      const dx = e.changedTouches[0].clientX - touch.current;
      touch.current = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    },
  };
  const arrow = 'absolute top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-card/90 text-foreground shadow backdrop-blur transition hover:bg-card';

  return (
    <div>
      <div className="group relative aspect-square overflow-hidden rounded-3xl bg-muted" {...swipe}>
        <button type="button" onClick={() => setZoom(true)} aria-label="View full size" className="block h-full w-full cursor-zoom-in">
          <img key={images[i]} src={images[i]} alt={n > 1 ? `${alt} — photo ${i + 1} of ${n}` : alt} onError={onErr} className="h-full w-full object-cover" />
        </button>
        {n > 1 && <>
          <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={cn(arrow, 'left-3 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100')}><ChevronLeft className="h-5 w-5" /></button>
          <button type="button" onClick={() => go(1)} aria-label="Next photo" className={cn(arrow, 'right-3 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100')}><ChevronRight className="h-5 w-5" /></button>
          <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold text-white">{i + 1} / {n}</span>
        </>}
        <span className="pointer-events-none absolute left-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-card/90 shadow backdrop-blur"><Expand className="h-4 w-4" /></span>
      </div>

      {n > 1 && (
        <>
          <div className="mt-3 flex justify-center gap-1.5 sm:hidden" aria-hidden>{images.map((_, k) => <span key={k} className={cn('h-1.5 rounded-full transition-all', k === i ? 'w-5 bg-primary' : 'w-1.5 bg-border')} />)}</div>
          <div className="mt-3 hidden gap-3 overflow-x-auto pb-1 sm:flex">
            {images.map((src, k) => (
              <button key={src + k} type="button" onClick={() => setI(k)} aria-label={`Show photo ${k + 1}`} aria-current={k === i}
                className={cn('h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition', k === i ? 'border-primary' : 'border-transparent opacity-70 hover:opacity-100')}>
                <img src={src} alt="" loading="lazy" onError={onErr} className="h-full w-full object-cover" />
              </button>))}
          </div>
        </>)}

      {zoom && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-black/95" role="dialog" aria-modal="true" aria-label={`${alt} photos`} onClick={() => setZoom(false)}>
          <div className="flex items-center justify-between px-4 py-3 text-white"><span className="text-sm font-medium">{alt}{n > 1 && ` · ${i + 1} / ${n}`}</span>
            <button type="button" onClick={() => setZoom(false)} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/15"><X className="h-6 w-6" /></button></div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16" {...swipe}>
            <img src={images[i]} alt={alt} onError={onErr} onClick={(e) => e.stopPropagation()} className="max-h-full max-w-full object-contain" />
            {n > 1 && <>
              <button type="button" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous photo" className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white hover:bg-white/30 sm:left-4"><ChevronLeft className="h-6 w-6" /></button>
              <button type="button" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next photo" className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white hover:bg-white/30 sm:right-4"><ChevronRight className="h-6 w-6" /></button>
            </>}
          </div>
          {n > 1 && <div className="flex justify-center gap-2 overflow-x-auto px-4 py-3" onClick={(e) => e.stopPropagation()}>{images.map((src, k) => <button key={src + k} type="button" onClick={() => setI(k)} aria-label={`Photo ${k + 1}`} className={cn('h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2', k === i ? 'border-white' : 'border-transparent opacity-60')}><img src={src} alt="" className="h-full w-full object-cover" /></button>)}</div>}
        </div>)}
    </div>
  );
}
