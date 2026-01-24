import React, { useState, useEffect } from 'react';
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

  const fetchWishlist = async () => {
    try {
      setIsLoading(true);
      const items = await userApi.getWishlist();
      setWishlistItems(items);
    } catch (error) {
      console.error('Error fetching wishlist:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCart = async (product: Product) => {
    try {
      await cartApi.addItem(product.id, 1);
      alert('Product added to cart!');
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add to cart');
    }
  };

  const handleRemoveFromWishlist = async (product: Product) => {
    try {
      await userApi.removeFromWishlist(product.id);
      setWishlistItems((prev) => prev.filter((item) => item.id !== product.id));
    } catch (error) {
      console.error('Error removing from wishlist:', error);
      alert('Failed to remove from wishlist');
    }
  };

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
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center py-20">
            <FiHeart className="w-16 h-16 text-text-secondary mx-auto mb-4 opacity-50" />
            <h2 className="text-2xl font-bold text-on-surface mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-text-secondary mb-6">
              Start adding your favorite products!
            </p>
            <Link to="/products" className="text-primary hover:text-primary-dark font-medium">
              Browse Products
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-on-surface mb-2">My Wishlist</h1>
          <p className="text-text-secondary mb-8">
            You have {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} in your wishlist
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
