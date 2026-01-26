import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { FiFilter } from 'react-icons/fi';
import SearchBar from '@/components/client/SearchBar';
import FilterSidebar from '@/components/client/FilterSidebar';
import ProductCard from '@/components/client/ProductCard';
import { SEO, ScrollToTop, Loader } from '@/components/common';
import { productsApi } from '@/services/api/productsApi';
import { categoryApi } from '@/services/api/categoryApi';
import { useDebounce } from '@/hooks/useDebounce';
import type { Product, Category } from '@/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';


const Products: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [totalProducts, setTotalProducts] = useState(0);

  const itemsPerPage = 12;

  // Debounce search query to avoid excessive API calls
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  // Fetch categories for filters
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await categoryApi.getCategories(1, 50);
        const categoriesData = response.data || [];
        // Map to ensure all required fields are present
        const mappedCategories = categoriesData.map((cat: any) => ({
          ...cat,
          slug: cat.slug || cat.name.toLowerCase().replace(/\s+/g, '-'),
        }));
        setCategories(mappedCategories);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  // Build API filters - memoized to prevent unnecessary recalculations
  const apiFilters = useMemo(() => {
    const filters: any = {};
    
    // Search (use debounced value)
    if (debouncedSearchQuery) {
      filters.search = debouncedSearchQuery;
    }
    
    // Category
    if (selectedFilters['Category']?.length > 0) {
      filters.category = selectedFilters['Category'][0];
    }
    
    // Price range
    if (selectedFilters['Price']?.length > 0) {
      const priceRange = selectedFilters['Price'][0];
      if (priceRange === 'under-500') {
        filters.priceMax = 500;
      } else if (priceRange === '500-1000') {
        filters.priceMin = 500;
        filters.priceMax = 1000;
      } else if (priceRange === '1000-2000') {
        filters.priceMin = 1000;
        filters.priceMax = 2000;
      } else if (priceRange === 'above-2000') {
        filters.priceMin = 2000;
      }
    }
    
    // Rating
    if (selectedFilters['Rating']?.length > 0) {
      const rating = selectedFilters['Rating'][0];
      if (rating === '4-up') {
        filters.rating = 4;
      } else if (rating === '3-up') {
        filters.rating = 3;
      }
    }
    
    // Sort
    if (sortBy === 'price-low') {
      filters.sortBy = 'price-asc';
    } else if (sortBy === 'price-high') {
      filters.sortBy = 'price-desc';
    } else if (sortBy === 'rating') {
      filters.sortBy = 'rating';
    } else if (sortBy === 'newest') {
      filters.sortBy = 'newest';
    } else if (sortBy === 'featured') {
      filters.sortBy = 'featured';
    }

    return filters;
  }, [debouncedSearchQuery, selectedFilters, sortBy]);

  // Reset to page 1 when filters or search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchQuery, selectedFilters, sortBy]);

  // Fetch products based on filters
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);

        const response = await productsApi.getProducts(
          currentPage,
          itemsPerPage,
          apiFilters
        );
        
        setProducts(response.data || []);
        setTotalProducts(response.total);
        
        // Reset to page 1 if current page is out of range
        if (currentPage > response.totalPages && response.totalPages > 0) {
          setCurrentPage(1);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
        setProducts([]);
        setTotalProducts(0);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [apiFilters, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(totalProducts / itemsPerPage);

  // Memoize filter options to prevent unnecessary recalculations
  const filters = useMemo(() => [
    {
      title: 'Category',
      options: categories.map((cat) => ({
        id: cat.id,
        label: cat.name,
        value: cat.name,
      })),
    },
    {
      title: 'Price',
      options: [
        { id: 'p1', label: 'Under ₹500', value: 'under-500' },
        { id: 'p2', label: '₹500 - ₹1000', value: '500-1000' },
        { id: 'p3', label: '₹1000 - ₹2000', value: '1000-2000' },
        { id: 'p4', label: 'Above ₹2000', value: 'above-2000' },
      ],
    },
    {
      title: 'Rating',
      options: [
        { id: 'r1', label: '4 Stars & Up', value: '4-up' },
        { id: 'r2', label: '3 Stars & Up', value: '3-up' },
      ],
    },
  ], [categories]);

  // Memoize callbacks to prevent re-renders
  const handleFilterChange = useCallback((filterName: string, values: string[]) => {
    setSelectedFilters((prev) => ({
      ...prev,
      [filterName]: values,
    }));
  }, []);

  const handleClearFilters = useCallback(() => {
    setSelectedFilters({});
    setCurrentPage(1);
  }, []);

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
  }, []);

  const handleSortChange = useCallback((value: string) => {
    setSortBy(value);
  }, []);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    // Scroll to top of products section
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <SEO 
        title="Products"
        description="Browse our curated collection of authentic Assamese products including tea, spices, handicrafts, and traditional wear. Shop online for ethnic products from Assam."
        keywords="assamese products, buy online, tea, spices, handicrafts, textiles, traditional wear, ethnic products"
      />
      <ScrollToTop />

      <main className="flex-1">
        {/* Page Header */}
        <div className="bg-card dark:bg-card border-b border-border py-6 sm:py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2 sm:mb-4">All Products</h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Browse our collection of authentic Assamese products
            </p>
          </div>
        </div>

        {/* Search Section */}
        <div className="bg-background dark:bg-background py-4 sm:py-6 sticky top-[60px] z-30 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <SearchBar
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search for products, vendors, categories..."
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-8">
            {/* Filters Sidebar - Desktop */}
            <aside className="hidden lg:block">
              <FilterSidebar
                filters={filters}
                selectedFilters={selectedFilters}
                onFilterChange={handleFilterChange}
                onClear={handleClearFilters}
              />
            </aside>

            {/* Mobile Filter Button */}
            <div className="lg:hidden flex items-center justify-between mb-4">
              <h3 className="text-base sm:text-lg font-semibold text-foreground">
                Products ({totalProducts})
              </h3>
              <button
                onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
                className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-card hover:bg-accent rounded-lg border border-border text-foreground transition-colors touch-manipulation"
              >
                <FiFilter className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-sm sm:text-base">Filters</span>
              </button>
            </div>

            {/* Products Section */}
            <div className="lg:col-span-3">
              {/* Sort and Results Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div className="text-sm text-muted-foreground">
                  Showing <span className="font-semibold text-foreground">{products.length}</span> of{' '}
                  <span className="font-semibold text-foreground">{totalProducts}</span> products
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-sm text-muted-foreground whitespace-nowrap">Sort by:</span>
                  <Select value={sortBy} onValueChange={handleSortChange}>
                    <SelectTrigger className="w-full sm:w-[180px] h-9 sm:h-10">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="featured">Featured</SelectItem>
                      <SelectItem value="newest">Newest</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {isMobileFilterOpen && (
                <div className="mb-4 sm:mb-6 p-4 sm:p-6 bg-card rounded-lg border border-border">
                  <FilterSidebar
                    filters={filters}
                    selectedFilters={selectedFilters}
                    onFilterChange={handleFilterChange}
                    onClear={handleClearFilters}
                  />
                </div>
              )}

              {isLoading ? (
                <div className="flex justify-center items-center py-12">
                  <Loader />
                </div>
              ) : products.length === 0 ? (
                <div className="text-center py-12 px-4">
                  <p className="text-muted-foreground text-base sm:text-lg mb-4">
                    No products found matching your criteria
                  </p>
                  <button
                    onClick={handleClearFilters}
                    className="text-primary hover:text-primary/80 font-medium transition-colors"
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
                    {products.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                      />
                    ))}
                  </div>

                  {totalPages > 1 && (
                    <Pagination>
                      <PaginationContent className="flex-wrap">
                        <PaginationItem>
                          <PaginationPrevious 
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              if (currentPage > 1) handlePageChange(currentPage - 1);
                            }}
                            className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                          />
                        </PaginationItem>
                        
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                          // Show first page, last page, current page, and pages around current
                          const showPage = 
                            page === 1 || 
                            page === totalPages || 
                            (page >= currentPage - 1 && page <= currentPage + 1);
                          
                          const showEllipsisBefore = page === currentPage - 2 && currentPage > 3;
                          const showEllipsisAfter = page === currentPage + 2 && currentPage < totalPages - 2;
                          
                          if (showEllipsisBefore || showEllipsisAfter) {
                            return (
                              <PaginationItem key={page}>
                                <PaginationEllipsis />
                              </PaginationItem>
                            );
                          }
                          
                          if (!showPage) return null;
                          
                          return (
                            <PaginationItem key={page}>
                              <PaginationLink
                                href="#"
                                onClick={(e) => {
                                  e.preventDefault();
                                  handlePageChange(page);
                                }}
                                isActive={currentPage === page}
                                className="cursor-pointer touch-manipulation"
                              >
                                {page}
                              </PaginationLink>
                            </PaginationItem>
                          );
                        })}
                        
                        <PaginationItem>
                          <PaginationNext 
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              if (currentPage < totalPages) handlePageChange(currentPage + 1);
                            }}
                            className={currentPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                          />
                        </PaginationItem>
                      </PaginationContent>
                    </Pagination>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Products;
