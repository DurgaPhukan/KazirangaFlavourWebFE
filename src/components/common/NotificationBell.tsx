import { Bell, CheckCheck } from 'lucide-react';
import { notificationsPath, typeIcon } from '@/lib/notifications';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { notificationApi } from '@/api/services';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { formatDateTime } from '@/lib/orders';
import { useAuth } from '@/hooks';
import { cn } from '@/lib/utils';

export default function NotificationBell() {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { data: unread = 0 } = useQuery({ queryKey: ['notifications', 'unread'], queryFn: notificationApi.unread, enabled: isAuthenticated });
  const { data: items = [] } = useQuery({ queryKey: ['notifications', 'list'], queryFn: notificationApi.list, enabled: isAuthenticated });
  const refresh = () => qc.invalidateQueries({ queryKey: ['notifications'] });
  const read = useMutation({ mutationFn: notificationApi.markRead, onSuccess: refresh });
  const readAll = useMutation({ mutationFn: notificationApi.markAll, onSuccess: refresh });
  if (!isAuthenticated) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`} className="relative grid h-10 w-10 place-items-center rounded-full transition hover:bg-muted">
          <Bell className="h-5 w-5" />
          {unread > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold text-accent-foreground">{unread > 9 ? '9+' : unread}</span>}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <p className="font-display text-base font-semibold">Notifications</p>
          {unread > 0 && <button onClick={() => readAll.mutate()} className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"><CheckCheck className="h-3.5 w-3.5" />Mark all read</button>}
        </div>
        <div className="max-h-96 overflow-y-auto">
          {items.length === 0 ? <p className="px-4 py-8 text-center text-sm text-muted-foreground">You're all caught up 🍃</p> : items.map((n) => (
            <button key={n._id} onClick={() => { if (!n.isRead) read.mutate(n._id); if (n.actionUrl) navigate(n.actionUrl); }}
              className={cn('flex w-full gap-3 border-b border-border px-4 py-3 text-left last:border-0 hover:bg-muted', !n.isRead && 'bg-primary/5')}>
              {(() => { const Icon = typeIcon(n.type); return <span className={cn('relative mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/10 text-primary')}><Icon className="h-4 w-4" />{!n.isRead && <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-accent" />}</span>; })()}
              <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{n.title}</span><span className="block text-sm text-muted-foreground">{n.message}</span><span className="mt-1 block text-xs text-muted-foreground">{formatDateTime(n.createdAt)}</span></span>
            </button>))}
        </div>
        <button onClick={() => navigate(notificationsPath(user?.role))} className="w-full border-t border-border px-4 py-2.5 text-center text-sm font-semibold text-primary hover:bg-muted">View all notifications</button>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
