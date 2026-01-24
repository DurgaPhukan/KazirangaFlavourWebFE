import { useState, useEffect } from 'react';
import { Search, Plus, Edit, Trash2, Eye, Filter, Download, Upload, Package } from 'lucide-react';
import { Button, Input, Loader } from '@/components/common';
import { vendorApi } from '@/services/api/vendorApi';
import { Link } from 'react-router-dom';
import type { Product } from '@/types';

export default function VendorProducts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const response = await vendorApi.getProducts(1, 100);
      setProducts(response.products || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || p.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || (p as any).status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const toggleProductSelection = (id: string) => {
    setSelectedProducts(prev =>
      prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedProducts.length === filteredProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(filteredProducts.map(p => p.id));
    }
  };

  const stats = [
    { label: 'Total Products', value: products.length, color: 'text-primary' },
    { label: 'Active', value: products.filter(p => (p as any).status === 'active').length, color: 'text-success' },
    { label: 'Low Stock', value: products.filter(p => p.stock < 10).length, color: 'text-warning' },
    { label: 'Out of Stock', value: products.filter(p => p.stock === 0).length, color: 'text-error' },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">My Products</h1>
          <p className="text-light-text-secondary dark:text-dark-text-secondary mt-1">
            Manage your product inventory
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary">
            <Upload size={18} />
            Import
          </Button>
          <Link to="/vendor/add-product">
            <Button>
              <Plus size={18} />
              Add Product
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-light-surface dark:bg-dark-surface rounded-lg p-4 border border-light-border dark:border-dark-border">
            <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm mb-1">
              {stat.label}
            </p>
            <p className={`text-2xl font-bold ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 space-y-4 border border-light-border dark:border-dark-border">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={20} className="text-light-text-secondary dark:text-dark-text-secondary" />
          <h3 className="font-semibold text-light-text dark:text-dark-text">Filters</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={<Search size={18} />}
            />
          </div>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-3 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text focus:ring-2 focus:ring-primary"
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
            className="px-4 py-3 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedProducts.length > 0 && (
        <div className="bg-primary bg-opacity-10 border-2 border-primary rounded-lg p-4">
          <div className="flex items-center justify-between">
            <p className="text-primary font-semibold">
              {selectedProducts.length} product{selectedProducts.length > 1 ? 's' : ''} selected
            </p>
            <div className="flex gap-2">
              <Button size="sm" variant="secondary">
                <Download size={16} />
                Export
              </Button>
              <Button size="sm" variant="secondary">
                <Edit size={16} />
                Edit
              </Button>
              <Button size="sm" variant="secondary">
                <Trash2 size={16} />
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Products Table */}
      <div className="bg-light-surface dark:bg-dark-surface rounded-lg overflow-hidden border border-light-border dark:border-dark-border">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg">
                <th className="px-6 py-4 text-left">
                  <input
                    type="checkbox"
                    checked={selectedProducts.length === filteredProducts.length && filteredProducts.length > 0}
                    onChange={toggleSelectAll}
                    className="w-4 h-4 text-primary rounded focus:ring-2 focus:ring-primary"
                  />
                </th>
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">Product</th>
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">Category</th>
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">Price</th>
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">Stock</th>
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">Status</th>
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">Rating</th>
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map(product => (
                <tr
                  key={product.id}
                  className={`border-b border-light-border dark:border-dark-border hover:bg-light-bg dark:hover:bg-dark-bg transition-colors ${
                    selectedProducts.includes(product.id) ? 'bg-primary bg-opacity-5' : ''
                  }`}
                >
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedProducts.includes(product.id)}
                      onChange={() => toggleProductSelection(product.id)}
                      className="w-4 h-4 text-primary rounded focus:ring-2 focus:ring-primary"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.images?.[0] || product.image}
                        alt={product.name}
                        className="w-12 h-12 rounded object-cover border border-light-border dark:border-dark-border"
                      />
                      <div className="max-w-xs">
                        <p className="font-medium text-light-text dark:text-dark-text line-clamp-1">
                          {product.name}
                        </p>
                        <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary">
                          ID: {product.id}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-light-text-secondary dark:text-dark-text-secondary">
                    <span className="px-2 py-1 bg-light-bg dark:bg-dark-bg rounded text-xs">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-primary">₹{product.price.toFixed(2)}</p>
                    {product.discountPrice && (
                      <p className="text-xs text-light-text-secondary line-through">
                        ₹{product.discountPrice.toFixed(2)}
                      </p>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      product.quantity > 20
                        ? 'bg-success bg-opacity-20 text-success'
                        : product.quantity > 5
                        ? 'bg-warning bg-opacity-20 text-warning'
                        : 'bg-error bg-opacity-20 text-error'
                    }`}>
                      {product.quantity} units
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      product.status === 'active'
                        ? 'bg-success bg-opacity-20 text-success'
                        : 'bg-error bg-opacity-20 text-error'
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-light-text dark:text-dark-text">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">⭐</span>
                      <span className="font-medium">{product.rating}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        className="p-2 hover:bg-light-border dark:hover:bg-dark-border rounded transition-colors"
                        title="View"
                      >
                        <Eye size={16} className="text-info" />
                      </button>
                      <button
                        className="p-2 hover:bg-light-border dark:hover:bg-dark-border rounded transition-colors"
                        title="Edit"
                      >
                        <Edit size={16} className="text-primary" />
                      </button>
                      <button
                        className="p-2 hover:bg-light-border dark:hover:bg-dark-border rounded transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={16} className="text-error" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredProducts.length === 0 && (
          <div className="p-12 text-center">
            <Package className="w-16 h-16 text-light-text-secondary dark:text-dark-text-secondary mx-auto mb-4 opacity-50" />
            <p className="text-light-text-secondary dark:text-dark-text-secondary text-lg font-medium">
              No products found
            </p>
            <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm mt-1">
              Try adjusting your filters or add a new product
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
