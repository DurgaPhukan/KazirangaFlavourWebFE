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
      className={`overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-primary/50 dark:hover:border-primary/30 group cursor-pointer border-border bg-card ${className}`}
      onClick={handleCardClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-muted/50 dark:bg-muted/20 aspect-square">
        <img
          src={product.image || product.images?.[0] || '/placeholder-product.jpg'}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />

        {/* Badges */}
        <div className="absolute top-2 sm:top-3 left-2 sm:left-3 flex gap-1 sm:gap-2 flex-wrap">
          {discount > 0 && (
            <Badge variant="destructive" className="text-xs px-1.5 sm:px-2">
              -{discount}%
            </Badge>
          )}
          {product.isFeatured && (
            <Badge variant="default" className="text-xs px-1.5 sm:px-2">
              Featured
            </Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className="absolute top-2 sm:top-3 right-2 sm:right-3 p-1.5 sm:p-2 rounded-full bg-white dark:bg-gray-800 shadow-md hover:bg-gray-100 dark:hover:bg-gray-700 transition touch-manipulation"
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        >
          <Heart
            className={`h-4 w-4 sm:h-5 sm:w-5 transition-colors ${
              isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-500 dark:text-gray-400'
            }`}
            aria-hidden="true"
          />
        </button>

        {/* Add to Cart Button (visible on hover for desktop, always visible on mobile) */}
        <div className={`absolute inset-0 bg-black/20 flex items-end justify-center pb-3 sm:pb-4 transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'sm:opacity-0 sm:pointer-events-none opacity-100'
        }`}>
          <button
            onClick={handleAddToCartClick}
            className="bg-primary text-primary-foreground px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg hover:bg-primary/90 transition-all transform translate-y-0 hover:translate-y-[-2px] flex items-center gap-2 shadow-lg text-xs sm:text-sm font-medium touch-manipulation"
          >
            <ShoppingCart className="h-3 w-3 sm:h-4 sm:w-4" />
            <span className="hidden xs:inline">Add to Cart</span>
            <span className="xs:hidden">Add</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4 space-y-2 sm:space-y-3">
        <h3 className="font-semibold text-sm sm:text-base text-foreground line-clamp-2 min-h-[40px] group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="text-xs text-muted-foreground line-clamp-2 hidden sm:block">{product.description}</p>

        {/* Price */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="text-lg sm:text-xl font-bold text-foreground">
            ₹{product.price.toFixed(2)}
          </span>
          {discount > 0 && (
            <span className="text-xs sm:text-sm text-muted-foreground line-through">
              ₹{((product.price * 100) / (100 - discount)).toFixed(2)}
            </span>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1.5 sm:gap-2 text-xs text-muted-foreground">
          <div className="flex text-yellow-400 dark:text-yellow-500">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-sm sm:text-base">{i < Math.floor(product.rating || 0) ? '★' : '☆'}</span>
            ))}
          </div>
          <span className="text-xs">({product.reviews || 0})</span>
        </div>
      </div>
    </Card>
  );
});

export default ProductCard;
