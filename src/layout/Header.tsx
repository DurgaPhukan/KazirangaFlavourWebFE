import React, { useState } from 'react';
import { FiMenu, FiX, FiShoppingCart, FiHeart, FiUser, FiLogOut, FiSettings, FiPackage, FiShield } from 'react-icons/fi';
import { ThemeToggle } from '@/components/common/ThemeToggle';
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

  const navLinks = [
    { label: 'Home', href: ROUTES.HOME },
    { label: 'Products', href: ROUTES.PRODUCTS },
    { label: 'Categories', href: `${ROUTES.PRODUCTS}#categories` },
  ];

  const handleLogout = () => {
    dispatch(logout());
    setIsProfileMenuOpen(false);
    setIsMobileMenuOpen(false);
    navigate(ROUTES.LOGIN);
  };

  const getRoleBasedMenuItems = () => {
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
  };

  return (
    <header 
      className="sticky top-0 z-40 w-full border-b shadow-sm bg-secondary border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between">
        {/* Logo */}
        <Link to={ROUTES.HOME} className="flex items-center gap-2">
          <img
            src="https://images.unsplash.com/photo-1494253109108-2e30c049369b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8YnJhbmR8ZW58MHx8MHx8fDA%3D"
            alt="Kaziranga Flavours Logo"
            className="w-8 h-8 rounded-lg object-cover flex-shrink-0"
          />
          <div className="hidden sm:flex flex-col">
            <span className="font-bold text-secondary-foreground">Kaziranga</span>
            <span className="text-xs text-secondary-foreground opacity-80">Flavours</span>
          </div>
        </Link>

        {/* Navigation - Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-secondary-foreground hover:opacity-80 transition-opacity font-medium"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {/* Cart Icon - Always visible */}
          <Link
            to={ROUTES.CART}
            className="relative p-2 rounded-lg transition-colors text-secondary-foreground bg-secondary/80 hover:bg-secondary/70"
            aria-label={`Shopping cart with ${cartItemCount} items`}
          >
            <FiShoppingCart className="w-6 h-6" />
            {cartItemCount > 0 && (
              <span className="absolute top-1 right-1 w-5 h-5 bg-primary text-xs text-primary-foreground rounded-full flex items-center justify-center font-semibold">
                {cartItemCount}
              </span>
            )}
          </Link>

          <ThemeToggle size="sm" />

          {isAuthenticated ? (
            <>
              {/* Wishlist Icon */}
              <Link
                to={ROUTES.WISHLIST}
                className="relative p-2 rounded-lg transition-colors text-secondary-foreground bg-secondary/80 hover:bg-secondary/70"
                aria-label={`Wishlist with ${wishlistCount} items`}
              >
                <FiHeart className="w-6 h-6" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
                )}
              </Link>

              {/* User Menu */}
              <div className="hidden md:block relative pl-4 border-l border-border">
                <button
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                >
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    {user?.name?.charAt(0) || user?.firstName?.charAt(0) || 'U'}
                  </div>
                  <div className="hidden lg:block text-left">
                    <p className="text-sm font-medium text-secondary-foreground">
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
                    <div className="absolute right-0 top-full mt-2 w-56 bg-card border border-border rounded-lg shadow-lg z-50 overflow-hidden">
                      {/* User Info */}
                      <div className="p-4 border-b border-border">
                        <p className="font-semibold text-card-foreground">
                          {user?.name || `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || 'User'}
                        </p>
                        <p className="text-sm text-muted-foreground">{user?.email || 'No email'}</p>
                        <p className="text-xs text-muted-foreground mt-1 capitalize">
                          {user?.role || 'Guest'} Account
                        </p>
                      </div>

                      {/* Menu Items */}
                      <div className="py-2">
                        {getRoleBasedMenuItems().map((item, index) => (
                          <Link
                            key={index}
                            to={item.path}
                            onClick={() => setIsProfileMenuOpen(false)}
                            className="flex items-center gap-3 px-4 py-2 text-card-foreground hover:bg-accent transition-colors"
                          >
                            <span className="text-muted-foreground">{item.icon}</span>
                            <span>{item.label}</span>
                          </Link>
                        ))}
                      </div>

                      {/* Logout */}
                      <div className="border-t border-border">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-4 py-3 text-destructive hover:bg-destructive/10 transition-colors"
                        >
                          <FiLogOut />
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
        <div 
          className="md:hidden w-full px-4 sm:px-6 lg:px-8 py-4 space-y-4 border-t bg-secondary border-border"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="block text-secondary-foreground hover:opacity-80 transition-opacity font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          {isAuthenticated ? (
            <>
              {/* User Info */}
              <div className="flex items-center gap-3 py-3 border-y border-border">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  {user?.name?.charAt(0) || user?.firstName?.charAt(0) || 'U'}
                </div>
                <div>
                  <p className="font-semibold text-secondary-foreground">
                    {user?.name || `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || 'User'}
                  </p>
                  <p className="text-xs text-muted-foreground capitalize">{user?.role || 'Guest'}</p>
                </div>
              </div>

              {/* Role-based Menu Items */}
              {getRoleBasedMenuItems().map((item, index) => (
                <Link
                  key={index}
                  to={item.path}
                  className="flex items-center gap-3 text-secondary-foreground hover:opacity-80 transition-opacity font-medium py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className="text-muted-foreground">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              ))}

              <Button
                onClick={handleLogout}
                variant="ghost"
                size="default"
                className="w-full justify-start text-destructive hover:bg-destructive/10"
              >
                <FiLogOut className="w-5 h-5 mr-2" />
                Sign Out
              </Button>
            </>
          ) : (
            <div className="flex gap-2 pt-2">
              <Button
                onClick={() => {
                  navigate('/login');
                  setIsMobileMenuOpen(false);
                }}
                variant="default"
                size="default"
                className="flex-1"
              >
                Sign In
              </Button>
              <Button
                onClick={() => {
                  navigate('/register');
                  setIsMobileMenuOpen(false);
                }}
                variant="default"
                size="default"
                className="flex-1"
              >
                Sign Up
              </Button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
