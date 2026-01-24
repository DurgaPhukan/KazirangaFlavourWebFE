import { OrderTable } from '@/components/vendor';
import { useState } from 'react';
import { Search, Filter, Download, Calendar } from 'lucide-react';
import { Input, Button } from '@/components/common';

export default function VendorOrders() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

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
    {
      id: 'ORD-005',
      customerName: 'Michael Chen',
      totalAmount: 980,
      itemCount: 2,
      status: 'pending' as const,
      date: new Date(Date.now() - 345600000).toISOString(),
    },
  ];

  const filteredOrders = orders.filter(order => {
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const stats = [
    { 
      label: 'Total Orders', 
      value: orders.length, 
      color: 'text-primary',
      bgColor: 'bg-primary',
    },
    { 
      label: 'Pending', 
      value: orders.filter(o => o.status === 'pending').length, 
      color: 'text-warning',
      bgColor: 'bg-warning',
    },
    { 
      label: 'Processing', 
      value: orders.filter(o => o.status === 'confirmed').length, 
      color: 'text-info',
      bgColor: 'bg-info',
    },
    { 
      label: 'Delivered', 
      value: orders.filter(o => o.status === 'delivered').length, 
      color: 'text-success',
      bgColor: 'bg-success',
    },
  ];

  const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">Orders</h1>
          <p className="text-light-text-secondary dark:text-dark-text-secondary mt-1">
            Manage and track all your orders
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary">
            <Calendar size={18} />
            Date Range
          </Button>
          <Button variant="secondary">
            <Download size={18} />
            Export
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div 
            key={idx} 
            className="bg-light-surface dark:bg-dark-surface rounded-lg p-5 border border-light-border dark:border-dark-border hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm font-medium">
                {stat.label}
              </p>
              <div className={`w-3 h-3 rounded-full ${stat.bgColor}`}></div>
            </div>
            <p className={`text-3xl font-bold ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Revenue Summary */}
      <div className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground rounded-lg p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-primary-foreground/80 text-sm mb-1">Total Revenue</p>
            <p className="text-4xl font-bold">₹{totalRevenue.toLocaleString()}</p>
          </div>
          <div className="text-right">
            <p className="text-primary-foreground/80 text-sm mb-1">Average Order Value</p>
            <p className="text-2xl font-semibold">₹{(totalRevenue / orders.length).toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 border border-light-border dark:border-dark-border">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={20} className="text-light-text-secondary dark:text-dark-text-secondary" />
          <h3 className="font-semibold text-light-text dark:text-dark-text">Filters</h3>
        </div>
        <div className="flex gap-4 flex-col md:flex-row">
          <div className="flex-1">
            <Input
              placeholder="Search by order ID or customer name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={<Search size={18} />}
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {['all', 'pending', 'confirmed', 'shipped', 'delivered'].map(status => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  statusFilter === status
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text hover:bg-light-border dark:hover:bg-dark-border'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-light-surface dark:bg-dark-surface rounded-lg overflow-hidden border border-light-border dark:border-dark-border">
        {filteredOrders.length > 0 ? (
          <OrderTable
            orders={filteredOrders}
            onEdit={(id) => console.log('Edit:', id)}
            onDelete={(id) => console.log('Delete:', id)}
          />
        ) : (
          <div className="p-12 text-center">
            <Search className="w-16 h-16 text-light-text-secondary dark:text-dark-text-secondary mx-auto mb-4 opacity-50" />
            <p className="text-light-text-secondary dark:text-dark-text-secondary text-lg font-medium">
              No orders found
            </p>
            <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm mt-1">
              Try adjusting your filters or search terms
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
