import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Package, 
  ShoppingCart, 
  Store,
  TrendingUp,
  Settings,
  Bell,
  User,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  FolderTree
} from 'lucide-react';
import { useState, useMemo, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '@/store';
import { logout } from '@/store/slices/authSlice';
import { ROUTES } from '@/constants';

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
}

export default function AdminSidebar() {
  const location = useLocation();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: NavItem[] = useMemo(() => [
    { label: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard size={20} /> },
    { label: 'Users', path: '/admin/users', icon: <Users size={20} /> },
    { label: 'Vendors', path: '/admin/vendors', icon: <Store size={20} /> },
    { label: 'Vendor Verification', path: '/admin/vendor-verification', icon: <ShieldCheck size={20} /> },
    { label: 'Products', path: '/admin/products', icon: <Package size={20} /> },
    { label: 'Orders', path: '/admin/orders', icon: <ShoppingCart size={20} /> },
    { label: 'Categories', path: '/admin/categories', icon: <FolderTree size={20} /> },
    { label: 'Analytics', path: '/admin/analytics', icon: <TrendingUp size={20} /> },
    { label: 'Settings', path: '/admin/settings', icon: <Settings size={20} /> },
  ], []);

  const handleLogout = useCallback(() => {
    dispatch(logout());
    window.location.href = ROUTES.LOGIN;
  }, [dispatch]);

  const isActive = useCallback((path: string) => location.pathname === path, [location.pathname]);

  const SidebarContent = () => (
    <>
      {/* Logo & Profile Section */}
      <div className="p-6 border-b border-light-border dark:border-dark-border">
        <Link to="/" className="flex items-center gap-2 mb-6">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">K</span>
          </div>
          <div>
            <h2 className="font-bold text-foreground">Kaziranga</h2>
            <p className="text-xs text-muted-foreground">Admin Panel</p>
          </div>
        </Link>

        {/* Admin Profile */}
        <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <User size={20} className="text-primary-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-foreground truncate">
              {user?.firstName} {user?.lastName}
            </p>
            <p className="text-xs text-muted-foreground">
              Administrator
            </p>
          </div>
          <button className="p-1 hover:bg-muted/80 rounded">
            <Bell size={18} className="text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            onClick={() => setIsMobileMenuOpen(false)}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              isActive(item.path)
                ? 'bg-primary text-primary-foreground shadow-md font-semibold'
                : 'text-foreground hover:bg-muted'
            }`}
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-border space-y-2">
        <Link
          to="/"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted transition-all"
        >
          <LayoutDashboard size={20} />
          <span className="font-medium">Client View</span>
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-destructive hover:bg-destructive/10 transition-all"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-light-surface dark:bg-dark-surface rounded-lg shadow-lg"
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex lg:flex-col w-64 bg-light-surface dark:bg-dark-surface border-r border-light-border dark:border-dark-border h-screen sticky top-0">
        <SidebarContent />
      </aside>

      {/* Sidebar - Mobile */}
      <aside
        className={`lg:hidden fixed top-0 left-0 z-40 w-64 h-screen bg-light-surface dark:bg-dark-surface border-r border-light-border dark:border-dark-border transform transition-transform duration-300 ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } flex flex-col`}
      >
        <SidebarContent />
      </aside>
    </>
  );
}
