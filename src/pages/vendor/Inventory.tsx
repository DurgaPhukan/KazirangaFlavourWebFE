import { useState, useEffect } from 'react';
import { InventoryCard } from '@/components/vendor';
import { Button, Loader } from '@/components/common';
import { Download, Upload, AlertTriangle, TrendingDown, Package } from 'lucide-react';
import { vendorApi } from '@/services/api/vendorApi';

export default function VendorInventory() {
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await vendorApi.getProducts(1, 100);
        const productsWithInventory = (data.products || []).map((p: any) => ({
          productName: p.name,
          sku: p.sku || `SKU-${p.id}`,
          currentStock: p.stock || 0,
          minimumStock: p.minStock || 10,
          maxStock: p.maxStock || 100,
          status: p.stock === 0 ? 'out-of-stock' as const : p.stock < (p.minStock || 10) ? 'low' as const : 'in-stock' as const,
          lastRestocked: p.updatedAt || new Date().toISOString(),
        }));
        setProducts(productsWithInventory);
      } catch (error) {
        console.error('Error fetching inventory:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (isLoading) {
    return <Loader />;
  }

  const stats = [
    { 
      label: 'Total Products', 
      value: products.length, 
      color: 'text-primary',
      bgColor: 'bg-primary',
      icon: <Package className="w-6 h-6" />
    },
    { 
      label: 'In Stock', 
      value: products.filter(p => p.status === 'in-stock').length, 
      color: 'text-success',
      bgColor: 'bg-success',
      icon: <Package className="w-6 h-6" />
    },
    { 
      label: 'Low Stock', 
      value: products.filter(p => p.status === 'low').length, 
      color: 'text-warning',
      bgColor: 'bg-warning',
      icon: <TrendingDown className="w-6 h-6" />
    },
    { 
      label: 'Out of Stock', 
      value: products.filter(p => p.status === 'out-of-stock').length, 
      color: 'text-error',
      bgColor: 'bg-error',
      icon: <AlertTriangle className="w-6 h-6" />
    },
  ];

  const totalValue = products.reduce((sum, p) => sum + (p.currentStock * 500), 0);
  const lowStockProducts = products.filter(p => p.status === 'low' || p.status === 'out-of-stock');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">Inventory Management</h1>
          <p className="text-light-text-secondary dark:text-dark-text-secondary mt-1">
            Monitor and manage your product stock levels
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary">
            <Upload size={18} />
            Import
          </Button>
          <Button variant="secondary">
            <Download size={18} />
            Export
          </Button>
        </div>
      </div>

      {/* Low Stock Alert */}
      {lowStockProducts.length > 0 && (
        <div className="bg-warning bg-opacity-10 border-2 border-warning rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-warning flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-warning mb-1">Stock Alert!</h3>
              <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm">
                {lowStockProducts.length} product{lowStockProducts.length > 1 ? 's' : ''} need{lowStockProducts.length === 1 ? 's' : ''} restocking:
                <span className="font-medium text-light-text dark:text-dark-text ml-1">
                  {lowStockProducts.map(p => p.productName).join(', ')}
                </span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div 
            key={idx} 
            className="bg-light-surface dark:bg-dark-surface rounded-lg p-5 border border-light-border dark:border-dark-border hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`${stat.bgColor} bg-opacity-10 p-2 rounded-lg`}>
                <div className={stat.color}>{stat.icon}</div>
              </div>
              <div className={`w-3 h-3 rounded-full ${stat.bgColor}`}></div>
            </div>
            <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm mb-1">
              {stat.label}
            </p>
            <p className={`text-3xl font-bold ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Inventory Value */}
      <div className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground rounded-lg p-8 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-primary-foreground/80 mb-2">Total Inventory Value</p>
            <p className="text-4xl font-bold">₹{totalValue.toLocaleString('en-IN')}</p>
          </div>
          <div className="text-right">
            <p className="text-primary-foreground/80 mb-2">Avg. Product Value</p>
            <p className="text-2xl font-semibold">
              ₹{Math.round(totalValue / products.length).toLocaleString('en-IN')}
            </p>
          </div>
        </div>
      </div>

      {/* Inventory Grid */}
      <div>
        <h2 className="text-xl font-bold text-light-text dark:text-dark-text mb-4">
          All Products
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, idx) => (
            <InventoryCard
              key={idx}
              {...product}
          />
        ))}
      </div>
    </div>
    </div>
  );
}
