import { useState, useEffect, useMemo, useCallback } from 'react';
import { Search, Plus, Edit, Trash2, Eye, Filter, Download, Upload, Package } from 'lucide-react';
import { Button, Input, Loader } from '@/components/common';
import { vendorApi } from '@/services/api/vendorApi';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToast } from '@/store/slices/toastSlice';
import type { Product } from '@/types';

export default function VendorProducts() {
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await vendorApi.getProducts(1, 100);
      const mappedProducts = (response.products || []).map((p: any) => ({
        ...p,
        id: p._id || p.id,
        quantity: p.stock,
        status: p.isActive ? 'active' : 'inactive',
      }));
      setProducts(mappedProducts);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const filteredProducts = useMemo(() => products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const categoryName = typeof p.category === 'object' && p.category?.name ? p.category.name : p.category;
    const matchesCategory = filterCategory === 'all' || categoryName === filterCategory;
    const matchesStatus = filterStatus === 'all' || (p as any).status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  }), [products, searchTerm, filterCategory, filterStatus]);

  const toggleProductSelection = useCallback((id: string) => {
    setSelectedProducts(prev =>
      prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]
    );
  }, []);

  const toggleSelectAll = useCallback(() => {
    if (selectedProducts.length === filteredProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(filteredProducts.map(p => p.id));
    }
  }, [selectedProducts.length, filteredProducts]);

  const handleDelete = useCallback(async (productId: string) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      setDeletingId(productId);
      await vendorApi.deleteProduct(productId);
      dispatch(addToast({
        type: 'success',
        message: 'Product deleted successfully'
      }));
      // Refresh products list
      await fetchProducts();
    } catch (error: any) {
      console.error('Error deleting product:', error);
      dispatch(addToast({
        type: 'error',
        message: error.message || 'Failed to delete product'
      }));
    } finally {
      setDeletingId(null);
    }
  }, [dispatch, fetchProducts]);

  const stats = useMemo(() => [
    { label: 'Total Products', value: products.length, color: 'text-primary' },
    { label: 'Active', value: products.filter(p => (p as any).status === 'active').length, color: 'text-success' },
    { label: 'Low Stock', value: products.filter(p => p.stock < 10).length, color: 'text-warning' },
    { label: 'Out of Stock', value: products.filter(p => p.stock === 0).length, color: 'text-error' },
  ], [products]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">My Products</h1>
          <p className="text-muted-foreground mt-1 text-sm sm:text-base">
            Manage your product inventory
          </p>
        </div>
        <div className="flex gap-2 sm:gap-3 w-full xs:w-auto">
          <Button variant="secondary" className="flex-1 xs:flex-initial h-12 sm:h-auto">
            <Upload className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="ml-2">Import</span>
          </Button>
          <Link to="/vendor/add-product" className="flex-1 xs:flex-initial">
            <Button className="w-full h-12 sm:h-auto">
              <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="ml-2">Add Product</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-card dark:bg-card rounded-lg p-3 sm:p-4 border border-border dark:border-border/50">
            <p className="text-muted-foreground text-xs sm:text-sm mb-1">
              {stat.label}
            </p>
            <p className={`text-xl sm:text-2xl font-bold ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-card dark:bg-card rounded-lg p-4 sm:p-6 space-y-4 border border-border dark:border-border/50">
        <div className="flex items-center gap-2 mb-2 sm:mb-4">
          <Filter className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
          <h3 className="font-semibold text-foreground text-sm sm:text-base">Filters</h3>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:gap-4">
          <div>
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={<Search className="w-4 h-4 sm:w-5 sm:h-5" />}
              className="h-12 sm:h-auto"
            />
          </div>
          <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 sm:px-4 py-3 rounded-lg border border-border dark:border-border/50 bg-background text-foreground focus:ring-2 focus:ring-primary h-12 sm:h-auto text-sm sm:text-base touch-manipulation"
            >
              <option value="all">All Categories</option>
              <option value="Food & Beverages">Food & Beverages</option>
              <option value="Spices & Seasonings">Spices & Seasonings</option>
              <option value="Handicrafts">Handicrafts</option>
              <option value="Textiles">Textiles</option>
              <option value="Traditional Wear">Traditional Wear</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 sm:px-4 py-3 rounded-lg border border-border dark:border-border/50 bg-background text-foreground focus:ring-2 focus:ring-primary h-12 sm:h-auto text-sm sm:text-base touch-manipulation"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedProducts.length > 0 && (
        <div className="bg-primary/10 dark:bg-primary/20 border-2 border-primary rounded-lg p-3 sm:p-4">
          <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-3">
            <p className="text-primary font-semibold text-sm sm:text-base">
              {selectedProducts.length} product{selectedProducts.length > 1 ? 's' : ''} selected
            </p>
            <div className="flex gap-2 w-full xs:w-auto">
              <Button size="sm" variant="secondary" className="flex-1 xs:flex-initial h-10 sm:h-auto">
                <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="ml-1 sm:ml-2 text-xs sm:text-sm">Export</span>
              </Button>
              <Button size="sm" variant="secondary" className="flex-1 xs:flex-initial h-10 sm:h-auto">
                <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="ml-1 sm:ml-2 text-xs sm:text-sm">Edit</span>
              </Button>
              <Button size="sm" variant="secondary" className="flex-1 xs:flex-initial h-10 sm:h-auto">
                <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="ml-1 sm:ml-2 text-xs sm:text-sm">Delete</span>
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Products Table */}
      <div className="bg-card dark:bg-card rounded-lg overflow-hidden border border-border dark:border-border/50">
        <div className="overflow-x-auto -mx-4 sm:mx-0">
          <div className="inline-block min-w-full align-middle">
            <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-border dark:border-border/50 bg-muted/30 dark:bg-muted/10">
                <th className="px-2 sm:px-4 lg:px-6 py-3 sm:py-4 text-left">
                  <input
                    type="checkbox"
                    checked={selectedProducts.length === filteredProducts.length && filteredProducts.length > 0}
                    onChange={toggleSelectAll}
                    className="w-4 h-4 text-primary rounded focus:ring-2 focus:ring-primary touch-manipulation"
                  />
                </th>
                <th className="px-2 sm:px-4 lg:px-6 py-3 sm:py-4 text-left font-semibold text-foreground whitespace-nowrap">Product</th>
                <th className="px-2 sm:px-4 lg:px-6 py-3 sm:py-4 text-left font-semibold text-foreground whitespace-nowrap">Category</th>
                <th className="px-2 sm:px-4 lg:px-6 py-3 sm:py-4 text-left font-semibold text-foreground whitespace-nowrap">Price</th>
                <th className="px-2 sm:px-4 lg:px-6 py-3 sm:py-4 text-left font-semibold text-foreground whitespace-nowrap">Stock</th>
                <th className="px-2 sm:px-4 lg:px-6 py-3 sm:py-4 text-left font-semibold text-foreground whitespace-nowrap">Status</th>
                <th className="px-2 sm:px-4 lg:px-6 py-3 sm:py-4 text-left font-semibold text-foreground whitespace-nowrap">Rating</th>
                <th className="px-2 sm:px-4 lg:px-6 py-3 sm:py-4 text-left font-semibold text-foreground whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map(product => (
                <tr
                  key={product.id}
                  className={`border-b border-border dark:border-border/50 hover:bg-muted/50 dark:hover:bg-muted/20 transition-colors ${
                    selectedProducts.includes(product.id) ? 'bg-primary/5 dark:bg-primary/10' : ''
                  }`}
                >
                  <td className="px-2 sm:px-4 lg:px-6 py-3 sm:py-4">
                    <input
                      type="checkbox"
                      checked={selectedProducts.includes(product.id)}
                      onChange={() => toggleProductSelection(product.id)}
                      className="w-4 h-4 text-primary rounded focus:ring-2 focus:ring-primary touch-manipulation"
                    />
                  </td>
                  <td className="px-2 sm:px-4 lg:px-6 py-3 sm:py-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <img
                        src={product.images?.[0] || product.image}
                        alt={product.name}
                        className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded object-cover border border-border dark:border-border/50"
                      />
                      <div className="max-w-[100px] sm:max-w-xs">
                        <p className="font-medium text-foreground line-clamp-1 text-xs sm:text-sm">
                          {product.name}
                        </p>
                        <p className="text-xs text-muted-foreground truncate hidden sm:block">
                          ID: {product.id}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-2 sm:px-4 lg:px-6 py-3 sm:py-4 text-muted-foreground">
                    <span className="px-2 py-1 bg-muted/30 dark:bg-muted/20 rounded text-xs whitespace-nowrap">
                      {typeof product.category === 'object' && product.category?.name 
                        ? product.category.name 
                        : product.category}
                    </span>
                  </td>
                  <td className="px-2 sm:px-4 lg:px-6 py-3 sm:py-4">
                    <p className="font-semibold text-primary text-xs sm:text-sm whitespace-nowrap">₹{product.price.toFixed(2)}</p>
                    {product.discountPrice && (
                      <p className="text-xs text-muted-foreground line-through">
                        ₹{product.discountPrice.toFixed(2)}
                      </p>
                    )}
                  </td>
                  <td className="px-2 sm:px-4 lg:px-6 py-3 sm:py-4">
                    <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                      product.stock > 20
                        ? 'bg-green-500/10 dark:bg-green-500/20 text-green-600 dark:text-green-400'
                        : product.stock > 5
                        ? 'bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400'
                        : 'bg-red-500/10 dark:bg-red-500/20 text-red-600 dark:text-red-400'
                    }`}>
                      {product.stock} <span className="hidden sm:inline">units</span>
                    </span>
                  </td>
                  <td className="px-2 sm:px-4 lg:px-6 py-3 sm:py-4">
                    <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                      product.status === 'active'
                        ? 'bg-green-500/10 dark:bg-green-500/20 text-green-600 dark:text-green-400'
                        : 'bg-red-500/10 dark:bg-red-500/20 text-red-600 dark:text-red-400'
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-2 sm:px-4 lg:px-6 py-3 sm:py-4 text-foreground whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">⭐</span>
                      <span className="font-medium">{product.rating}</span>
                    </div>
                  </td>
                  <td className="px-2 sm:px-4 lg:px-6 py-3 sm:py-4">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <button
                        className="p-1.5 sm:p-2 hover:bg-muted/50 dark:hover:bg-muted/20 rounded transition-colors touch-manipulation"
                        title="View"
                      >
                        <Eye className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500" />
                      </button>
                      <Link to={`/vendor/products/${product.id}/edit`}>
                        <button
                          className="p-1.5 sm:p-2 hover:bg-muted/50 dark:hover:bg-muted/20 rounded transition-colors touch-manipulation"
                          title="Edit"
                        >
                          <Edit className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
                        </button>
                      </Link>
                      <button
                        onClick={() => handleDelete(product.id)}
                        disabled={deletingId === product.id}
                        className="p-1.5 sm:p-2 hover:bg-muted/50 dark:hover:bg-muted/20 rounded transition-colors disabled:opacity-50 touch-manipulation"
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3 sm:w-4 sm:h-4 text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>

        {filteredProducts.length === 0 && (
          <div className="p-8 sm:p-12 text-center">
            <Package className="w-12 h-12 sm:w-16 sm:h-16 text-muted-foreground mx-auto mb-3 sm:mb-4 opacity-50" />
            <p className="text-muted-foreground text-base sm:text-lg font-medium">
              No products found
            </p>
            <p className="text-muted-foreground text-sm mt-1">
              Try adjusting your filters or add a new product
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
