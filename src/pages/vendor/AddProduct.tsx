import { Button, Input } from '@/components/common';
import { Upload } from 'lucide-react';
import { useState } from 'react';

export default function AddProduct() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    originalPrice: '',
    stock: '',
    weight: '',
    unit: 'kg',
    tags: '',
    isNew: false,
    isFeatured: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Product data:', formData);
    alert('Product added successfully!');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">Add New Product</h1>

      <form onSubmit={handleSubmit} className="bg-light-surface dark:bg-dark-surface rounded-lg p-8 space-y-6">
        {/* Basic Information */}
        <div>
          <h2 className="text-lg font-semibold text-light-text dark:text-dark-text mb-4">
            Basic Information
          </h2>
          <div className="space-y-4">
            <Input
              label="Product Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter product name"
              required
            />

            <div>
              <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your product..."
                rows={5}
                className="w-full px-4 py-3 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text resize-none focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* Classification */}
        <div className="pt-4 border-t border-light-border dark:border-dark-border">
          <h2 className="text-lg font-semibold text-light-text dark:text-dark-text mb-4">
            Classification
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text focus:outline-none focus:border-primary"
                required
              >
                <option value="">Select category</option>
                <option value="Food & Beverages">Food & Beverages</option>
                <option value="Spices & Seasonings">Spices & Seasonings</option>
                <option value="Handicrafts">Handicrafts</option>
                <option value="Textiles">Textiles</option>
                <option value="Traditional Wear">Traditional Wear</option>
              </select>
            </div>

            <Input
              label="Tags"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="organic, fresh"
            />
          </div>
        </div>

        {/* Pricing & Stock */}
        <div className="pt-4 border-t border-light-border dark:border-dark-border">
          <h2 className="text-lg font-semibold text-light-text dark:text-dark-text mb-4">
            Pricing & Stock
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Selling Price (₹)"
              name="price"
              type="number"
              value={formData.price}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              required
            />
            <Input
              label="Original Price (₹)"
              name="originalPrice"
              type="number"
              value={formData.originalPrice}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              required
            />
            <Input
              label="Stock Quantity"
              name="stock"
              type="number"
              value={formData.stock}
              onChange={handleChange}
              placeholder="0"
              required
            />
            <Input
              label="Weight"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              placeholder="250"
              required
            />
          </div>
        </div>

        {/* Images */}
        <div className="pt-4 border-t border-light-border dark:border-dark-border">
          <h2 className="text-lg font-semibold text-light-text dark:text-dark-text mb-4">
            Product Images
          </h2>
          <div className="border-2 border-dashed border-light-border dark:border-dark-border rounded-lg p-8 text-center">
            <Upload size={32} className="text-primary mx-auto mb-3 opacity-50" />
            <p className="text-light-text dark:text-dark-text mb-2">
              Drag and drop your images here
            </p>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
              or click to select files
            </p>
            <button
              type="button"
              className="px-4 py-2 rounded-lg border border-primary text-primary hover:bg-primary hover:text-white transition-colors font-medium"
            >
              Select Images
            </button>
          </div>
        </div>

        {/* Flags */}
        <div className="pt-4 border-t border-light-border dark:border-dark-border">
          <h2 className="text-lg font-semibold text-light-text dark:text-dark-text mb-4">
            Product Flags
          </h2>
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="isNew"
                checked={formData.isNew}
                onChange={handleChange}
                className="w-4 h-4 rounded"
              />
              <span className="text-light-text dark:text-dark-text">Mark as New Product</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="isFeatured"
                checked={formData.isFeatured}
                onChange={handleChange}
                className="w-4 h-4 rounded"
              />
              <span className="text-light-text dark:text-dark-text">Feature This Product</span>
            </label>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4 border-t border-light-border dark:border-dark-border">
          <Button variant="secondary" type="button" className="flex-1">
            Save as Draft
          </Button>
          <Button type="submit" className="flex-1">
            Publish Product
          </Button>
        </div>
      </form>
    </div>
  );
}
