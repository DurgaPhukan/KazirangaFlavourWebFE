import { useState } from 'react';
import { formatINR } from '@/lib/format';

interface Point { date: string; revenue: number; orders: number }
const day = (d: string) => new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
const niceMax = (v: number) => { if (v <= 0) return 100; const p = 10 ** Math.floor(Math.log10(v)); return Math.ceil(v / p) * p; };

/** Single-series daily revenue bars: one hue, thin rounded marks, recessive grid, hover values, screen-reader table. */
export default function RevenueChart({ data }: { data: Point[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640, H = 220, L = 48, B = 26, T = 10, R = 8;
  const max = niceMax(Math.max(...data.map((d) => d.revenue)));
  const bw = (W - L - R) / data.length;
  const y = (v: number) => T + (H - T - B) * (1 - v / max);
  const ticks = [0, max / 2, max];
  const h = hover != null ? data[hover] : null;

  return (
    <figure className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Revenue per day for the last 14 days" onMouseLeave={() => setHover(null)}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="rgb(var(--border))" strokeWidth="1" />
            <text x={L - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="rgb(var(--muted-foreground))">{t >= 1000 ? `₹${t / 1000}k` : `₹${t}`}</text>
          </g>))}
        {data.map((d, i) => {
          const bh = Math.max(d.revenue > 0 ? 3 : 0, (H - T - B) * (d.revenue / max));
          const x = L + i * bw + bw * 0.2;
          return (
            <g key={d.date} onMouseEnter={() => setHover(i)}>
              <rect x={L + i * bw} y={T} width={bw} height={H - T - B} fill="transparent" />
              <rect x={x} y={H - B - bh} width={bw * 0.6} height={bh} rx="4" fill="rgb(var(--primary))" opacity={hover == null || hover === i ? 1 : 0.45} />
              {(i % 2 === 0 || data.length < 8) && <text x={L + i * bw + bw / 2} y={H - 8} textAnchor="middle" fontSize="10.5" fill="rgb(var(--muted-foreground))">{day(d.date)}</text>}
            </g>);
        })}
      </svg>
      {h && (
        <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 rounded-lg border border-border bg-card px-3 py-2 text-xs shadow-lg">
          <p className="font-semibold">{day(h.date)}</p><p>{formatINR(h.revenue)} · {h.orders} order{h.orders === 1 ? '' : 's'}</p>
        </div>)}
      <table className="sr-only"><caption>Daily revenue</caption><thead><tr><th>Date</th><th>Revenue</th><th>Orders</th></tr></thead><tbody>{data.map((d) => <tr key={d.date}><td>{d.date}</td><td>{d.revenue}</td><td>{d.orders}</td></tr>)}</tbody></table>
    </figure>
  );
}
