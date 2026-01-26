import React, { useState, useCallback } from 'react';
import { Search, HelpCircle, LogOut, User, Settings, Shield } from 'lucide-react';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { NotificationBell } from '@/components/common';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '@/store';
import { logout } from '@/store/slices/authSlice';
import { useNavigate, Link } from 'react-router-dom';
import { ROUTES } from '@/constants';

const AdminHeader: React.FC = () => {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const user = useSelector((state: RootState) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = useCallback(() => {
    dispatch(logout());
    setIsProfileMenuOpen(false);
    navigate(ROUTES.LOGIN);
  }, [dispatch, navigate]);

  return (
    <header className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
      <div className="flex items-center justify-between px-6 py-3">
        {/* Left Section - Title & Search */}
        <div className="flex items-center gap-4 flex-1">
          <div className="flex items-center gap-2">
            <Shield size={24} className="text-error" />
            <h1 className="text-lg font-bold text-card-foreground hidden md:block">Admin Panel</h1>
          </div>
          
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
            <input
              type="text"
              placeholder="Search users, vendors, products..."
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-error/50 text-sm"
            />
          </div>
        </div>

        {/* Right Section - Actions */}
        <div className="flex items-center gap-3 ml-4">
          {/* System Status Indicator */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-success/10 text-success rounded-full">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-xs font-medium">System Online</span>
          </div>

          {/* Help */}
          <button className="p-2 hover:bg-accent rounded-lg transition-colors">
            <HelpCircle size={20} className="text-muted-foreground" />
          </button>

          {/* Notifications */}
          <NotificationBell />

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Profile Menu */}
          <div className="relative">
            <button
              onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
              className="flex items-center gap-2 p-2 hover:bg-accent rounded-lg transition-colors"
            >
              <div className="w-8 h-8 bg-error rounded-full flex items-center justify-center">
                <User size={16} className="text-white" />
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-card-foreground leading-tight">
                  {user?.name || `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || 'Admin'}
                </p>
                <p className="text-xs text-muted-foreground">Administrator</p>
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
                      {user?.name || `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || 'Admin'}
                    </p>
                    <p className="text-sm text-muted-foreground">{user?.email || 'admin@example.com'}</p>
                    <p className="text-xs text-muted-foreground mt-1 capitalize">Administrator</p>
                  </div>

                  <div className="py-2">
                    <Link
                      to="/admin/settings"
                      onClick={() => setIsProfileMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 hover:bg-accent transition-colors"
                    >
                      <User size={16} className="text-muted-foreground" />
                      <span className="text-sm text-card-foreground">Profile Settings</span>
                    </Link>
                    <Link
                      to="/admin/settings"
                      onClick={() => setIsProfileMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 hover:bg-accent transition-colors"
                    >
                      <Settings size={16} className="text-muted-foreground" />
                      <span className="text-sm text-card-foreground">Settings</span>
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

export default AdminHeader;
