import React, { useState, useCallback, useMemo } from 'react';
import { FiMenu, FiX, FiShoppingCart, FiHeart, FiUser, FiLogOut, FiSettings, FiPackage, FiShield } from 'react-icons/fi';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { NotificationBell } from '@/components/common';
import { Button } from '@/components/common/Button';
import { ROUTES } from '@/constants';
import { useAuth } from '@/hooks';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '@/store';
import { logout } from '@/store/slices/authSlice';

/**
 * Client Header Component
 * Shopping-focused navigation for customer portal
 * Features: Cart, Wishlist, Product Categories, User Menu
 */
const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItemCount = useSelector((state: RootState) => state.cart.totalItems);
  const wishlistCount = useSelector((state: RootState) => state.wishlist.items.length);

  const navLinks = useMemo(() => [
    { label: 'Home', href: ROUTES.HOME },
    { label: 'Products', href: ROUTES.PRODUCTS },
    { label: 'Categories', href: `${ROUTES.PRODUCTS}#categories` },
  ], []);

  const handleLogout = useCallback(() => {
    dispatch(logout());
    setIsProfileMenuOpen(false);
    setIsMobileMenuOpen(false);
    navigate(ROUTES.LOGIN);
  }, [dispatch, navigate]);

  const getRoleBasedMenuItems = useMemo(() => {
    if (!user) return [];
    
    const commonItems = [
      { label: 'Profile', icon: <FiUser />, path: ROUTES.PROFILE },
      { label: 'My Orders', icon: <FiPackage />, path: ROUTES.ORDERS },
    ];

    const roleSpecificItems = {
      customer: [
        { label: 'Wishlist', icon: <FiHeart />, path: ROUTES.WISHLIST },
      ],
      vendor: [
        { label: 'Vendor Dashboard', icon: <FiSettings />, path: ROUTES.VENDOR_DASHBOARD },
      ],
      admin: [
        { label: 'Admin Dashboard', icon: <FiShield />, path: ROUTES.ADMIN_DASHBOARD },
      ],
    };

    return [...commonItems, ...(roleSpecificItems[user.role] || [])];
  }, [user]);

  return (
    <header 
      className="sticky top-0 z-40 w-full border-b shadow-sm bg-background dark:bg-background border-border backdrop-blur-sm bg-background/95 dark:bg-background/95"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to={ROUTES.HOME} className="flex items-center gap-2 flex-shrink-0">
          <img
            src="https://images.unsplash.com/photo-1494253109108-2e30c049369b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8YnJhbmR8ZW58MHx8MHx8fDA%3D"
            alt="Kaziranga Flavours Logo"
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg object-cover flex-shrink-0"
          />
          <div className="hidden sm:flex flex-col">
            <span className="font-bold text-foreground text-lg">Kaziranga</span>
            <span className="text-xs text-muted-foreground">Flavours</span>
          </div>
        </Link>

        {/* Navigation - Desktop */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Cart Icon - Always visible */}
          <Link
            to={ROUTES.CART}
            className="relative p-2 rounded-lg transition-colors text-foreground bg-muted hover:bg-accent"
            aria-label={`Shopping cart with ${cartItemCount} items`}
          >
            <FiShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-xs text-primary-foreground rounded-full flex items-center justify-center font-semibold">
                {cartItemCount > 9 ? '9+' : cartItemCount}
              </span>
            )}
          </Link>

          <ThemeToggle size="sm" />

          {isAuthenticated && <NotificationBell />}

          {isAuthenticated ? (
            <>
              {/* Wishlist Icon */}
              <Link
                to={ROUTES.WISHLIST}
                className="relative p-2 rounded-lg transition-colors text-foreground bg-muted hover:bg-accent hidden sm:flex"
                aria-label={`Wishlist with ${wishlistCount} items`}
              >
                <FiHeart className="w-5 h-5 sm:w-6 sm:h-6" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
                )}
              </Link>

              {/* User Menu */}
              <div className="relative pl-2 sm:pl-3 lg:pl-4 border-l border-border">
                <button
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity touch-manipulation"
                  aria-label="User menu"
                >
                  <div className="w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {user?.name?.charAt(0) || user?.firstName?.charAt(0) || 'U'}
                  </div>
                  <div className="hidden lg:block text-left max-w-[150px]">
                    <p className="text-sm font-medium text-foreground truncate">
                      {user?.name || `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || 'User'}
                    </p>
                    <p className="text-xs text-muted-foreground capitalize">{user?.role || 'Guest'}</p>
                  </div>
                </button>

                {/* Dropdown Menu */}
                {isProfileMenuOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40"
                      onClick={() => setIsProfileMenuOpen(false)}
                    />
                    <div className="fixed sm:absolute right-2 sm:right-0 top-16 sm:top-full mt-0 sm:mt-2 w-[calc(100vw-1rem)] xs:w-72 sm:w-56 bg-card border border-border rounded-lg shadow-lg z-50 overflow-hidden max-h-[calc(100vh-5rem)] overflow-y-auto">
                      {/* User Info */}
                      <div className="p-3 sm:p-4 border-b border-border">
                        <p className="font-semibold text-card-foreground text-sm sm:text-base truncate">
                          {user?.name || `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || 'User'}
                        </p>
                        <p className="text-xs sm:text-sm text-muted-foreground truncate">{user?.email || 'No email'}</p>
                        <p className="text-xs text-muted-foreground mt-1 capitalize">
                          {user?.role || 'Guest'} Account
                        </p>
                      </div>

                      {/* Menu Items */}
                      <div className="py-1 sm:py-2">
                        {getRoleBasedMenuItems.map((item, index) => (
                          <Link
                            key={index}
                            to={item.path}
                            onClick={() => setIsProfileMenuOpen(false)}
                            className="flex items-center gap-3 px-3 sm:px-4 py-3 sm:py-2 text-card-foreground hover:bg-accent transition-colors touch-manipulation text-sm sm:text-base"
                          >
                            <span className="text-muted-foreground text-lg sm:text-base">{item.icon}</span>
                            <span>{item.label}</span>
                          </Link>
                        ))}
                      </div>

                      {/* Logout */}
                      <div className="border-t border-border">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-3 sm:px-4 py-3 text-destructive hover:bg-destructive/10 transition-colors touch-manipulation text-sm sm:text-base"
                        >
                          <FiLogOut className="text-lg sm:text-base" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </>
          ) : (
            <div className="hidden md:flex gap-2">
              <Button
                onClick={() => navigate('/login')}
                variant="default"
                size="default"
              >
                Sign In
              </Button>
              <Button
                onClick={() => navigate('/register')}
                variant="default"
                size="default"
              >
                Sign Up
              </Button>
            </div>
          )}

          {/* Mobile Menu Button */}
          <Button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <FiX className="w-6 h-6" />
            ) : (
              <FiMenu className="w-6 h-6" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/20 dark:bg-black/40 z-30 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          
          {/* Menu Panel */}
          <div 
            className="fixed top-[60px] left-0 right-0 bottom-0 md:hidden w-full px-4 py-4 space-y-2 bg-background dark:bg-background border-t border-border z-40 overflow-y-auto"
          >
            {/* Navigation Links */}
            <nav className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="block px-4 py-3 text-foreground hover:bg-accent hover:text-accent-foreground rounded-md transition-colors font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {isAuthenticated ? (
              <>
                {/* User Info */}
                <div className="flex items-center gap-3 p-4 my-3 border-y border-border bg-muted/30 dark:bg-muted/10 rounded-lg">
                  <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                    {user?.name?.charAt(0) || user?.firstName?.charAt(0) || 'U'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground truncate">
                      {user?.name || `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || 'User'}
                    </p>
                    <p className="text-sm text-muted-foreground">{user?.email}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 capitalize">{user?.role || 'Guest'}</p>
                  </div>
                </div>

                {/* Role-based Menu Items */}
                <nav className="space-y-1">
                  {getRoleBasedMenuItems.map((item, index) => (
                    <Link
                      key={index}
                      to={item.path}
                      className="flex items-center gap-3 px-4 py-3 text-foreground hover:bg-accent hover:text-accent-foreground rounded-md transition-colors font-medium"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <span className="text-muted-foreground text-lg">{item.icon}</span>
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </nav>

                <Button
                  onClick={handleLogout}
                  variant="ghost"
                  size="lg"
                  className="w-full justify-start text-destructive hover:bg-destructive/10 hover:text-destructive mt-2 h-12"
                >
                  <FiLogOut className="w-5 h-5 mr-3" />
                  Sign Out
                </Button>
              </>
            ) : (
              <div className="flex flex-col gap-2 pt-2">
                <Button
                  onClick={() => {
                    navigate('/login');
                    setIsMobileMenuOpen(false);
                  }}
                  variant="outline"
                  size="lg"
                  className="w-full h-12"
                >
                  Sign In
                </Button>
                <Button
                  onClick={() => {
                    navigate('/register');
                    setIsMobileMenuOpen(false);
                  }}
                  variant="default"
                  size="lg"
                  className="w-full h-12"
                >
                  Sign Up
                </Button>
              </div>
            )}
          </div>
        </>
      )}
    </header>
  );
};

export default Header;
