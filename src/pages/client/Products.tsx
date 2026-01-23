import React, { useState, useMemo } from 'react';

import { dummyProducts, dummyCategories } from '@/constants/dummyData';
import { FiFilter } from 'react-icons/fi';
import SearchBar from '@/components/client/SearchBar';
import FilterSidebar from '@/components/client/FilterSidebar';
import ProductCard from '@/components/client/ProductCard';
import Pagination from '@/components/common/Pagination';
import { SEO, ScrollToTop } from '@/components/common';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';


const Products: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState<string>('featured');

  const itemsPerPage = 12;

  // Filter and search logic
  const filteredProducts = useMemo(() => {
    return dummyProducts.filter((product) => {
      // Search filter
      if (
        searchQuery &&
        !product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !product.description.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }

      // Category filter
      if (
        selectedFilters['Category']?.length > 0 &&
        !selectedFilters['Category'].includes(product.category)
      ) {
        return false;
      }

      // Price filter
      if (selectedFilters['Price']?.length > 0) {
        const priceRanges = selectedFilters['Price'];
        const isInRange = priceRanges.some((range) => {
          if (range === 'under-500' && product.price < 500) return true;
          if (range === '500-1000' && product.price >= 500 && product.price <= 1000)
            return true;
          if (range === '1000-2000' && product.price > 1000 && product.price <= 2000)
            return true;
          if (range === 'above-2000' && product.price > 2000) return true;
          return false;
        });
        if (!isInRange) return false;
      }

      // Rating filter
      if (selectedFilters['Rating']?.length > 0) {
        const ratingRanges = selectedFilters['Rating'];
        const isInRange = ratingRanges.some((range) => {
          if (range === '4-up' && product.rating >= 4) return true;
          if (range === '3-up' && product.rating >= 3) return true;
          return false;
        });
        if (!isInRange) return false;
      }

      return true;
    });
  }, [searchQuery, selectedFilters]);

  // Sort products
  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts];
    
    switch (sortBy) {
      case 'price-low':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-high':
        return sorted.sort((a, b) => b.price - a.price);
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating);
      case 'newest':
        return sorted.sort((a, b) => b.id.localeCompare(a.id));
      case 'featured':
      default:
        return sorted.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }
  }, [filteredProducts, sortBy]);

  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const paginatedProducts = sortedProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const filters = [
    {
      title: 'Category',
      options: dummyCategories.map((cat) => ({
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
  ];

  const handleClearFilters = () => {
    setSelectedFilters({});
    setCurrentPage(1);
  };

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
        <div className="bg-surface dark:bg-dark-surface border-b border-border dark:border-dark-border py-8">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-3xl font-bold text-on-surface mb-4">All Products</h1>
            <p className="text-text-secondary">
              Browse our collection of authentic Assamese products
            </p>
          </div>
        </div>

        {/* Search Section */}
        <div className="bg-background dark:bg-dark-background py-6 sticky top-20 z-30">
          <div className="max-w-7xl mx-auto px-4">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search for products, vendors, categories..."
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar - Desktop */}
            <aside className="hidden lg:block">
              <FilterSidebar
                filters={filters}
                selectedFilters={selectedFilters}
                onFilterChange={(filterName, values) => {
                  setSelectedFilters((prev) => ({
                    ...prev,
                    [filterName]: values,
                  }));
                  setCurrentPage(1);
                }}
                onClear={handleClearFilters}
              />
            </aside>

            {/* Mobile Filter Button */}
            <div className="lg:hidden flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-on-surface">
                Products ({sortedProducts.length})
              </h3>
              <button
                onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-surface rounded-lg border border-border dark:bg-dark-surface dark:border-dark-border"
              >
                <FiFilter className="w-5 h-5" />
                Filters
              </button>
            </div>

            {/* Products Section */}
            <div className="lg:col-span-3">
              {/* Sort and Results Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div className="text-text-secondary">
                  Showing <span className="font-semibold text-foreground">{paginatedProducts.length}</span> of{' '}
                  <span className="font-semibold text-foreground">{sortedProducts.length}</span> products
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-text-secondary">Sort by:</span>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[180px]">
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
                <div className="mb-6 p-6 bg-surface rounded-lg dark:bg-dark-surface dark:border dark:border-dark-border">
                  <FilterSidebar
                    filters={filters}
                    selectedFilters={selectedFilters}
                    onFilterChange={(filterName, values) => {
                      setSelectedFilters((prev) => ({
                        ...prev,
                        [filterName]: values,
                      }));
                    }}
                    onClear={handleClearFilters}
                  />
                </div>
              )}

              {paginatedProducts.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-text-secondary text-lg mb-4">
                    No products found matching your criteria
                  </p>
                  <button
                    onClick={handleClearFilters}
                    className="text-primary hover:text-primary-dark font-medium"
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {paginatedProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                      />
                    ))}
                  </div>

                  {totalPages > 1 && (
                    <div className="flex justify-center">
                      <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                      />
                    </div>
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
