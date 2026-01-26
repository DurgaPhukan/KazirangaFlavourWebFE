import { useState, useEffect, useMemo, useCallback } from 'react';
import type { AdminTableColumn } from '@/components/admin';
import { AdminTable } from '@/components/admin';
import { Input, Loader } from '@/components/common';
import { Search, CheckCircle, XCircle } from 'lucide-react';
import { adminApi } from '@/services/api/adminApi';

export default function AdminProducts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await adminApi.getProducts(1, 100);
      const productsWithVendor = (response.products || []).map((p: any) => ({
        ...p,
        id: p._id || p.id,
        vendorName: p.vendorId?.shopName || 'Unknown Vendor',
        categoryName: typeof p.category === 'object' && p.category?.name ? p.category.name : p.category,
        modStatus: p.isActive ? 'approved' : 'pending',
      }));
      setProducts(productsWithVendor);
    } catch (error) {
      console.error('Error fetching products:', error);
      setProducts([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const filteredProducts = useMemo(() => products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || p.categoryName === filterCategory;
    const matchesStatus = filterStatus === 'all' || p.modStatus === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  }), [products, searchTerm, filterCategory, filterStatus]);

  const columns: AdminTableColumn[] = useMemo(() => [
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
      accessor: 'categoryName',
    },
    {
      header: 'Price',
      accessor: 'price',
      render: (value: number) => `₹${(value || 0).toFixed(2)}`,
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
          {value ? value.charAt(0).toUpperCase() + value.slice(1) : 'Unknown'}
        </span>
      ),
    },
  ], []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 dark:from-green-800 dark:to-green-900 rounded-2xl p-8 text-white shadow-lg">
        <h1 className="text-4xl font-bold mb-2">Product Management</h1>
        <p className="text-green-100">Review and moderate all products</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-card rounded-xl p-4 sm:p-6 shadow-lg border-l-4 border-green-500">
          <p className="text-muted-foreground text-xs sm:text-sm font-medium">Total Products</p>
          <p className="text-2xl sm:text-3xl font-bold text-foreground mt-2">{filteredProducts.length}</p>
          <p className="text-xs text-green-600 dark:text-green-400 mt-2">Listed in catalog</p>
        </div>
        <div className="bg-card rounded-xl p-4 sm:p-6 shadow-lg border-l-4 border-primary">
          <p className="text-muted-foreground text-xs sm:text-sm font-medium">Approved</p>
          <p className="text-2xl sm:text-3xl font-bold text-foreground mt-2">{filteredProducts.filter(p => p.modStatus === 'approved').length}</p>
          <p className="text-xs text-primary mt-2">Ready for sale</p>
        </div>
        <div className="bg-card rounded-xl p-4 sm:p-6 shadow-lg border-l-4 border-amber-500">
          <p className="text-muted-foreground text-xs sm:text-sm font-medium">Pending Review</p>
          <p className="text-2xl sm:text-3xl font-bold text-foreground mt-2">{filteredProducts.filter(p => p.modStatus === 'pending').length}</p>
          <p className="text-xs text-amber-600 dark:text-amber-400 mt-2">Awaiting approval</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-card rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 shadow-lg border border-border space-y-4">
        <h3 className="text-base sm:text-lg font-semibold text-foreground mb-3 sm:mb-4">Search & Filter</h3>
        <div className="flex gap-3 sm:gap-4 flex-col">
          <div className="w-full">
            <Input
              placeholder="Search by product name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={<Search className="w-4 h-4 sm:w-5 sm:h-5" />}
              className="border-2 border-border dark:border-border/50 rounded-lg h-12 sm:h-auto"
            />
          </div>
          <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 sm:px-4 py-3 rounded-lg border-2 border-border dark:border-border/50 bg-background text-foreground font-medium w-full focus:outline-none focus:border-primary h-12 sm:h-auto touch-manipulation text-sm sm:text-base"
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
              className="px-3 sm:px-4 py-3 rounded-lg border-2 border-border dark:border-border/50 bg-background text-foreground font-medium w-full focus:outline-none focus:border-primary h-12 sm:h-auto touch-manipulation text-sm sm:text-base"
            >
              <option value="all">All Status</option>
              <option value="approved">Approved</option>
              <option value="pending">Pending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-card rounded-xl sm:rounded-2xl shadow-lg border border-border overflow-hidden">
        <div className="overflow-x-auto -mx-4 sm:mx-0">
          <div className="inline-block min-w-full align-middle">
            <AdminTable
              columns={columns}
              data={filteredProducts}
              onEdit={(row) => console.log('Edit product:', row)}
              onDelete={(row) => console.log('Delete product:', row)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
