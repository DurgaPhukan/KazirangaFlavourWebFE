import React, { useState, useMemo } from 'react';
import Header from '@/layout/Header';
import Footer from '@/layout/Footer';
import { dummyProducts, dummyCategories } from '@/constants/dummyData';
import { FiFilter } from 'react-icons/fi';
import SearchBar from '@/components/client/SearchBar';
import FilterSidebar from '@/components/client/FilterSidebar';
import ProductCard from '@/components/client/ProductCard';
import Pagination from '@/components/common/Pagination';


const Products: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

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

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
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

  const handleAddToCart = (product: typeof dummyProducts[0]) => {
    console.log('Added to cart:', product);
  };

  const handleAddToWishlist = (product: typeof dummyProducts[0]) => {
    setWishlist((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    );
  };

  const handleClearFilters = () => {
    setSelectedFilters({});
    setCurrentPage(1);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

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
                Products ({filteredProducts.length})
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
                        onAddToCart={handleAddToCart}
                        onAddToWishlist={handleAddToWishlist}
                        isWishlisted={wishlist.includes(product.id)}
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

      <Footer />
    </div>
  );
};

export default Products;
