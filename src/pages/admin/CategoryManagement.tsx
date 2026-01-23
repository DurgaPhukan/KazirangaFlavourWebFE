import { Button, Input } from '@/components/common';
import { useState } from 'react';
import { dummyCategories } from '@/constants/dummyData';

export default function CategoryManagement() {
  const [categories, setCategories] = useState(dummyCategories);
  const [newCategory, setNewCategory] = useState('');

  const handleAddCategory = () => {
    if (newCategory.trim()) {
      const newCat = {
        id: `CAT-${Date.now()}`,
        name: newCategory,
        slug: newCategory.toLowerCase().replace(/\s+/g, '-'),
        image: 'https://via.placeholder.com/200',
      };
      setCategories([...categories, newCat]);
      setNewCategory('');
    }
  };

  const handleDelete = (id: string) => {
    setCategories(categories.filter(c => c.id !== id));
  };

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-cyan-600 to-cyan-700 dark:from-cyan-800 dark:to-cyan-900 rounded-2xl p-8 text-white shadow-lg">
        <h1 className="text-4xl font-bold mb-2">Category Management</h1>
        <p className="text-cyan-100">Organize and manage product categories</p>
      </div>

      {/* Add New Category */}
      <div className="bg-white dark:bg-dark-surface rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-cyan-600 to-cyan-400 rounded"></div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Add New Category
          </h2>
        </div>
        <div className="flex gap-3">
          <Input
            placeholder="Enter category name..."
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddCategory()}
            className="flex-1 border-2 border-gray-300 dark:border-gray-600 rounded-lg"
          />
          <Button onClick={handleAddCategory} className="bg-cyan-600 hover:bg-cyan-700 text-white font-semibold px-8">
            + Add Category
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-gray-800 dark:to-gray-800 rounded-xl p-6 border-l-4 border-l-cyan-500">
        <p className="text-gray-600 dark:text-gray-400 font-medium">Total Categories</p>
        <p className="text-4xl font-bold text-cyan-600 dark:text-cyan-400 mt-2">{categories.length}</p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map(category => (
          <div
            key={category.id}
            className="bg-white dark:bg-dark-surface rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-gray-200 dark:border-gray-700 flex flex-col group"
          >
            <div className="h-40 overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 relative">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-2">
                {category.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 flex-1">
                <span className="font-medium">Slug:</span> <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-xs">{category.slug}</code>
              </p>
              <div className="flex gap-3">
                <Button
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium"
                  size="sm"
                >
                  Edit
                </Button>
                <Button
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium"
                  size="sm"
                  onClick={() => handleDelete(category.id)}
                >
                  Delete
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
