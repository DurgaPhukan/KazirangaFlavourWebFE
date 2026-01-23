import { useState } from 'react';
import { Search, Plus, Edit, Trash2, Eye } from 'lucide-react';
import { Button, Input } from '@/components/common';
import { dummyProducts } from '@/constants/dummyData';

export default function VendorProducts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const products = dummyProducts.map(p => ({
    ...p,
    quantity: Math.floor(Math.random() * 100) + 1,
  }));

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || p.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">My Products</h1>
        <Button>
          <Plus size={18} />
          Add Product
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 space-y-4">
        <div className="flex gap-4 flex-col md:flex-row">
          <div className="flex-1">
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
            className="px-4 py-3 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text"
          >
            <option value="all">All Categories</option>
            <option value="Food & Beverages">Food & Beverages</option>
            <option value="Spices & Seasonings">Spices & Seasonings</option>
            <option value="Handicrafts">Handicrafts</option>
            <option value="Textiles">Textiles</option>
            <option value="Traditional Wear">Traditional Wear</option>
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-light-surface dark:bg-dark-surface rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg">
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">Product</th>
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">Category</th>
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">Price</th>
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">Stock</th>
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">Rating</th>
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map(product => (
                <tr key={product.id} className="border-b border-light-border dark:border-dark-border hover:bg-light-bg dark:hover:bg-dark-bg">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.images?.[0] || product.image}
                        alt={product.name}
                        className="w-10 h-10 rounded object-cover"
                      />
                      <span className="font-medium text-light-text dark:text-dark-text line-clamp-1">
                        {product.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-light-text-secondary dark:text-dark-text-secondary">
                    {product.category}
                  </td>
                  <td className="px-6 py-4 font-semibold text-primary">
                    ₹{product.price.toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      product.quantity > 20
                        ? 'bg-success bg-opacity-20 text-success'
                        : product.quantity > 5
                        ? 'bg-warning bg-opacity-20 text-warning'
                        : 'bg-error bg-opacity-20 text-error'
                    }`}>
                      {product.quantity}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-light-text dark:text-dark-text">
                    ⭐ {product.rating}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-light-border dark:hover:bg-dark-border rounded transition-colors">
                        <Eye size={16} className="text-info" />
                      </button>
                      <button className="p-2 hover:bg-light-border dark:hover:bg-dark-border rounded transition-colors">
                        <Edit size={16} className="text-primary" />
                      </button>
                      <button className="p-2 hover:bg-light-border dark:hover:bg-dark-border rounded transition-colors">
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
            <p className="text-light-text-secondary dark:text-dark-text-secondary">
              No products found
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
