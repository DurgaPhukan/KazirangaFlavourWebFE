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
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [showcaseCategories, setShowcaseCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const bannerSlides = useMemo(() => [
    {
      title: 'VERSION 2018',
      discount: '30% discount',
      description: 'New version 2018 with many powerful features',
      subtitle: 'Faster, Friction better & Cheap Price',
      image: 'https://plus.unsplash.com/premium_photo-1664392147011-2a720f214e01?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D',
    },
    {
      title: 'PREMIUM SELECTION',
      discount: '25% discount',
      description: 'Discover authentic Assamese flavours',
      subtitle: 'Traditional products on sale',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D',
    },
    {
      title: 'EXCLUSIVE OFFERS',
      discount: '40% discount',
      description: 'Limited time deals on your favorites',
      subtitle: 'Special seasonal collection',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D',
    },
  ], []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
  }, [bannerSlides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length);
  }, [bannerSlides.length]);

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
        <section className="bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 dark:from-primary/5 dark:via-secondary/5 dark:to-primary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
              {/* Left Content */}
              <div className="space-y-4 sm:space-y-6 order-2 lg:order-1">
                <div className="space-y-2">
                  <p className="text-xs sm:text-sm font-semibold text-primary uppercase tracking-wide">
                    {bannerSlides[currentSlide].title}
                  </p>
                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
                    {bannerSlides[currentSlide].discount}
                  </h1>
                </div>
                <p className="text-base sm:text-lg text-muted-foreground">
                  {bannerSlides[currentSlide].description}
                </p>
                <p className="text-sm sm:text-base text-muted-foreground font-medium">
                  {bannerSlides[currentSlide].subtitle}
                </p>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-fit px-6 sm:px-8 py-3 h-12 sm:h-auto text-base font-semibold">
                  Shop Now
                </Button>
              </div>

              {/* Right Image */}
              <div className="relative order-1 lg:order-2">
                <img
                  src={bannerSlides[currentSlide].image}
                  alt={bannerSlides[currentSlide].title}
                  className="w-full h-64 sm:h-80 lg:h-96 object-cover rounded-lg shadow-lg"
                />

                {/* Navigation Arrows */}
                <button
                  onClick={prevSlide}
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-background/90 dark:bg-background/80 text-foreground rounded-full p-2 sm:p-3 hover:bg-primary hover:text-primary-foreground transition shadow-md backdrop-blur-sm"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-background/90 dark:bg-background/80 text-foreground rounded-full p-2 sm:p-3 hover:bg-primary hover:text-primary-foreground transition shadow-md backdrop-blur-sm"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>

                {/* Dot Navigation */}
                <div className="flex justify-center gap-2 mt-4 sm:mt-6">
                  {bannerSlides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      aria-label={`Go to slide ${index + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 touch-manipulation ${
                        index === currentSlide ? 'bg-primary w-8' : 'bg-border dark:bg-border/50 w-2 hover:bg-border/70'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Bar */}
        <section className="bg-card dark:bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
              <div className="flex flex-col items-center text-center p-3 rounded-lg hover:bg-muted/50 dark:hover:bg-muted/20 transition-colors">
                <Truck className="w-6 h-6 sm:w-8 sm:h-8 text-primary mb-2 sm:mb-3" />
                <p className="font-semibold text-xs sm:text-sm text-foreground">Free Delivery</p>
                <p className="text-xs text-muted-foreground mt-1 hidden sm:block">For all orders over £50</p>
              </div>
              <div className="flex flex-col items-center text-center p-3 rounded-lg hover:bg-muted/50 dark:hover:bg-muted/20 transition-colors">
                <Award className="w-6 h-6 sm:w-8 sm:h-8 text-primary mb-2 sm:mb-3" />
                <p className="font-semibold text-xs sm:text-sm text-foreground">90 Days Return</p>
                <p className="text-xs text-muted-foreground mt-1 hidden sm:block">If goods have problems</p>
              </div>
              <div className="flex flex-col items-center text-center p-3 rounded-lg hover:bg-muted/50 dark:hover:bg-muted/20 transition-colors">
                <Lock className="w-6 h-6 sm:w-8 sm:h-8 text-primary mb-2 sm:mb-3" />
                <p className="font-semibold text-xs sm:text-sm text-foreground">Secure Payment</p>
                <p className="text-xs text-muted-foreground mt-1 hidden sm:block">100% secure payment</p>
              </div>
              <div className="flex flex-col items-center text-center p-3 rounded-lg hover:bg-muted/50 dark:hover:bg-muted/20 transition-colors">
                <Headphones className="w-6 h-6 sm:w-8 sm:h-8 text-primary mb-2 sm:mb-3" />
                <p className="font-semibold text-xs sm:text-sm text-foreground">24/7 Support</p>
                <p className="text-xs text-muted-foreground mt-1 hidden sm:block">Dedicated support</p>
              </div>
              <div className="flex flex-col items-center text-center p-3 rounded-lg hover:bg-muted/50 dark:hover:bg-muted/20 transition-colors col-span-2 sm:col-span-1">
                <Gift className="w-6 h-6 sm:w-8 sm:h-8 text-primary mb-2 sm:mb-3" />
                <p className="font-semibold text-xs sm:text-sm text-foreground">Gift Service</p>
                <p className="text-xs text-muted-foreground mt-1 hidden sm:block">Support gift service</p>
              </div>
            </div>
          </div>
        </section>

        {/* Today Deals / Featured Products */}
        <section className="py-10 sm:py-12 lg:py-16 bg-background dark:bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 lg:mb-10 gap-3 sm:gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Today Deals</h2>
                <p className="text-sm sm:text-base text-muted-foreground mt-1">Handpicked deals just for you</p>
              </div>
              <Link
                to="/products"
                className="flex items-center gap-2 text-primary hover:text-primary/80 font-semibold text-sm sm:text-base transition-colors"
              >
                View all <FiArrowRight className="w-4 h-4" />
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
        <section className="py-10 sm:py-12 lg:py-16 bg-muted/30 dark:bg-muted/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 lg:mb-10 gap-3 sm:gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Shop by Category</h2>
                <p className="text-sm sm:text-base text-muted-foreground mt-1">Browse our complete collection</p>
              </div>
              <Link
                to="/products"
                className="flex items-center gap-2 text-primary hover:text-primary/80 font-semibold text-sm sm:text-base transition-colors"
              >
                View all <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 lg:gap-5">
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
                    <Card className="h-full overflow-hidden hover:shadow-lg hover:border-primary/50 dark:hover:border-primary/30 transition-all duration-300 border border-border">
                      <CardContent className="p-0 flex flex-col h-full">
                        <div className="aspect-square overflow-hidden bg-muted/50 dark:bg-muted/20">
                          <img
                            src={category.image}
                            alt={category.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                        <div className="p-2 sm:p-3 text-center flex-1 flex items-center justify-center">
                          <p className="font-medium text-foreground text-xs sm:text-sm group-hover:text-primary transition line-clamp-2">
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
        <section className="bg-gradient-to-r from-primary via-primary/90 to-primary dark:from-primary/90 dark:via-primary/80 dark:to-primary/90 text-primary-foreground py-12 sm:py-16">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-4 sm:space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">Subscribe to Newsletter</h2>
              <p className="text-sm sm:text-base lg:text-lg text-primary-foreground/90">
                Get exclusive deals and new arrivals directly to your inbox
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 sm:py-3.5 rounded-lg text-foreground bg-background dark:bg-background focus:outline-none focus:ring-2 focus:ring-secondary dark:focus:ring-primary-foreground/50 transition-shadow"
              />
              <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 dark:bg-primary-foreground dark:text-primary dark:hover:bg-primary-foreground/90 font-semibold px-6 sm:px-8 whitespace-nowrap h-12 sm:h-auto">
                Subscribe
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Home;
