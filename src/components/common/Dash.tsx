import { cn } from '@/lib/utils';
import { formatDate } from '@/lib/format';
import type { ReactNode } from 'react';

export const PageTitle = ({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-3xl font-semibold">{title}</h1>{sub && <p className="mt-1 text-sm text-muted-foreground">{sub}</p>}</div>{action}</div>
);

export const Stat = ({ label, value, hint }: { label: string; value: ReactNode; hint?: string }) => (
  <div className="rounded-2xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">{label}</p><p className="mt-2 font-display text-3xl font-semibold">{value}</p>{hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}</div>
);

const TONES: Record<string, string> = { good: 'bg-success/15 text-success', warn: 'bg-warning/15 text-warning', bad: 'bg-destructive/15 text-destructive', info: 'bg-info/15 text-info', mute: 'bg-muted text-muted-foreground' };
const MAP: Record<string, string> = { delivered: 'good', verified: 'good', approved: 'good', active: 'good', paid: 'good', confirmed: 'info', processing: 'info', shipped: 'info', out_for_delivery: 'info', pending: 'warn', cod: 'mute', cancelled: 'bad', rejected: 'bad', returned: 'bad', inactive: 'bad' };
export const Pill = ({ children, tone }: { children: string; tone?: string }) => <span className={cn('inline-block rounded-full px-2.5 py-1 text-xs font-bold capitalize', TONES[tone || MAP[children] || 'mute'])}>{children.replace(/_/g, ' ')}</span>;

export function DataTable<T>({ rows, cols, loading, empty = 'Nothing here yet.' }: { rows?: T[]; cols: { h: string; cell: (r: T) => ReactNode; className?: string }[]; loading?: boolean; empty?: string }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card">
      <table className="w-full text-sm">
        <thead className="border-b border-border bg-muted/50 text-left text-xs uppercase tracking-wide text-muted-foreground"><tr>{cols.map((c) => <th key={c.h} className="px-4 py-3 font-semibold">{c.h}</th>)}</tr></thead>
        <tbody className="divide-y divide-border">
          {loading ? <tr><td colSpan={cols.length} className="p-8 text-center text-muted-foreground">Loading…</td></tr>
            : !rows?.length ? <tr><td colSpan={cols.length} className="p-8 text-center text-muted-foreground">{empty}</td></tr>
            : rows.map((r, i) => <tr key={i} className="hover:bg-muted/30">{cols.map((c) => <td key={c.h} className={cn('px-4 py-3 align-middle', c.className)}>{c.cell(r)}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}

export const Pager = ({ page, pages, onPage }: { page: number; pages?: number; onPage: (n: number) => void }) =>
  !pages || pages <= 1 ? null : (
    <div className="mt-4 flex items-center justify-end gap-2 text-sm">
      <button disabled={page <= 1} onClick={() => onPage(page - 1)} className="rounded-lg border border-border px-3 py-1.5 disabled:opacity-40">Prev</button>
      <span>Page {page} of {pages}</span>
      <button disabled={page >= pages} onClick={() => onPage(page + 1)} className="rounded-lg border border-border px-3 py-1.5 disabled:opacity-40">Next</button>
    </div>
  );

export const ORDER_STATUSES = ['pending', 'confirmed', 'processing', 'shipped', 'out_for_delivery', 'delivered', 'cancelled'];
export const when = formatDate;
