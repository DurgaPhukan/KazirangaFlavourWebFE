import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi';
import { Button } from '@/components/common/Button';
import { SEO, ScrollToTop, Loader } from '@/components/common';
import { productsApi } from '@/services/api/productsApi';
import { addToCart } from '@/store/slices/cartSlice';
import { toggleWishlist } from '@/store/slices/wishlistSlice';
import { addToast } from '@/store/slices/toastSlice';
import type { Product } from '@/types';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'reviews' | 'discussion'>('details');

  // Fetch product details
  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) {
        setError('Product ID not found');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError(null);
        const productData = await productsApi.getProductById(id);
        setProduct(productData);
      } catch (err: any) {
        console.error('Error fetching product:', err);
        setError(err.response?.data?.message || 'Failed to load product');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = useCallback(() => {
    if (!product) return;
    
    dispatch(addToCart({ 
      productId: product.id,
      product,
      quantity,
      price: product.discountPrice || product.price,
    }));
    dispatch(addToast({
      type: 'success',
      message: `Added ${quantity} item(s) to cart!`,
    }));
  }, [dispatch, product, quantity]);

  const handleWishlistToggle = useCallback(() => {
    if (!product) return;
    
    dispatch(toggleWishlist(product.id));
    dispatch(addToast({
      type: 'success',
      message: 'Added to wishlist!',
    }));
  }, [dispatch, product]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            {error || 'Product not found'}
          </h2>
          <Button onClick={() => navigate('/products')}>
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  const discount = product.discountPercent || 0;
  const originalPrice = product.discountPrice 
    ? product.price 
    : undefined;

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title={product.name}
        description={product.description}
        keywords={`${product.name}, ${product.category}, buy online`}
        image={product.images?.[0] || product.image}
      />
      <ScrollToTop />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        {/* Breadcrumb */}
        <div className="mb-4 sm:mb-6">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground flex-wrap">
            <button onClick={() => navigate('/')} className="hover:text-foreground transition-colors">Home</button>
            <span>/</span>
            <button onClick={() => navigate('/products')} className="hover:text-foreground transition-colors">Products</button>
            <span>/</span>
            <span className="text-foreground truncate max-w-[200px] sm:max-w-none">{product.name}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
          {/* Left: Image Gallery */}
          <div className="space-y-3 sm:space-y-4">
            {/* Main Image */}
            <div className="bg-card dark:bg-card border border-border rounded-lg overflow-hidden aspect-square">
              <img
                src={product.images?.[selectedImage] || product.image || '/placeholder-product.jpg'}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnail Images */}
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square border-2 rounded-lg overflow-hidden transition-all touch-manipulation ${
                      selectedImage === index
                        ? 'border-primary ring-2 ring-primary/20'
                        : 'border-border hover:border-primary/50 dark:border-border/50'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info */}
          <div className="space-y-4 sm:space-y-6">
            {/* Category & Title */}
            <div>
              {typeof product.category === 'string' && (
                <p className="text-xs sm:text-sm text-muted-foreground mb-1">{product.category}</p>
              )}
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2 sm:mb-3">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      className={`w-3 h-3 sm:w-4 sm:h-4 ${
                        i < Math.floor(product.rating || 0)
                          ? 'fill-yellow-500 text-yellow-500 dark:fill-yellow-400 dark:text-yellow-400'
                          : 'text-muted-foreground'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs sm:text-sm text-muted-foreground">
                  {product.rating?.toFixed(1) || '0.0'} ({product.reviewCount || product.reviews || 0} reviews)
                </span>
              </div>
            </div>

            {/* Price */}
            <div>
              <div className="flex items-center gap-3">
                <span className="text-3xl sm:text-4xl font-bold text-foreground">
                  ₹{(product.discountPrice || product.price).toFixed(2)}
                </span>
                {discount > 0 && originalPrice && (
                  <>
                    <span className="text-xl text-muted-foreground line-through">
                      ₹{originalPrice.toFixed(2)}
                    </span>
                    <span className="bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
                      -{discount}%
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Product Details */}
            {(product.weight || product.unit) && (
              <div className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Weight: </span>
                {product.weight} {product.unit}
              </div>
            )}

            {/* Quantity Selector */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2 sm:mb-3">Quantity</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  className="w-10 h-10 rounded-lg border border-border bg-background hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  -
                </button>
                <span className="text-lg font-semibold w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                  className="w-10 h-10 rounded-lg border border-border bg-background hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  +
                </button>
                <span className="text-sm text-muted-foreground">
                  {product.stock} available
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 sm:gap-3">
              <Button
                size="lg"
                className="flex-1 gap-2 h-12 sm:h-auto touch-manipulation"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                <FiShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="hidden xs:inline">
                  {product.stock === 0 ? 'Out of Stock' : 'Add to cart'}
                </span>
                <span className="xs:hidden">
                  {product.stock === 0 ? 'Out of Stock' : 'Add'}
                </span>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-3 sm:px-4 h-12 sm:h-auto touch-manipulation"
                onClick={handleWishlistToggle}
                aria-label="Add to wishlist"
              >
                <FiHeart className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            </div>

            {/* Stock Status */}
            {product.stock > 0 && (
              <p className="text-xs sm:text-sm text-green-600 dark:text-green-400 flex items-center gap-2">
                <span>✓</span> In Stock
              </p>
            )}
          </div>
        </div>

        {/* Tabs Section */}
        <div className="bg-card dark:bg-card border border-border rounded-lg p-4 sm:p-6 mb-6 sm:mb-8">
          {/* Tab Headers */}
          <div className="flex gap-4 sm:gap-8 border-b border-border mb-4 sm:mb-6 overflow-x-auto scrollbar-hide">
            <button
              onClick={() => setActiveTab('details')}
              className={`pb-3 font-medium transition-colors relative whitespace-nowrap text-sm sm:text-base ${
                activeTab === 'details'
                  ? 'text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Details
              {activeTab === 'details' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-3 font-medium transition-colors relative whitespace-nowrap text-sm sm:text-base ${
                activeTab === 'reviews'
                  ? 'text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Reviews ({product.reviewCount || product.reviews || 0})
              {activeTab === 'reviews' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === 'details' && (
            <div className="prose max-w-none">
              <p className="text-sm sm:text-base text-muted-foreground whitespace-pre-wrap">
                {product.description}
              </p>
              
              {/* Additional Product Info */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Product Details</h3>
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Category:</dt>
                      <dd className="text-foreground">{typeof product.category === 'string' ? product.category : 'N/A'}</dd>
                    </div>
                    {product.weight && (
                      <div className="flex justify-between">
                        <dt className="text-muted-foreground">Weight:</dt>
                        <dd className="text-foreground">{product.weight} {product.unit}</dd>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Stock:</dt>
                      <dd className="text-foreground">{product.stock} units</dd>
                    </div>
                  </dl>
                </div>
                
                {product.tags && product.tags.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {product.tags.map((tag, index) => (
                        <span 
                          key={index}
                          className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="text-center py-12">
              <div className="mb-6">
                <div className="text-5xl font-bold text-foreground mb-2">
                  {product.rating?.toFixed(1) || '0.0'}
                </div>
                <div className="flex items-center justify-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating || 0)
                          ? 'fill-yellow-500 text-yellow-500 dark:fill-yellow-400 dark:text-yellow-400'
                          : 'text-muted-foreground'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  Based on {product.reviewCount || product.reviews || 0} reviews
                </p>
              </div>
              <p className="text-muted-foreground">Reviews will be displayed here once customers start reviewing this product.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

