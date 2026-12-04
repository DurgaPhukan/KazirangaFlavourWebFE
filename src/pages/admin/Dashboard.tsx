import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { AlertTriangle, ArrowDownRight, ArrowUpRight, Clock, Store } from 'lucide-react';
import { adminApi } from '@/api/dashboard';
import { PageTitle, Pill } from '@/components/common/Dash';
import RevenueChart from '@/components/common/RevenueChart';
import { FALLBACK_IMAGE, formatINR } from '@/lib/format';
import { LABEL, formatDateTime } from '@/lib/orders';
import { cn } from '@/lib/utils';

const Delta = ({ now, prev, label }: { now: number; prev: number; label: string }) => {
  if (!prev && !now) return <p className="mt-1 text-xs text-muted-foreground">{label}: no activity</p>;
  if (!prev) return <p className="mt-1 text-xs font-semibold text-success">New activity {label}</p>;
  const pct = Math.round(((now - prev) / prev) * 100);
  const up = pct >= 0;
  return <p className={cn('mt-1 inline-flex items-center gap-0.5 text-xs font-semibold', up ? 'text-success' : 'text-destructive')}>{up ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}{Math.abs(pct)}% <span className="font-normal text-muted-foreground">{label}</span></p>;
};

const Card = ({ title, action, children, className }: { title: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) => (
  <section className={cn('rounded-2xl border border-border bg-card p-5', className)}>
    <div className="mb-4 flex items-center justify-between"><h2 className="font-display text-lg font-semibold">{title}</h2>{action}</div>{children}
  </section>
);

export default function AdminDashboard() {
  const { data: d, isLoading } = useQuery({ queryKey: ['admin', 'insights'], queryFn: adminApi.insights });
  const { data: dash } = useQuery({ queryKey: ['admin', 'dash'], queryFn: adminApi.dashboard });
  const s = dash?.stats;
  if (isLoading || !d) return <><PageTitle title="Overview" /><div className="h-72 animate-pulse rounded-2xl bg-muted" /></>;

  const statuses = Object.entries(d.statusCounts).filter(([k]) => k !== 'null' && LABEL[k]);
  const maxStatus = Math.max(1, ...statuses.map(([, n]) => n));
  const awaiting = d.statusCounts.pending ?? 0;

  const kpis = [
    { label: 'Revenue today', value: formatINR(d.today.revenue), delta: <Delta now={d.today.revenue} prev={d.yesterday.revenue} label="vs yesterday" /> },
    { label: 'Orders today', value: d.today.orders, delta: <Delta now={d.today.orders} prev={d.yesterday.orders} label="vs yesterday" /> },
    { label: 'Revenue · 7 days', value: formatINR(d.week.revenue), delta: <Delta now={d.week.revenue} prev={d.prevWeek.revenue} label="vs previous 7 days" /> },
    { label: 'Customers', value: s?.totalCustomers ?? '–', delta: <p className="mt-1 text-xs text-muted-foreground">{s ? `${s.activeProducts} products · ${s.activeVendors} sellers` : ' '}</p> },
  ];

  return (
    <>
      <PageTitle title="Overview" sub="Live view of the marketplace — updates as orders come in" />

      {(awaiting > 0 || d.pendingSellers > 0 || d.lowStock.length > 0) && (
        <div className="mb-6 grid gap-3 sm:grid-cols-3">
          {awaiting > 0 && <Link to="/admin/orders" className="flex items-center gap-3 rounded-2xl border border-warning/40 bg-warning/10 p-4 transition hover:border-warning"><Clock className="h-5 w-5 text-warning" /><span className="text-sm"><b>{awaiting}</b> order{awaiting > 1 ? 's' : ''} awaiting confirmation</span></Link>}
          {d.pendingSellers > 0 && <Link to="/admin/vendors" className="flex items-center gap-3 rounded-2xl border border-info/40 bg-info/10 p-4 transition hover:border-info"><Store className="h-5 w-5 text-info" /><span className="text-sm"><b>{d.pendingSellers}</b> seller application{d.pendingSellers > 1 ? 's' : ''} to review</span></Link>}
          {d.lowStock.length > 0 && <Link to="/admin/products" className="flex items-center gap-3 rounded-2xl border border-destructive/40 bg-destructive/10 p-4 transition hover:border-destructive"><AlertTriangle className="h-5 w-5 text-destructive" /><span className="text-sm"><b>{d.lowStock.length}</b> product{d.lowStock.length > 1 ? 's' : ''} low on stock</span></Link>}
        </div>)}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => <div key={k.label} className="rounded-2xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">{k.label}</p><p className="mt-2 font-display text-3xl font-semibold">{k.value}</p>{k.delta}</div>)}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Card title="Revenue · last 14 days" action={<span className="text-xs text-muted-foreground">excludes cancelled & returned</span>}><RevenueChart data={d.series} /></Card>
        <Card title="Orders by status">
          <ul className="space-y-3">
            {statuses.map(([k, n]) => (
              <li key={k}><div className="mb-1 flex justify-between text-sm"><span>{LABEL[k]}</span><b>{n}</b></div><div className="h-2 rounded-full bg-muted"><div className="h-2 rounded-full bg-primary" style={{ width: `${(n / maxStatus) * 100}%` }} /></div></li>))}
          </ul>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card title="Recent orders" action={<Link to="/admin/orders" className="text-xs font-semibold text-primary hover:underline">View all</Link>} className="lg:col-span-1">
          <ul className="divide-y divide-border">
            {d.recentOrders.map((o) => (
              <li key={o._id} className="flex items-center justify-between gap-2 py-2.5 text-sm"><div className="min-w-0"><p className="font-semibold">{o.orderId}</p><p className="truncate text-xs text-muted-foreground">{o.customerId?.firstName} {o.customerId?.lastName} · {formatDateTime(o.createdAt)}</p></div><div className="text-right"><p className="font-semibold">{formatINR(o.finalPrice)}</p><Pill>{o.status}</Pill></div></li>))}
          </ul>
        </Card>
        <Card title="Best sellers">
          <ul className="space-y-3">
            {d.topProducts.length === 0 && <p className="text-sm text-muted-foreground">No sales yet.</p>}
            {d.topProducts.map((p, i) => (
              <li key={p._id} className="flex items-center gap-3 text-sm"><span className="w-4 text-muted-foreground">{i + 1}</span><img src={p.image || FALLBACK_IMAGE} alt="" className="h-10 w-10 rounded-lg object-cover" /><span className="min-w-0 flex-1"><span className="block truncate font-medium">{p.name}</span><span className="text-xs text-muted-foreground">{formatINR(p.revenue)} revenue</span></span><b>{p.units} sold</b></li>))}
          </ul>
        </Card>
        <Card title="Low stock" action={<Link to="/admin/products" className="text-xs font-semibold text-primary hover:underline">Manage</Link>}>
          <ul className="space-y-3">
            {d.lowStock.length === 0 && <p className="text-sm text-muted-foreground">All products are well stocked 👍</p>}
            {d.lowStock.map((p) => (
              <li key={p._id} className="flex items-center gap-3 text-sm"><img src={p.images?.[0] || FALLBACK_IMAGE} alt="" className="h-10 w-10 rounded-lg object-cover" /><span className="min-w-0 flex-1 truncate font-medium">{p.name}</span><span className={cn('rounded-full px-2.5 py-1 text-xs font-bold', p.stock === 0 ? 'bg-destructive/15 text-destructive' : 'bg-warning/15 text-warning')}>{p.stock === 0 ? 'Sold out' : `${p.stock} left`}</span></li>))}
          </ul>
        </Card>
      </div>
    </>
  );
}
