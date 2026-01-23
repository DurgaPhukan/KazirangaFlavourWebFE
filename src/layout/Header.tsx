import React, { useState } from 'react';
import { FiMenu, FiX, FiShoppingCart, FiHeart, FiUser, FiLogOut } from 'react-icons/fi';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { Button } from '@/components/common/Button';
import { ROUTES } from '@/constants';
import { useAuth } from '@/hooks';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const cartItemCount = useSelector((state: RootState) => state.cart.totalItems);
  const wishlistCount = useSelector((state: RootState) => state.wishlist.items.length);

  const navLinks = [
    { label: 'Home', href: ROUTES.HOME },
    { label: 'Products', href: ROUTES.PRODUCTS },
    { label: 'Categories', href: ROUTES.PRODUCTS },
  ];

  const handleLogout = () => {
    // TODO: Implement logout
    setIsMobileMenuOpen(false);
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
              >
                <FiHeart className="w-6 h-6" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
                )}
              </Link>

              {/* User Menu */}
              <div 
                className="hidden md:flex items-center gap-2 pl-4 border-l border-border"
              >
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                  {user?.name?.charAt(0) || user?.firstName?.charAt(0) || 'U'}
                </div>
                <div className="hidden lg:block">
                  <p className="text-sm font-medium text-secondary-foreground">
                    {user?.name || `${user?.firstName} ${user?.lastName}`}
                  </p>
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                </div>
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
              <Link
                to={ROUTES.PROFILE}
                className="flex items-center gap-2 text-secondary-foreground hover:opacity-80 transition-opacity font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <FiUser className="w-5 h-5" />
                Profile
              </Link>
              <Button
                onClick={handleLogout}
                variant="ghost"
                size="default"
                className="w-full justify-start"
              >
                <FiLogOut className="w-5 h-5" />
                Logout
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
