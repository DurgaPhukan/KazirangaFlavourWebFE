import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, LogOut, Package, PlusCircle, Receipt, Store, Tags, Users, BadgeCheck, ShoppingBag, Bell } from 'lucide-react';
import Logo from '@/components/common/Logo';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import NotificationBell from '@/components/common/NotificationBell';
import { useAuth } from '@/hooks';
import { logout } from '@/store/slices/authSlice';
import { cn } from '@/lib/utils';

const NAV = {
  vendor: [['/vendor', 'Overview', LayoutDashboard], ['/vendor/products', 'My products', Package], ['/vendor/add-product', 'Add product', PlusCircle], ['/vendor/orders', 'Orders', Receipt], ['/vendor/notifications', 'Notifications', Bell]],
  admin: [['/admin', 'Overview', LayoutDashboard], ['/admin/orders', 'Orders', Receipt], ['/admin/products', 'Products', ShoppingBag], ['/admin/categories', 'Categories', Tags], ['/admin/vendors', 'Sellers', BadgeCheck], ['/admin/users', 'Customers & users', Users], ['/admin/notifications', 'Notifications', Bell]],
} as const;

export default function DashboardLayout({ kind }: { kind: 'vendor' | 'admin' }) {
  const { user, dispatch } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-muted/40 lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="border-b border-border bg-card lg:min-h-screen lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between p-4 lg:block lg:p-6">
          <Logo />
          <p className="mt-0 text-xs font-bold uppercase tracking-[0.2em] text-accent lg:mt-4">{kind === 'admin' ? 'Admin console' : 'Seller centre'}</p>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:block lg:space-y-1 lg:pb-0">
          {NAV[kind].map(([to, label, Icon]) => (
            <NavLink key={to} to={to} end className={({ isActive }) => cn('flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground', isActive && 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground')}><Icon className="h-4 w-4" />{label}</NavLink>
          ))}
          <Link to="/" className="flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted"><Store className="h-4 w-4" />View store</Link>
        </nav>
      </aside>
      <div>
        <header className="flex items-center justify-end gap-2 border-b border-border bg-card px-4 py-2 sm:gap-3 sm:px-6 sm:py-3">
          <NotificationBell />
          <ThemeToggle size="sm" />
          <span className="hidden truncate text-sm text-muted-foreground sm:inline">{user?.firstName} {user?.lastName}</span>
          <button onClick={() => { dispatch(logout()); navigate('/login'); }} className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-primary"><LogOut className="h-4 w-4" />Sign out</button>
        </header>
        <main className="p-4 sm:p-6 lg:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
