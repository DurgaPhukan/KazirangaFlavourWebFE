import { Button, Input, Loader } from '@/components/common';
import { X, Link, Plus, ArrowLeft } from 'lucide-react';
import { useState, useEffect } from 'react';
import { vendorApi } from '@/services/api/vendorApi';
import { apiClient } from '@/api/client';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToast } from '@/store/slices/toastSlice';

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

export default function EditProduct() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();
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
  const [imageUrl, setImageUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [categories, setCategories] = useState<any[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch categories
        const categoriesResponse = await apiClient.get('/categories');
        const categoriesData = categoriesResponse.data as any;
        if (categoriesData.success) {
          setCategories(categoriesData.data.categories || []);
        }
        setLoadingCategories(false);

        // Fetch product details
        const productResponse = await apiClient.get(`/products/${id}`);
        const productData = productResponse.data as any;
        if (productData.success) {
          const product = productData.data.product;
          
          setFormData({
            name: product.name,
            description: product.description,
            category: product.category,
            price: product.discountPrice?.toString() || '',
            originalPrice: product.price.toString(),
            stock: product.stock.toString(),
            weight: product.weight?.split(' ')[0] || '',
            unit: product.unit || 'kg',
            tags: product.tags?.join(', ') || '',
            isNew: false,
            isFeatured: product.isFeatured || false,
          });
          setImages(product.images || []);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        dispatch(addToast({
          type: 'error',
          message: 'Failed to load product details'
        }));
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [id, dispatch]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const addImageUrl = () => {
    if (!imageUrl.trim()) {
      dispatch(addToast({
        type: 'error',
        message: 'Please enter a valid image URL'
      }));
      return;
    }

    try {
      new URL(imageUrl);
    } catch {
      dispatch(addToast({
        type: 'error',
        message: 'Please enter a valid URL'
      }));
      return;
    }

    if (images.length >= 5) {
      dispatch(addToast({
        type: 'error',
        message: 'Maximum 5 images allowed'
      }));
      return;
    }

    setImages(prev => [...prev, imageUrl]);
    setImageUrl('');
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (images.length === 0) {
      dispatch(addToast({
        type: 'error',
        message: 'Please add at least one product image'
      }));
      return;
    }

    setIsSubmitting(true);

    try {
      const productData = {
        name: formData.name,
        description: formData.description,
        category: formData.category,
        price: parseFloat(formData.originalPrice),
        discountPrice: formData.price ? parseFloat(formData.price) : undefined,
        stock: parseInt(formData.stock),
        weight: `${formData.weight} ${formData.unit}`,
        unit: formData.unit,
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        images,
        isFeatured: formData.isFeatured,
      };

      await vendorApi.updateProduct(id!, productData);
      dispatch(addToast({
        type: 'success',
        message: 'Product updated successfully!'
      }));
      navigate('/vendor/products');
    } catch (error: any) {
      console.error('Error updating product:', error);
      dispatch(addToast({
        type: 'error',
        message: error.response?.data?.message || 'Failed to update product'
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/vendor/products')}
          className="p-2 hover:bg-light-border dark:hover:bg-dark-border rounded-lg transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">Edit Product</h1>
      </div>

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
                disabled={loadingCategories}
              >
                <option value="">{loadingCategories ? 'Loading categories...' : 'Select category'}</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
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
              label="Selling Price (₹)"
              name="price"
              type="number"
              value={formData.price}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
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

          {/* Image URL Input */}
          {images.length < 5 && (
            <div className="flex gap-2 mb-4">
              <div className="flex-1">
                <Input
                  label="Image URL"
                  name="imageUrl"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  icon={<Link size={16} />}
                />
              </div>
              <button
                type="button"
                onClick={addImageUrl}
                className="mt-8 px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary-dark transition-colors font-medium flex items-center gap-2"
              >
                <Plus size={18} />
                Add Image
              </button>
            </div>
          )}

          {/* Image Preview Grid */}
          {images.length > 0 && (
            <div className="space-y-2">
              {images.map((img, index) => (
                <div key={index} className="flex items-center gap-3 p-3 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg group">
                  <div className="w-16 h-16 rounded-lg overflow-hidden border border-light-border dark:border-dark-border flex-shrink-0">
                    <img
                      src={img}
                      alt={`Product ${index + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://via.placeholder.com/64?text=Invalid';
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary truncate">
                      {img}
                    </p>
                    {index === 0 && (
                      <span className="inline-block mt-1 bg-primary text-white text-xs px-2 py-0.5 rounded">
                        Primary Image
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="flex-shrink-0 bg-error text-white p-2 rounded-lg hover:bg-error/80 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mt-2">
            Add up to 5 image URLs. The first image will be used as the primary product image.
          </p>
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
          <Button 
            variant="secondary" 
            type="button" 
            className="flex-1"
            onClick={() => navigate('/vendor/products')}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button type="submit" className="flex-1" disabled={isSubmitting}>
            {isSubmitting ? 'Updating...' : 'Update Product'}
          </Button>
        </div>
      </form>
    </div>
  );
}
