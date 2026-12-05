import { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { catalogApi } from '@/api/services';
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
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

function SearchBox({ className = '', onDone, autoFocus }: { className?: string; onDone?: () => void; autoFocus?: boolean }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [sp] = useSearchParams();
  const urlTerm = pathname === '/products' ? sp.get('search') || '' : '';
  const [q, setQ] = useState(urlTerm);
  const [dq, setDq] = useState('');
  const [focus, setFocus] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  // keep the box in sync with the URL (back/forward, clearing filters, header links)
  useEffect(() => { setQ(urlTerm); }, [urlTerm]);
  useEffect(() => { const t = setTimeout(() => setDq(q.trim()), 250); return () => clearTimeout(t); }, [q]);
  const { data: hits, isFetching } = useQuery({ queryKey: ['suggest', dq], queryFn: () => catalogApi.suggest(dq), enabled: dq.length >= 2, staleTime: 60_000 });

  const go = (term: string) => {
    navigate(`/products${term ? `?search=${encodeURIComponent(term)}` : ''}`);
    setFocus(false); ref.current?.blur(); onDone?.();
  };
  const showDrop = focus && dq.length >= 2;

  return (
    <form onSubmit={(e) => { e.preventDefault(); go(q.trim()); }} role="search" className={cn('relative', className)}>
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <input ref={ref} value={q} autoFocus={autoFocus} onChange={(e) => setQ(e.target.value)} onFocus={() => setFocus(true)} onBlur={() => setTimeout(() => setFocus(false), 150)}
        placeholder="Search tea, spices, rice…" aria-label="Search products" autoComplete="off" enterKeyHint="search" type="search"
        className="h-10 w-full rounded-full border border-border bg-card pl-10 pr-9 text-base outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/30 sm:text-sm [&::-webkit-search-cancel-button]:hidden" />
      {q && <button type="button" aria-label="Clear search" onMouseDown={(e) => e.preventDefault()} onClick={() => { setQ(''); ref.current?.focus(); if (urlTerm) go(''); }} className="absolute right-2 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-muted"><X className="h-3.5 w-3.5" /></button>}
      {showDrop && (
        <div onMouseDown={(e) => e.preventDefault()} className="absolute left-0 right-0 top-12 z-50 max-h-[70vh] overflow-y-auto rounded-2xl border border-border bg-card shadow-xl">
          {hits?.length ? hits.map((p) => (
            <Link key={p._id} to={`/products/${p._id}`} onClick={() => { setFocus(false); onDone?.(); }} className="flex items-center gap-3 px-3 py-2 hover:bg-muted">
              <img src={p.images?.[0] || FALLBACK_IMAGE} alt="" className="h-11 w-11 rounded-lg object-cover" />
              <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{p.name}</span><span className="text-xs text-muted-foreground">{formatINR(p.discountPrice || p.price)}</span></span>
            </Link>))
            : <p className="px-4 py-3 text-sm text-muted-foreground">{isFetching ? 'Searching…' : `No matches for “${dq}”`}</p>}
          <button type="button" onClick={() => go(dq)} className="block w-full border-t border-border px-4 py-3 text-left text-sm font-semibold text-primary hover:bg-muted">See all results for “{dq}” →</button>
        </div>)}
    </form>
  );
}

export default function Header() {
  const [openAt, setOpenAt] = useState<string | null>(null);
  const { user, isAuthenticated, dispatch } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  // the menu is open only for the page it was opened on, so any navigation closes it
  const open = openAt === pathname;
  const setOpen = (v: boolean) => setOpenAt(v ? pathname : null);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);

  const dash = user?.role === 'admin' ? '/admin' : user?.role === 'vendor' ? '/vendor' : null;
  const iconBtn = 'grid h-10 w-10 place-items-center rounded-full transition hover:bg-muted';

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-brand text-center text-xs font-medium text-white/90">
        <p className="mx-auto max-w-7xl truncate px-4 py-2">🌿 Free shipping above {formatINR(FREE_SHIPPING_THRESHOLD)}<span className="hidden sm:inline"> · Straight from Assam to your doorstep</span></p>
      </div>
      <div className="border-b border-border bg-background/90 backdrop-blur-lg">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-2 px-3 sm:h-16 sm:gap-4 sm:px-6 lg:px-8">
          <button className={cn(iconBtn, 'lg:hidden')} onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
          <Logo />
          <nav className="ml-6 hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <NavLink key={l.label} to={l.to} end className={({ isActive }) => cn('rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground', isActive && l.to === '/products' && 'text-foreground')}>{l.label}</NavLink>
            ))}
          </nav>
          <SearchBox className="ml-auto hidden max-w-xs flex-1 md:block" />
          <div className="ml-auto flex items-center md:ml-0 sm:gap-1">
            <span className="hidden sm:block"><ThemeToggle size="sm" /></span>
            <NotificationBell />
            <Link to="/wishlist" aria-label="Wishlist" className={cn(iconBtn, 'hidden sm:grid')}><Heart className="h-5 w-5" /></Link>
            <Link to="/cart" aria-label={`Cart${totalItems ? `, ${totalItems} items` : ''}`} className={cn(iconBtn, 'relative')}>
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold text-accent-foreground">{totalItems}</span>}
            </Link>
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="ml-1 grid h-9 w-9 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground sm:h-10 sm:w-10" aria-label="Account">{user.firstName?.[0]?.toUpperCase()}</button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>{user.firstName} {user.lastName}<p className="truncate text-xs font-normal text-muted-foreground">{user.email}</p></DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {dash && <DropdownMenuItem onClick={() => navigate(dash)}><LayoutDashboard className="mr-2" />Dashboard</DropdownMenuItem>}
                  <DropdownMenuItem onClick={() => navigate('/profile')}><User className="mr-2" />My profile</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/orders')}><Package className="mr-2" />My orders</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/wishlist')}><Heart className="mr-2" />Wishlist</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => { dispatch(logout()); navigate('/'); }}><LogOut className="mr-2" />Sign out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Link to="/login" aria-label="Sign in" className={cn(iconBtn, 'sm:hidden')}><User className="h-5 w-5" /></Link>
                <Link to="/login" className="ml-2 hidden h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 sm:inline-flex">Sign in</Link>
              </>
            )}
          </div>
        </div>
        {/* Phone: search always one tap away */}
        <div className="px-3 pb-3 md:hidden"><SearchBox /></div>
      </div>

      {/* Drawer menu (phone + tablet) */}
      {open && (
        <div className="absolute inset-x-0 top-full lg:hidden" role="dialog" aria-label="Menu">
          <div className="fixed inset-0 -z-10 bg-black/40" onClick={() => setOpen(false)} />
          <div className="max-h-[calc(100dvh-7.5rem)] space-y-1 overflow-y-auto border-b border-border bg-background px-4 pb-6 pt-3 shadow-xl">
            {links.map((l) => <NavLink key={l.label} to={l.to} end className="block rounded-lg px-3 py-3 text-base font-medium hover:bg-muted">{l.label}</NavLink>)}
            <div className="my-2 border-t border-border" />
            <Link to="/wishlist" className="flex items-center gap-3 rounded-lg px-3 py-3 text-base font-medium hover:bg-muted"><Heart className="h-5 w-5" />Wishlist</Link>
            {isAuthenticated && <Link to="/orders" className="flex items-center gap-3 rounded-lg px-3 py-3 text-base font-medium hover:bg-muted"><Package className="h-5 w-5" />My orders</Link>}
            <div className="flex items-center justify-between rounded-lg px-3 py-2 text-base font-medium"><span>Appearance</span><ThemeToggle size="sm" /></div>
            {!isAuthenticated && <Link to="/login" className="mt-2 block rounded-lg bg-primary px-3 py-3 text-center font-semibold text-primary-foreground">Sign in / Register</Link>}
          </div>
        </div>
      )}
    </header>
  );
}
