import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi';
import { Button } from '@/components/common/Button';
import { SEO, ScrollToTop } from '@/components/common';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('42.5');
  const [selectedColor, setSelectedColor] = useState(0);
  const [activeTab, setActiveTab] = useState<'details' | 'reviews' | 'discussion'>('details');

  // Mock product data - would come from API in real app
  const product = {
    id: id,
    name: 'Shoes Reebok Zig Kinetica 3',
    brand: 'Reebok',
    price: 199.00,
    rating: 4.8,
    totalReviews: 38,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=60',
    ],
    colors: [
      { name: 'Beige/Gray', class: 'bg-muted' },
      { name: 'Black', class: 'bg-foreground' },
      { name: 'Primary', class: 'bg-primary' },
    ],
    sizes: ['40.5', '41', '42', '42.5', '43', '44', '45', '46'],
    inStock: true,
    description: 'Excellent running shoes. It looks very clearly on the foot.',
  };

  const reviews = [
    {
      id: 1,
      author: 'Olivia M.',
      rating: 5,
      date: '3 months ago',
      text: 'Excellent running shoes. It looks very clearly on the foot.',
      likes: 46,
      dislikes: 3,
    },
    {
      id: 2,
      author: 'Ava B.',
      rating: 5,
      date: '1 month ago',
      text: 'Good shoes',
      likes: 10,
      dislikes: 1,
    },
    {
      id: 3,
      author: 'Samantha',
      rating: 4,
      date: '2 weeks ago',
      text: "It's suitable for running!",
      likes: 5,
      dislikes: 0,
    },
  ];

  const relatedProducts = [
    {
      id: '2',
      name: 'Nike Air Max',
      price: 180.00,
      image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=300&auto=format&fit=crop&q=60',
    },
    {
      id: '3',
      name: 'Adidas Ultraboost',
      price: 195.00,
      image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=300&auto=format&fit=crop&q=60',
    },
    {
      id: '4',
      name: 'Puma RS-X',
      price: 149.00,
      image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=300&auto=format&fit=crop&q=60',
    },
  ];

  const ratingBreakdown = [
    { stars: 5, count: 38, percentage: 100 },
    { stars: 4, count: 4, percentage: 11 },
    { stars: 3, count: 0, percentage: 0 },
    { stars: 2, count: 0, percentage: 0 },
    { stars: 1, count: 1, percentage: 3 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title={`${product.name} - ${product.brand}`}
        description={`Buy ${product.name} by ${product.brand} for ₹${product.price.toFixed(2)}. ${product.rating} star rating from ${product.totalReviews} reviews. Available in multiple sizes and colors.`}
        keywords={`${product.brand}, ${product.name}, buy online, shoes, footwear`}
        image={product.images[0]}
      />
      <ScrollToTop />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <button onClick={() => navigate('/')} className="hover:text-foreground">Home</button>
            <span>/</span>
            <button onClick={() => navigate('/products')} className="hover:text-foreground">Products</button>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Left: Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="bg-card border border-border rounded-lg overflow-hidden aspect-square">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square border-2 rounded-lg overflow-hidden transition-all ${
                    selectedImage === index
                      ? 'border-primary'
                      : 'border-border hover:border-primary/50'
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
          </div>

          {/* Right: Product Info */}
          <div className="space-y-6">
            {/* Brand & Title */}
            <div>
              <p className="text-sm text-muted-foreground mb-1">{product.brand}</p>
              <h1 className="text-3xl font-bold text-foreground mb-3">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? 'fill-yellow-500 text-yellow-500'
                          : 'text-muted-foreground'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} ({product.totalReviews} reviews)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="text-4xl font-bold text-foreground">
              ${product.price.toFixed(2)}
            </div>

            {/* Color Selection */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-3">Color</label>
              <div className="flex gap-3">
                {product.colors.map((color, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedColor(index)}
                    className={`w-12 h-12 rounded-full border-2 transition-all ${
                      selectedColor === index
                        ? 'border-primary ring-2 ring-primary/20'
                        : 'border-border hover:border-primary/50'
                    } ${color.class}`}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-3">Size</label>
              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 px-4 rounded-lg border transition-all font-medium ${
                      selectedSize === size
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-background text-foreground border-border hover:border-primary'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                size="lg"
                className="flex-1 gap-2"
              >
                <FiShoppingCart className="w-5 h-5" />
                Add to cart
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-4"
              >
                <FiHeart className="w-5 h-5" />
              </Button>
            </div>

            {/* Stock Status */}
            {product.inStock && (
              <p className="text-sm text-muted-foreground">
                ✓ Free shipping on orders over $99
              </p>
            )}
          </div>
        </div>

        {/* Tabs Section */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          {/* Tab Headers */}
          <div className="flex gap-8 border-b border-border mb-6">
            <button
              onClick={() => setActiveTab('details')}
              className={`pb-3 font-medium transition-colors relative ${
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
              className={`pb-3 font-medium transition-colors relative ${
                activeTab === 'reviews'
                  ? 'text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Reviews
              {activeTab === 'reviews' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('discussion')}
              className={`pb-3 font-medium transition-colors relative ${
                activeTab === 'discussion'
                  ? 'text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Discussion
              {activeTab === 'discussion' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === 'details' && (
            <div className="prose max-w-none">
              <p className="text-muted-foreground">{product.description}</p>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Rating Summary */}
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-5xl font-bold text-foreground mb-2">
                    {product.rating}
                  </div>
                  <div className="flex items-center justify-center gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <FiStar
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(product.rating)
                            ? 'fill-yellow-500 text-yellow-500'
                            : 'text-muted-foreground'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">{product.totalReviews} reviews</p>
                </div>

                {/* Rating Breakdown */}
                <div className="space-y-2">
                  {ratingBreakdown.map((rating) => (
                    <div key={rating.stars} className="flex items-center gap-3">
                      <span className="text-sm text-muted-foreground w-6">{rating.stars}</span>
                      <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                        <div
                          className="h-full bg-yellow-400"
                          style={{ width: `${rating.percentage}%` }}
                        />
                      </div>
                      <span className="text-sm text-muted-foreground w-8">{rating.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews List */}
              <div className="lg:col-span-2 space-y-6">
                {reviews.map((review) => (
                  <div key={review.id} className="border-b border-border pb-6 last:border-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-foreground">{review.author}</span>
                          <span className="text-sm text-muted-foreground">{review.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <FiStar
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? 'fill-yellow-500 text-yellow-500'
                                  : 'text-muted-foreground'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-3">{review.text}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
                        <span>👍</span>
                        <span>{review.likes}</span>
                      </button>
                      <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
                        <span>👎</span>
                        <span>{review.dislikes}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'discussion' && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No discussions yet. Be the first to start one!</p>
            </div>
          )}
        </div>

        {/* Related Products */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">You may also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <div
                key={relatedProduct.id}
                onClick={() => navigate(`/product/${relatedProduct.id}`)}
                className="bg-card border border-border rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-foreground mb-2">{relatedProduct.name}</h3>
                  <p className="text-xl font-bold text-foreground">
                    ${relatedProduct.price.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

