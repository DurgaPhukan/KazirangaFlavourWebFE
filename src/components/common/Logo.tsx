import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export default function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <Link to="/" className={cn('flex items-center gap-2.5', className)} aria-label="Kaziranga Flavours home">
      <svg viewBox="0 0 64 64" className="h-9 w-9" aria-hidden>
        <rect width="64" height="64" rx="14" fill={light ? '#c8902e' : '#1f4d3a'} />
        <path d="M32 12c-12 6-16 18-10 30 3 6 8 9 10 10 2-1 7-4 10-10 6-12 2-24-10-30z" fill={light ? '#1f4d3a' : '#c8902e'} />
        <path d="M32 18v32M32 28l-7-5M32 36l8-6" stroke={light ? '#c8902e' : '#1f4d3a'} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      </svg>
      <span className="leading-none">
        <span className={cn('block font-display text-xl font-semibold', light ? 'text-white' : 'text-foreground')}>Kaziranga</span>
        <span className={cn('block text-[10px] font-semibold uppercase tracking-[0.28em]', light ? 'text-gold' : 'text-primary')}>Flavours</span>
      </span>
    </Link>
  );
}
