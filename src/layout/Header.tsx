import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { catalogApi } from '@/api/services';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, LogOut, Menu, Package, Search, ShoppingBag, User, X, LayoutDashboard } from 'lucide-react';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import NotificationBell from '@/components/common/NotificationBell';
import Logo from '@/components/common/Logo';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useAuth, useCart } from '@/hooks';
import { logout } from '@/store/slices/authSlice';
import { FALLBACK_IMAGE, FREE_SHIPPING_THRESHOLD, formatINR } from '@/lib/format';
import { cn } from '@/lib/utils';

const links = [
  { label: 'Shop All', to: '/products' },
  { label: 'Tea', to: '/products?search=tea' },
  { label: 'Spices', to: '/products?search=spice' },
  { label: 'Our Story', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [dq, setDq] = useState('');
  const [focus, setFocus] = useState(false);
  useEffect(() => { const t = setTimeout(() => setDq(q.trim()), 250); return () => clearTimeout(t); }, [q]);
  const { data: hits } = useQuery({ queryKey: ['suggest', dq], queryFn: () => catalogApi.suggest(dq), enabled: dq.length >= 2, staleTime: 60_000 });
  const { user, isAuthenticated, dispatch } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/products${q.trim() ? `?search=${encodeURIComponent(q.trim())}` : ''}`);
    setOpen(false);
  };
  const dash = user?.role === 'admin' ? '/admin' : user?.role === 'vendor' ? '/vendor' : null;

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-brand text-center text-xs font-medium text-white/90">
        <p className="mx-auto max-w-7xl px-4 py-2">🌿 Free shipping on orders above {formatINR(FREE_SHIPPING_THRESHOLD)} · Straight from Assam to your doorstep</p>
      </div>
      <div className="border-b border-border bg-background/85 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
          <Logo />
          <nav className="ml-6 hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <NavLink key={l.label} to={l.to} end className={({ isActive }) => cn('rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground', isActive && l.to === '/products' && 'text-foreground')}>{l.label}</NavLink>
            ))}
          </nav>
          <form onSubmit={search} className="relative ml-auto hidden max-w-xs flex-1 md:block">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} onFocus={() => setFocus(true)} onBlur={() => setTimeout(() => setFocus(false), 150)} placeholder="Search tea, spices, rice…" aria-label="Search products" autoComplete="off"
              className="h-10 w-full rounded-full border border-border bg-card pl-10 pr-4 text-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/30" />
            {focus && dq.length >= 2 && (
              <div className="absolute left-0 right-0 top-12 z-50 overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
                {hits?.length ? hits.map((p) => (
                  <Link key={p._id} to={`/products/${p._id}`} onClick={() => setQ('')} className="flex items-center gap-3 px-3 py-2 hover:bg-muted">
                    <img src={p.images?.[0] || FALLBACK_IMAGE} alt="" className="h-10 w-10 rounded-lg object-cover" />
                    <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{p.name}</span><span className="text-xs text-muted-foreground">{formatINR(p.discountPrice || p.price)}</span></span>
                  </Link>)) : <p className="px-4 py-3 text-sm text-muted-foreground">No matches for “{dq}”</p>}
                <Link to={`/products?search=${encodeURIComponent(dq)}`} className="block border-t border-border px-4 py-2.5 text-sm font-semibold text-primary hover:bg-muted">See all results →</Link>
              </div>)}
          </form>
          <div className="ml-auto flex items-center gap-1 md:ml-0">
            <ThemeToggle size="sm" />
            <NotificationBell />
            <Link to="/wishlist" aria-label="Wishlist" className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-muted"><Heart className="h-5 w-5" /></Link>
            <Link to="/cart" aria-label="Cart" className="relative grid h-10 w-10 place-items-center rounded-full transition hover:bg-muted">
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold text-accent-foreground">{totalItems}</span>}
            </Link>
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="ml-1 grid h-10 w-10 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground" aria-label="Account">{user.firstName?.[0]?.toUpperCase()}</button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>{user.firstName} {user.lastName}<p className="truncate text-xs font-normal text-muted-foreground">{user.email}</p></DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {dash && <DropdownMenuItem onClick={() => navigate(dash)}><LayoutDashboard className="mr-2" />Dashboard</DropdownMenuItem>}
                  <DropdownMenuItem onClick={() => navigate('/profile')}><User className="mr-2" />My profile</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/orders')}><Package className="mr-2" />My orders</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => { dispatch(logout()); navigate('/'); }}><LogOut className="mr-2" />Sign out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link to="/login" className="ml-2 hidden h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 sm:inline-flex">Sign in</Link>
            )}
          </div>
        </div>
        {open && (
          <div className="space-y-1 border-t border-border bg-background px-4 pb-4 pt-3 lg:hidden">
            <form onSubmit={search} className="relative mb-2 md:hidden">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" className="h-10 w-full rounded-full border border-border bg-card pl-10 pr-4 text-sm outline-none" />
            </form>
            {links.map((l) => <Link key={l.label} to={l.to} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 font-medium hover:bg-muted">{l.label}</Link>)}
            {!isAuthenticated && <Link to="/login" onClick={() => setOpen(false)} className="block rounded-lg bg-primary px-3 py-2.5 text-center font-semibold text-primary-foreground">Sign in</Link>}
          </div>
        )}
      </div>
    </header>
  );
}
