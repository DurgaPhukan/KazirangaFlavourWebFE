import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { FiHeart } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import ProductCard from '@/components/client/ProductCard';
import { userApi } from '@/services/api/userApi';
import { cartApi } from '@/services/api/cartApi';
import { Loader } from '@/components/common';
import type { Product } from '@/types';

const Wishlist: React.FC = () => {
  const [wishlistItems, setWishlistItems] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = useCallback(async () => {
    try {
      setIsLoading(true);
      const items = await userApi.getWishlist();
      setWishlistItems(items);
    } catch (error) {
      console.error('Error fetching wishlist:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleAddToCart = useCallback(async (product: Product) => {
    try {
      await cartApi.addItem(product.id, 1);
      alert('Product added to cart!');
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add to cart');
    }
  }, []);

  const handleRemoveFromWishlist = useCallback(async (product: Product) => {
    try {
      await userApi.removeFromWishlist(product.id);
      setWishlistItems((prev) => prev.filter((item) => item.id !== product.id));
    } catch (error) {
      console.error('Error removing from wishlist:', error);
      alert('Failed to remove from wishlist');
    }
  }, []);

  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <main className="flex-1 flex items-center justify-center">
          <Loader />
        </main>
      </div>
    );
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="text-center py-12 sm:py-20 max-w-md">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-muted/30 dark:bg-muted/10 flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <FiHeart className="w-8 h-8 sm:w-10 sm:h-10 text-muted-foreground" />
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8">
              Start adding your favorite products!
            </p>
            <Link to="/products">
              <button className="bg-primary text-primary-foreground px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors h-12 sm:h-auto touch-manipulation">
                Browse Products
              </button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2">My Wishlist</h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              You have {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} in your wishlist
            </p>
          </div>

          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {wishlistItems.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onAddToWishlist={handleRemoveFromWishlist}
                isWishlisted={true}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Wishlist;
