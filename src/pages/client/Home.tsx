import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, Truck, Award, Lock, Gift, Headphones } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { Button, SEO, ScrollToTop, Loader } from '@/components/common';
import ProductCard from '@/components/client/ProductCard';
import { productsApi } from '@/services/api/productsApi';
import { categoryApi } from '@/services/api/categoryApi';
import type { Product, Category } from '@/types';

const Home: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [showcaseCategories, setShowcaseCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const bannerSlides = useMemo(() => [
    {
      title: 'SUMMER COLLECTION 2026',
      discount: '40% OFF',
      description: 'Discover the latest trends in ethnic wear',
      subtitle: 'Premium Assamese traditional products',
      image: 'https://plus.unsplash.com/premium_photo-1664392147011-2a720f214e01?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D',
      cta: 'Shop Now',
      link: '/products',
    },
    {
      title: 'AUTHENTIC FLAVOURS',
      discount: '30% OFF',
      description: 'Taste the authentic flavours of Assam',
      subtitle: 'Traditional spices and tea collection',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D',
      cta: 'Explore Collection',
      link: '/products?category=spices',
    },
    {
      title: 'HANDCRAFTED WITH LOVE',
      discount: '50% OFF',
      description: 'Unique handmade products from local artisans',
      subtitle: 'Limited edition handicrafts',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D',
      cta: 'Shop Handicrafts',
      link: '/products?category=handicrafts',
    },
  ], []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
  }, [bannerSlides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length);
  }, [bannerSlides.length]);

  // Auto-slide effect
  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      nextSlide();
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [nextSlide, isPaused]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [productsResponse, categoriesResponse] = await Promise.all([
          productsApi.getFeaturedProducts(1, 8),
          categoryApi.getCategories(1, 6),
        ]);
        
        setFeaturedProducts(productsResponse.data || []);
        setShowcaseCategories(categoriesResponse.data || []);
      } catch (error) {
        console.error('Error fetching home page data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <SEO 
        title="Home"
        description="Discover authentic ethnic products and traditional food from Assam. Browse our collection of premium tea, spices, handicrafts, and traditional wear."
        keywords="assamese products, assam tea, handicrafts, spices, traditional wear, ethnic products"
      />
      <ScrollToTop />

      <main className="flex-1">
        {/* Hero Banner Section */}
        <section className="relative bg-gradient-to-br from-primary/5 via-background to-secondary/5 dark:from-primary/10 dark:via-background dark:to-secondary/10 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
            <div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* Left Content */}
              <div className="space-y-6 sm:space-y-8 order-2 lg:order-1 z-10">
                <div className="space-y-3 sm:space-y-4">
                  <div className="inline-block">
                    <p className="text-sm sm:text-base font-bold text-primary uppercase tracking-wider px-4 py-2 bg-primary/10 rounded-full">
                      {bannerSlides[currentSlide].title}
                    </p>
                  </div>
                  <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-foreground leading-none">
                    {bannerSlides[currentSlide].discount}
                  </h1>
                </div>
                <div className="space-y-3">
                  <p className="text-lg sm:text-xl md:text-2xl text-foreground font-semibold">
                    {bannerSlides[currentSlide].description}
                  </p>
                  <p className="text-base sm:text-lg text-muted-foreground">
                    {bannerSlides[currentSlide].subtitle}
                  </p>
                </div>
                <Link to={bannerSlides[currentSlide].link || '/products'}>
                  <Button className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground hover:from-primary/90 hover:to-primary/70 w-full sm:w-auto px-8 sm:px-12 py-4 h-14 text-lg font-bold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                    {bannerSlides[currentSlide].cta || 'Shop Now'}
                    <FiArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>

              {/* Right Image */}
              <div className="relative order-1 lg:order-2 group">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
                <img
                  src={bannerSlides[currentSlide].image}
                  alt={bannerSlides[currentSlide].title}
                  className="relative w-full h-72 sm:h-96 lg:h-[500px] object-cover rounded-2xl shadow-2xl transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />

                {/* Navigation Arrows */}
                <button
                  onClick={(e) => { e.stopPropagation(); prevSlide(); }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/95 dark:bg-gray-900/95 text-foreground rounded-full p-3 sm:p-4 hover:bg-primary hover:text-primary-foreground transition-all shadow-xl backdrop-blur-sm opacity-0 group-hover:opacity-100 hover:scale-110"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); nextSlide(); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/95 dark:bg-gray-900/95 text-foreground rounded-full p-3 sm:p-4 hover:bg-primary hover:text-primary-foreground transition-all shadow-xl backdrop-blur-sm opacity-0 group-hover:opacity-100 hover:scale-110"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>

                {/* Progress Indicators */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
                  {bannerSlides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      aria-label={`Go to slide ${index + 1}`}
                      className="relative group/dot"
                    >
                      <div className={`h-2 rounded-full transition-all duration-500 ${
                        index === currentSlide ? 'bg-primary w-12' : 'bg-border/50 w-2 hover:bg-border'
                      }`} />
                      {index === currentSlide && (
                        <div className="absolute inset-0 h-2 bg-primary rounded-full animate-pulse" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Bar */}
        <section className="bg-gradient-to-r from-card via-card/95 to-card border-y border-border/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 py-8 sm:py-10">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8">
              <div className="flex flex-col items-center text-center p-4 rounded-xl hover:bg-gradient-to-br hover:from-primary/10 hover:to-primary/5 dark:hover:from-primary/20 dark:hover:to-primary/10 transition-all duration-300 group cursor-pointer">
                <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <Truck className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <p className="font-bold text-sm sm:text-base text-foreground mt-3">Free Delivery</p>
                <p className="text-xs text-muted-foreground mt-1.5 hidden sm:block">Orders above ₹999</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 rounded-xl hover:bg-gradient-to-br hover:from-primary/10 hover:to-primary/5 dark:hover:from-primary/20 dark:hover:to-primary/10 transition-all duration-300 group cursor-pointer">
                <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <Award className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <p className="font-bold text-sm sm:text-base text-foreground mt-3">Easy Returns</p>
                <p className="text-xs text-muted-foreground mt-1.5 hidden sm:block">7 days return policy</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 rounded-xl hover:bg-gradient-to-br hover:from-primary/10 hover:to-primary/5 dark:hover:from-primary/20 dark:hover:to-primary/10 transition-all duration-300 group cursor-pointer">
                <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <Lock className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <p className="font-bold text-sm sm:text-base text-foreground mt-3">Secure Payment</p>
                <p className="text-xs text-muted-foreground mt-1.5 hidden sm:block">100% secure checkout</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 rounded-xl hover:bg-gradient-to-br hover:from-primary/10 hover:to-primary/5 dark:hover:from-primary/20 dark:hover:to-primary/10 transition-all duration-300 group cursor-pointer">
                <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <Headphones className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <p className="font-bold text-sm sm:text-base text-foreground mt-3">24/7 Support</p>
                <p className="text-xs text-muted-foreground mt-1.5 hidden sm:block">Always here to help</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 rounded-xl hover:bg-gradient-to-br hover:from-primary/10 hover:to-primary/5 dark:hover:from-primary/20 dark:hover:to-primary/10 transition-all duration-300 group cursor-pointer col-span-2 sm:col-span-1">
                <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <Gift className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <p className="font-bold text-sm sm:text-base text-foreground mt-3">Gift Wrapping</p>
                <p className="text-xs text-muted-foreground mt-1.5 hidden sm:block">Free gift service</p>
              </div>
            </div>
          </div>
        </section>

        {/* Today Deals / Featured Products */}
        <section className="py-12 sm:py-16 lg:py-20 bg-background relative">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 sm:mb-10 lg:mb-12 gap-4">
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground mb-2">
                  Today's Deals
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground">Handpicked products just for you</p>
              </div>
              <Link
                to="/products"
                className="group flex items-center gap-2 text-primary hover:text-primary/80 font-bold text-base sm:text-lg transition-all px-6 py-3 rounded-full hover:bg-primary/10"
              >
                View all 
                <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Products Grid */}
            <div className="relative">
              {isLoading ? (
                <div className="flex justify-center items-center py-12">
                  <Loader />
                </div>
              ) : featuredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                  {featuredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No featured products available</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Shop by Category */}
        <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-muted/20 via-background to-muted/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 sm:mb-10 lg:mb-12 gap-4">
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground mb-2">
                  Shop by Category
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground">Explore our premium collections</p>
              </div>
              <Link
                to="/products"
                className="group flex items-center gap-2 text-primary hover:text-primary/80 font-bold text-base sm:text-lg transition-all px-6 py-3 rounded-full hover:bg-primary/10"
              >
                View all 
                <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5 lg:gap-6">
              {isLoading ? (
                <div className="col-span-full flex justify-center items-center py-12">
                  <Loader />
                </div>
              ) : showcaseCategories.length > 0 ? (
                showcaseCategories.map((category) => (
                  <Link
                    key={category.id}
                    to={`/products?category=${category.slug}`}
                    className="group"
                  >
                    <Card className="h-full overflow-hidden hover:shadow-2xl hover:border-primary dark:hover:border-primary/50 transition-all duration-500 border-2 border-border/50 hover:-translate-y-2 bg-gradient-to-br from-card to-card/80 backdrop-blur-sm">
                      <CardContent className="p-0 flex flex-col h-full">
                        <div className="aspect-square overflow-hidden bg-gradient-to-br from-muted/50 to-muted/20 relative">
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                          <img
                            src={category.image}
                            alt={category.name}
                            className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700 ease-out"
                          />
                        </div>
                        <div className="p-3 sm:p-4 text-center flex-1 flex items-center justify-center bg-gradient-to-t from-card/50 to-transparent">
                          <p className="font-bold text-foreground text-sm sm:text-base group-hover:text-primary transition-all line-clamp-2 group-hover:scale-105">
                            {category.name}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <p className="text-muted-foreground">No categories available</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="relative bg-gradient-to-r from-primary via-primary to-primary/90 dark:from-primary/95 dark:via-primary/90 dark:to-primary/85 text-primary-foreground py-16 sm:py-20 overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItMnptMC0yYzAtMi0yLTItMiAwdjJoMnptMC0yaC0ydjJoMnYtMnptLTItMnYyaDJ2LTJoLTJ6bS0yIDBoMnYtMmgtMnYyem0wLTJoLTJ2Mmgydi0yem0wIDBoMnYtMmgtMnYyem0yLTJoLTJ2Mmgydi0yem0wIDBoMnYtMmgtMnYyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-6 sm:space-y-8 relative z-10">
            <div className="space-y-3 sm:space-y-4">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-3">
                Join Our Newsletter
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-primary-foreground/90 max-w-2xl mx-auto">
                Subscribe now and get exclusive deals, early access to sales, and special offers delivered to your inbox!
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-5 py-4 rounded-xl text-foreground bg-white dark:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-primary-foreground/30 transition-all shadow-lg text-base"
              />
              <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 dark:bg-primary-foreground dark:text-primary dark:hover:bg-primary-foreground/90 font-bold px-8 sm:px-10 whitespace-nowrap h-14 text-base shadow-xl hover:shadow-2xl transition-all hover:scale-105">
                Subscribe Now
              </Button>
            </div>
            <p className="text-sm text-primary-foreground/70 mt-4">
              🎉 Get 10% OFF on your first order after subscribing!
            </p>
          </div>
        </section>
      </main>
    </>
  );
};

export default Home;
