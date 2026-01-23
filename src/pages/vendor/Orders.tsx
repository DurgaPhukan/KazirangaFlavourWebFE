import { OrderTable } from '@/components/vendor';
import { useState } from 'react';

export default function VendorOrders() {
  const [statusFilter, setStatusFilter] = useState('all');

  const orders = [
    {
      id: 'ORD-001',
      customerName: 'Raj Kumar',
      totalAmount: 1200,
      itemCount: 3,
      status: 'confirmed' as const,
      date: new Date().toISOString(),
    },
    {
      id: 'ORD-002',
      customerName: 'Priya Singh',
      totalAmount: 850,
      itemCount: 2,
      status: 'shipped' as const,
      date: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: 'ORD-003',
      customerName: 'Amit Patel',
      totalAmount: 2300,
      itemCount: 5,
      status: 'pending' as const,
      date: new Date(Date.now() - 172800000).toISOString(),
    },
    {
      id: 'ORD-004',
      customerName: 'Sarah Johnson',
      totalAmount: 1500,
      itemCount: 3,
      status: 'delivered' as const,
      date: new Date(Date.now() - 259200000).toISOString(),
    },
  ];

  const filteredOrders = statusFilter === 'all'
    ? orders
    : orders.filter(o => o.status === statusFilter);

  const stats = [
    { label: 'Total Orders', value: orders.length, color: 'text-primary' },
    { label: 'Pending', value: orders.filter(o => o.status === 'pending').length, color: 'text-error' },
    { label: 'Processing', value: orders.filter(o => o.status === 'confirmed').length, color: 'text-warning' },
    { label: 'Delivered', value: orders.filter(o => o.status === 'delivered').length, color: 'text-success' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">Orders</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-light-surface dark:bg-dark-surface rounded-lg p-4">
            <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm mb-2">
              {stat.label}
            </p>
            <p className={`text-3xl font-bold ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {['all', 'pending', 'confirmed', 'shipped', 'delivered'].map(status => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              statusFilter === status
                ? 'bg-primary text-white'
                : 'bg-light-surface dark:bg-dark-surface text-light-text dark:text-dark-text'
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <OrderTable
        orders={filteredOrders}
        onEdit={(id) => console.log('Edit:', id)}
        onDelete={(id) => console.log('Delete:', id)}
      />
    </div>
  );
}
