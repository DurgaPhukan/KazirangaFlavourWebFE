import React, { useState, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, ShoppingCart } from 'lucide-react';
import type { Product } from '@/types';
import type { RootState } from '@/store';
import { addToCart } from '@/store/slices/cartSlice';
import { toggleWishlist } from '@/store/slices/wishlistSlice';
import { addToast } from '@/store/slices/toastSlice';

interface ProductCardProps {
  product: Product;
  className?: string;
}

const ProductCard = React.memo<ProductCardProps>(function ProductCard({
  product,
  className = '',
}) {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isWishlisted = useSelector((state: RootState) => 
    state.wishlist.items.includes(product.id)
  );
  
  const discount = useMemo(() => product.discountPercent || 0, [product.discountPercent]);

  const handleCardClick = useCallback(() => {
    navigate(`/product/${product.id}`);
  }, [navigate, product.id]);

  const handleWishlistClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(toggleWishlist(product.id));
    dispatch(addToast({
      type: isWishlisted ? 'info' : 'success',
      message: isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!',
    }));
  }, [dispatch, product.id, isWishlisted]);

  const handleAddToCartClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(addToCart({ 
      productId: product.id,
      product,
      quantity: 1,
      price: product.discountPrice || product.price,
    }));
    dispatch(addToast({
      type: 'success',
      message: 'Added to cart!',
    }));
  }, [dispatch, product]);

  const handleMouseEnter = useCallback(() => setIsHovered(true), []);
  const handleMouseLeave = useCallback(() => setIsHovered(false), []);

  return (
    <Card 
      className={`overflow-hidden transition-all duration-500 hover:shadow-2xl hover:border-primary/50 dark:hover:border-primary/40 group cursor-pointer border-border/50 bg-gradient-to-br from-card to-card/80 hover:-translate-y-2 ${className}`}
      onClick={handleCardClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gradient-to-br from-muted/50 to-muted/20 aspect-square">
        <img
          src={product.image || product.images?.[0] || '/placeholder-product.jpg'}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-125"
          loading="lazy"
        />

        {/* Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {/* Badges */}
        <div className="absolute top-2 sm:top-3 left-2 sm:left-3 flex flex-col gap-1.5 sm:gap-2">
          {discount > 0 && (
            <Badge variant="destructive" className="text-xs sm:text-sm px-2 py-1 font-bold shadow-lg backdrop-blur-sm bg-red-500/95">
              {discount}% OFF
            </Badge>
          )}
          {product.isFeatured && (
            <Badge variant="default" className="text-xs px-2 py-1 font-semibold shadow-md bg-primary/95">
              Featured
            </Badge>
          )}
          {product.stock < 10 && product.stock > 0 && (
            <Badge variant="secondary" className="text-xs px-2 py-1 font-semibold shadow-md bg-orange-500/95 text-white">
              Only {product.stock} left
            </Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-2 sm:top-3 right-2 sm:right-3 p-2 sm:p-2.5 rounded-full bg-white/95 dark:bg-gray-900/95 shadow-xl hover:scale-110 transition-all duration-300 backdrop-blur-sm z-20 ${
            isWishlisted ? 'ring-2 ring-red-500' : ''
          }`}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        >
          <Heart
            className={`h-4 w-4 sm:h-5 sm:w-5 transition-all duration-300 ${
              isWishlisted ? 'fill-red-500 text-red-500 scale-110' : 'text-gray-600 dark:text-gray-300'
            }`}
            aria-hidden="true"
          />
        </button>

        {/* Quick Actions (visible on hover) */}
        <div className={`absolute inset-x-0 bottom-0 p-3 sm:p-4 transition-all duration-300 ${
          isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 sm:translate-y-full sm:opacity-0'
        }`}>
          <button
            onClick={handleAddToCartClick}
            className="w-full bg-primary text-primary-foreground px-4 py-2.5 sm:py-3 rounded-xl hover:bg-primary/90 transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-2xl text-sm sm:text-base font-bold backdrop-blur-sm"
          >
            <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5" />
            Add to Bag
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4 space-y-2 sm:space-y-2.5">
        {/* Product Name */}
        <h3 className="font-bold text-sm sm:text-base text-foreground line-clamp-2 min-h-[40px] group-hover:text-primary transition-colors leading-snug">
          {product.name}
        </h3>
        
        {/* Description - Hidden on mobile */}
        <p className="text-xs text-muted-foreground line-clamp-1 hidden sm:block">
          {product.description}
        </p>

        {/* Price Section */}
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="text-xl sm:text-2xl font-black text-foreground">
            ₹{(product.discountPrice || product.price).toFixed(0)}
          </span>
          {discount > 0 && (
            <>
              <span className="text-sm sm:text-base text-muted-foreground line-through font-medium">
                ₹{product.price.toFixed(0)}
              </span>
              <span className="text-xs sm:text-sm text-green-600 dark:text-green-400 font-bold">
                Save ₹{(product.price - (product.discountPrice || product.price)).toFixed(0)}
              </span>
            </>
          )}
        </div>

        {/* Rating & Reviews */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-green-600/10 dark:bg-green-500/20 border border-green-600/20">
            <span className="text-sm sm:text-base font-bold text-green-700 dark:text-green-400">
              {(product.rating || 0).toFixed(1)}
            </span>
            <span className="text-yellow-500 text-sm">★</span>
          </div>
          <span className="text-xs sm:text-sm text-muted-foreground">
            ({product.reviews || product.reviewCount || 0} {(product.reviews || product.reviewCount || 0) === 1 ? 'review' : 'reviews'})
          </span>
        </div>

        {/* Stock Status */}
        {product.stock === 0 ? (
          <p className="text-xs sm:text-sm font-semibold text-red-600 dark:text-red-400">Out of Stock</p>
        ) : product.stock < 10 && (
          <p className="text-xs sm:text-sm font-semibold text-orange-600 dark:text-orange-400">
            Hurry! Only {product.stock} left
          </p>
        )}
      </div>
    </Card>
  );
});

export default ProductCard;
