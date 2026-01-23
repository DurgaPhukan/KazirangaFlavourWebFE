import React, { useState } from 'react';
import Header from '@/layout/Header';
import Footer from '@/layout/Footer';
import { dummyProducts } from '@/constants/dummyData';
import { FiHeart } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import ProductCard from '@/components/client/ProductCard';

const Wishlist: React.FC = () => {
  const [wishlist, setWishlist] = useState([dummyProducts[0].id, dummyProducts[3].id]);

  const wishlistedProducts = dummyProducts.filter((p) => wishlist.includes(p.id));

  const handleAddToCart = (product: typeof dummyProducts[0]) => {
    console.log('Added to cart:', product);
  };

  const handleRemoveFromWishlist = (product: typeof dummyProducts[0]) => {
    setWishlist((prev) => prev.filter((id) => id !== product.id));
  };

  if (wishlistedProducts.length === 0) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Header />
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
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-on-surface mb-2">My Wishlist</h1>
          <p className="text-text-secondary mb-8">
            You have {wishlistedProducts.length} {wishlistedProducts.length === 1 ? 'item' : 'items'} in your wishlist
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlistedProducts.map((product) => (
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

      <Footer />
    </div>
  );
};

export default Wishlist;
