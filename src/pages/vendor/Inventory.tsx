import { useState } from 'react';
import { InventoryCard } from '@/components/vendor';

export default function VendorInventory() {
  const [products] = useState([
    {
      productName: 'Premium Assam Black Tea',
      sku: 'TEA-001',
      currentStock: 45,
      minimumStock: 10,
      maxStock: 100,
      status: 'in-stock' as const,
      lastRestocked: new Date(Date.now() - 604800000).toISOString(),
    },
    {
      productName: 'Kasturi Masala Mix',
      sku: 'SPI-002',
      currentStock: 8,
      minimumStock: 10,
      maxStock: 50,
      status: 'low' as const,
      lastRestocked: new Date(Date.now() - 1209600000).toISOString(),
    },
    {
      productName: 'Golden Turmeric Powder',
      sku: 'SPI-003',
      currentStock: 0,
      minimumStock: 15,
      maxStock: 75,
      status: 'out-of-stock' as const,
      lastRestocked: new Date(Date.now() - 2592000000).toISOString(),
    },
    {
      productName: 'Bamboo Handicraft Bowl',
      sku: 'HAC-004',
      currentStock: 62,
      minimumStock: 5,
      maxStock: 80,
      status: 'in-stock' as const,
      lastRestocked: new Date(Date.now() - 345600000).toISOString(),
    },
    {
      productName: 'Mekhela Chador Saree',
      sku: 'TEX-005',
      currentStock: 12,
      minimumStock: 8,
      maxStock: 30,
      status: 'in-stock' as const,
      lastRestocked: new Date(Date.now() - 432000000).toISOString(),
    },
    {
      productName: 'Pitha Mix',
      sku: 'FOD-006',
      currentStock: 3,
      minimumStock: 20,
      maxStock: 60,
      status: 'low' as const,
      lastRestocked: new Date(Date.now() - 1814400000).toISOString(),
    },
  ]);

  const stats = [
    { label: 'Total Products', value: products.length },
    { label: 'In Stock', value: products.filter(p => p.status === 'in-stock').length },
    { label: 'Low Stock', value: products.filter(p => p.status === 'low').length },
    { label: 'Out of Stock', value: products.filter(p => p.status === 'out-of-stock').length },
  ];

  const totalValue = products.reduce((sum, p) => sum + (p.currentStock * 500), 0);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">Inventory Management</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-light-surface dark:bg-dark-surface rounded-lg p-4">
            <p className="text-light-text-secondary dark:text-dark-text-secondary text-xs mb-1">
              {stat.label}
            </p>
            <p className="text-2xl font-bold text-light-text dark:text-dark-text">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Inventory Value */}
      <div className="bg-gradient-to-r from-primary to-primary-dark text-white rounded-lg p-6">
        <p className="text-gray-100 mb-2">Total Inventory Value</p>
        <p className="text-4xl font-bold">₹{totalValue.toLocaleString('en-IN')}</p>
      </div>

      {/* Inventory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product, idx) => (
          <InventoryCard
            key={idx}
            {...product}
          />
        ))}
      </div>
    </div>
  );
}
