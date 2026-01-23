import { useState } from 'react';
import type { AdminTableColumn } from '@/components/admin';
import { AdminTable } from '@/components/admin';
import { Input } from '@/components/common';
import { Search, CheckCircle, XCircle } from 'lucide-react';
import { dummyProducts, dummyVendors } from '@/constants/dummyData';

export default function AdminProducts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const productsWithVendor = dummyProducts.map(p => {
    const vendorId = typeof p.vendor === 'string' ? p.vendor : p.vendor?.id;
    return {
      ...p,
      vendorName: dummyVendors.find(v => v.id === vendorId)?.shopName || 'Unknown',
      modStatus: Math.random() > 0.3 ? 'approved' : 'pending',
    };
  });

  const filteredProducts = productsWithVendor.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || p.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || p.modStatus === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const columns: AdminTableColumn[] = [
    {
      header: 'Product',
      accessor: 'name',
      render: (value: string, row: any) => (
        <div className="flex items-center gap-3">
          <img src={row.images?.[0] || row.image} alt={value} className="w-10 h-10 rounded object-cover" />
          <span className="line-clamp-1">{value}</span>
        </div>
      ),
    },
    {
      header: 'Vendor',
      accessor: 'vendorName',
    },
    {
      header: 'Category',
      accessor: 'category',
    },
    {
      header: 'Price',
      accessor: 'price',
      render: (value: number) => `₹${value.toFixed(2)}`,
    },
    {
      header: 'Status',
      accessor: 'modStatus',
      render: (value: string) => (
        <span className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
          value === 'approved' ? 'bg-success bg-opacity-20 text-success' :
          'bg-warning bg-opacity-20 text-warning'
        }`}>
          {value === 'approved' ? <CheckCircle size={14} /> : <XCircle size={14} />}
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 dark:from-green-800 dark:to-green-900 rounded-2xl p-8 text-white shadow-lg">
        <h1 className="text-4xl font-bold mb-2">Product Management</h1>
        <p className="text-green-100">Review and moderate all products</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-dark-surface rounded-xl p-6 shadow-lg border-l-4 border-green-500">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">Total Products</p>
          <p className="text-3xl font-bold text-gray-800 dark:text-white mt-2">{filteredProducts.length}</p>
          <p className="text-xs text-green-600 dark:text-green-400 mt-2">Listed in catalog</p>
        </div>
        <div className="bg-white dark:bg-dark-surface rounded-xl p-6 shadow-lg border-l-4 border-blue-500">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">Approved</p>
          <p className="text-3xl font-bold text-gray-800 dark:text-white mt-2">{filteredProducts.filter(p => p.modStatus === 'approved').length}</p>
          <p className="text-xs text-blue-600 dark:text-blue-400 mt-2">Ready for sale</p>
        </div>
        <div className="bg-white dark:bg-dark-surface rounded-xl p-6 shadow-lg border-l-4 border-orange-500">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">Pending Review</p>
          <p className="text-3xl font-bold text-gray-800 dark:text-white mt-2">{filteredProducts.filter(p => p.modStatus === 'pending').length}</p>
          <p className="text-xs text-orange-600 dark:text-orange-400 mt-2">Awaiting approval</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-dark-surface rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700 space-y-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Search & Filter</h3>
        <div className="flex gap-4 flex-col md:flex-row">
          <div className="flex-1">
            <Input
              placeholder="Search by product name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={<Search size={18} />}
              className="border-2 border-gray-300 dark:border-gray-600 rounded-lg"
            />
          </div>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-white font-medium min-w-48 focus:outline-none focus:border-green-500"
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
            className="px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-white font-medium min-w-48 focus:outline-none focus:border-green-500"
          >
            <option value="all">All Status</option>
            <option value="approved">Approved</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-dark-surface rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <AdminTable
          columns={columns}
          data={filteredProducts}
          onEdit={(row) => console.log('Edit product:', row)}
          onDelete={(row) => console.log('Delete product:', row)}
        />
      </div>
    </div>
  );
}
