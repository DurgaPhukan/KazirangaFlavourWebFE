import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { CheckCheck, Trash2, X } from 'lucide-react';
import { notificationApi, type AppNotification } from '@/api/services';
import { TYPE_META, typeIcon } from '@/lib/notifications';
import { formatDateTime } from '@/lib/orders';
import { useAuth } from '@/hooks';
import { usePageTitle } from '@/hooks/usePageTitle';
import { cn } from '@/lib/utils';

const dayKey = (iso: string) => {
  const d = new Date(iso); const t = new Date(); const y = new Date(); y.setDate(t.getDate() - 1);
  if (d.toDateString() === t.toDateString()) return 'Today';
  if (d.toDateString() === y.toDateString()) return 'Yesterday';
  return 'Earlier';
};

export default function Notifications({ embedded = false }: { embedded?: boolean }) {
  usePageTitle('Notifications');
  const { user } = useAuth();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [type, setType] = useState('');
  const q = useInfiniteQuery({
    queryKey: ['notifications', 'page', unreadOnly, type],
    initialPageParam: 1,
    queryFn: ({ pageParam }) => notificationApi.page({ page: pageParam, type, unreadOnly }),
    getNextPageParam: (last, all) => (all.length < last.pagination.totalPages ? all.length + 1 : undefined),
  });
  const refresh = () => qc.invalidateQueries({ queryKey: ['notifications'] });
  const read = useMutation({ mutationFn: notificationApi.markRead, onSuccess: refresh });
  const readAll = useMutation({ mutationFn: notificationApi.markAll, onSuccess: refresh });
  const remove = useMutation({ mutationFn: notificationApi.remove, onSuccess: refresh });
  const clear = useMutation({ mutationFn: notificationApi.clearRead, onSuccess: refresh });

  const items = useMemo(() => q.data?.pages.flatMap((p) => p.notifications) ?? [], [q.data]);
  const groups = useMemo(() => {
    const g: Record<string, AppNotification[]> = {};
    items.forEach((n) => (g[dayKey(n.createdAt)] ||= []).push(n));
    return ['Today', 'Yesterday', 'Earlier'].filter((k) => g[k]).map((k) => [k, g[k]] as const);
  }, [items]);
  const types = user?.role === 'customer' ? ['order', 'promotion', 'system'] : Object.keys(TYPE_META);

  const chip = (active: boolean) => cn('rounded-full border px-3.5 py-1.5 text-xs font-semibold transition', active ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card hover:bg-muted');

  return (
    <div className={embedded ? '' : 'container mx-auto max-w-3xl px-4 py-10'}>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="font-display text-3xl font-semibold">Notifications</h1><p className="text-sm text-muted-foreground">Updates about your orders and account</p></div>
        <div className="flex gap-2">
          <button onClick={() => readAll.mutate()} className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs font-semibold hover:bg-muted"><CheckCheck className="h-3.5 w-3.5" />Mark all read</button>
          <button onClick={() => clear.mutate()} className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs font-semibold hover:bg-muted"><Trash2 className="h-3.5 w-3.5" />Clear read</button>
        </div>
      </div>
      <div className="mb-5 flex flex-wrap gap-2">
        <button className={chip(!unreadOnly)} onClick={() => setUnreadOnly(false)}>All</button>
        <button className={chip(unreadOnly)} onClick={() => setUnreadOnly(true)}>Unread</button>
        <span className="mx-1 w-px bg-border" />
        <button className={chip(!type)} onClick={() => setType('')}>Any type</button>
        {types.map((t) => <button key={t} className={chip(type === t)} onClick={() => setType(t)}>{TYPE_META[t]?.label ?? t}</button>)}
      </div>

      {q.isLoading ? <div className="h-48 animate-pulse rounded-2xl bg-muted" /> : items.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border py-16 text-center text-muted-foreground">Nothing here — you're all caught up 🍃</p>
      ) : groups.map(([label, list]) => (
        <section key={label} className="mb-6">
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</h2>
          <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
            {list.map((n) => {
              const Icon = typeIcon(n.type);
              return (
                <li key={n._id} className={cn('group flex items-start gap-3 px-4 py-3.5', !n.isRead && 'bg-primary/5')}>
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary"><Icon className="h-4 w-4" /></span>
                  <button className="min-w-0 flex-1 text-left" onClick={() => { if (!n.isRead) read.mutate(n._id); if (n.actionUrl) navigate(n.actionUrl); }}>
                    <span className="flex items-center gap-2 text-sm font-semibold">{n.title}{!n.isRead && <span className="h-2 w-2 rounded-full bg-accent" />}</span>
                    <span className="block text-sm text-muted-foreground">{n.message}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">{formatDateTime(n.createdAt)}</span>
                  </button>
                  <button aria-label="Delete notification" onClick={() => remove.mutate(n._id)} className="rounded-md p-1.5 text-muted-foreground opacity-60 transition hover:bg-muted hover:opacity-100 group-hover:opacity-100"><X className="h-4 w-4" /></button>
                </li>);
            })}
          </ul>
        </section>))}
      {q.hasNextPage && <button onClick={() => q.fetchNextPage()} disabled={q.isFetchingNextPage} className="mx-auto block rounded-lg border border-border bg-card px-5 py-2 text-sm font-semibold hover:bg-muted">{q.isFetchingNextPage ? 'Loading…' : 'Load more'}</button>}
    </div>
  );
}
