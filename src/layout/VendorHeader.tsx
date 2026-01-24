import React, { useState } from 'react';
import { Bell, Search, HelpCircle, LogOut, User, Settings, Package } from 'lucide-react';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '@/store';
import { logout } from '@/store/slices/authSlice';
import { useNavigate, Link } from 'react-router-dom';
import { ROUTES } from '@/constants';

const VendorHeader: React.FC = () => {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const user = useSelector((state: RootState) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Mock notifications - replace with real data
  const notifications = [
    { id: 1, message: 'New order received #1234', time: '5 min ago', unread: true },
    { id: 2, message: 'Product "Assam Tea" is low in stock', time: '1 hour ago', unread: true },
    { id: 3, message: 'Payment of ₹15,000 processed', time: '2 hours ago', unread: false },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  const handleLogout = () => {
    dispatch(logout());
    setIsProfileMenuOpen(false);
    navigate(ROUTES.LOGIN);
  };

  return (
    <header className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
      <div className="flex items-center justify-between px-6 py-3">
        {/* Left Section - Search */}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
            <input
              type="text"
              placeholder="Search products, orders..."
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
            />
          </div>
        </div>

        {/* Right Section - Actions */}
        <div className="flex items-center gap-3 ml-4">
          {/* Quick Actions */}
          <Link
            to="/vendor/add-product"
            className="hidden md:flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
          >
            <Package size={16} />
            Add Product
          </Link>

          {/* Help */}
          <button className="p-2 hover:bg-accent rounded-lg transition-colors">
            <HelpCircle size={20} className="text-muted-foreground" />
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className="relative p-2 hover:bg-accent rounded-lg transition-colors"
            >
              <Bell size={20} className="text-muted-foreground" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
              )}
            </button>

            {/* Notifications Dropdown */}
            {isNotificationsOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setIsNotificationsOpen(false)}
                ></div>
                <div className="absolute right-0 top-full mt-2 w-80 bg-card border border-border rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
                  <div className="p-4 border-b border-border">
                    <h3 className="font-semibold text-card-foreground">Notifications</h3>
                    {unreadCount > 0 && (
                      <p className="text-xs text-muted-foreground mt-1">
                        You have {unreadCount} unread notification{unreadCount > 1 ? 's' : ''}
                      </p>
                    )}
                  </div>
                  <div className="divide-y divide-border">
                    {notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`p-4 hover:bg-accent cursor-pointer transition-colors ${
                          notification.unread ? 'bg-primary/5' : ''
                        }`}
                      >
                        <p className="text-sm text-card-foreground">{notification.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 border-t border-border text-center">
                    <button className="text-sm text-primary hover:underline">View all notifications</button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Profile Menu */}
          <div className="relative">
            <button
              onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
              className="flex items-center gap-2 p-2 hover:bg-accent rounded-lg transition-colors"
            >
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <User size={16} className="text-white" />
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-card-foreground leading-tight">
                  {user?.name || `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || 'Vendor'}
                </p>
                <p className="text-xs text-muted-foreground">Vendor</p>
              </div>
            </button>

            {/* Profile Dropdown */}
            {isProfileMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setIsProfileMenuOpen(false)}
                ></div>
                <div className="absolute right-0 top-full mt-2 w-56 bg-card border border-border rounded-lg shadow-lg z-50">
                  <div className="p-4 border-b border-border">
                    <p className="font-semibold text-card-foreground">
                      {user?.name || `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || 'Vendor'}
                    </p>
                    <p className="text-sm text-muted-foreground">{user?.email || 'vendor@example.com'}</p>
                    <p className="text-xs text-muted-foreground mt-1 capitalize">Vendor Account</p>
                  </div>

                  <div className="py-2">
                    <Link
                      to={ROUTES.PROFILE}
                      onClick={() => setIsProfileMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 hover:bg-accent transition-colors"
                    >
                      <User size={16} className="text-muted-foreground" />
                      <span className="text-sm text-card-foreground">Profile</span>
                    </Link>
                    <Link
                      to="/vendor/settings"
                      onClick={() => setIsProfileMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 hover:bg-accent transition-colors"
                    >
                      <Settings size={16} className="text-muted-foreground" />
                      <span className="text-sm text-card-foreground">Settings</span>
                    </Link>
                    <Link
                      to={ROUTES.ORDERS}
                      onClick={() => setIsProfileMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 hover:bg-accent transition-colors"
                    >
                      <Package size={16} className="text-muted-foreground" />
                      <span className="text-sm text-card-foreground">My Orders</span>
                    </Link>
                  </div>

                  <div className="border-t border-border p-2">
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 w-full px-4 py-2 text-error hover:bg-accent rounded-md transition-colors"
                    >
                      <LogOut size={16} />
                      <span className="text-sm font-medium">Sign Out</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default VendorHeader;
