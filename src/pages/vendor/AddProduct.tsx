import { Button, Input } from '@/components/common';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { useState, useRef } from 'react';

interface ProductFormData {
  name: string;
  description: string;
  category: string;
  price: string;
  originalPrice: string;
  stock: string;
  weight: string;
  unit: string;
  tags: string;
  isNew: boolean;
  isFeatured: boolean;
}

export default function AddProduct() {
  const [formData, setFormData] = useState<ProductFormData>({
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

  const [images, setImages] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      handleFiles(files);
    }
  };

  const handleFiles = (files: FileList) => {
    const newImages: string[] = [];
    Array.from(files).forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          if (e.target?.result) {
            newImages.push(e.target.result as string);
            if (newImages.length === files.length) {
              setImages(prev => [...prev, ...newImages].slice(0, 5)); // Max 5 images
            }
          }
        };
        reader.readAsDataURL(file);
      }
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files) {
      handleFiles(files);
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (images.length === 0) {
      alert('Please add at least one product image');
      return;
    }

    const productData = {
      ...formData,
      images,
      price: parseFloat(formData.price),
      originalPrice: parseFloat(formData.originalPrice),
      stock: parseInt(formData.stock),
      weight: parseFloat(formData.weight),
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
    };

    console.log('Product data:', productData);
    alert('Product added successfully!');
    // TODO: API call to save product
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
            <span className="text-sm text-light-text-secondary dark:text-dark-text-secondary font-normal ml-2">
              ({images.length}/5 images)
            </span>
          </h2>

          {/* Image Preview Grid */}
          {images.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
              {images.map((img, index) => (
                <div key={index} className="relative aspect-square rounded-lg overflow-hidden border-2 border-light-border dark:border-dark-border group">
                  <img
                    src={img}
                    alt={`Product ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 bg-error text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={14} />
                  </button>
                  {index === 0 && (
                    <div className="absolute bottom-2 left-2 bg-primary text-white text-xs px-2 py-1 rounded">
                      Primary
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Upload Area */}
          {images.length < 5 && (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                isDragging
                  ? 'border-primary bg-primary/5'
                  : 'border-light-border dark:border-dark-border'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageSelect}
                className="hidden"
              />
              <ImageIcon size={32} className="text-primary mx-auto mb-3 opacity-50" />
              <p className="text-light-text dark:text-dark-text mb-2">
                Drag and drop your images here
              </p>
              <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
                or click to select files (Max 5 images, PNG, JPG)
              </p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 rounded-lg border border-primary text-primary hover:bg-primary hover:text-white transition-colors font-medium"
              >
                Select Images
              </button>
            </div>
          )}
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
