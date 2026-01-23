import { Package, ShoppingCart, TrendingUp } from 'lucide-react';
import { VendorMetrics, OrderTable, AnalyticsChart } from '@/components/vendor';
import { Button } from '@/components/common';

interface VendorDashboardProps {
  vendorName?: string;
}

export default function VendorDashboard({ vendorName = 'Assam Foods Co.' }: VendorDashboardProps) {

  const recentOrders = [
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
  ];

  const salesData = [
    { label: 'Mon', value: 4200 },
    { label: 'Tue', value: 3800 },
    { label: 'Wed', value: 5100 },
    { label: 'Thu', value: 4600 },
    { label: 'Fri', value: 6200 },
    { label: 'Sat', value: 5800 },
    { label: 'Sun', value: 4900 },
  ];

  const categoryData = [
    { label: 'Spices', value: 8500 },
    { label: 'Tea', value: 6800 },
    { label: 'Handicrafts', value: 4200 },
    { label: 'Textiles', value: 3500 },
  ];

  return (
    <div className="space-y-8 bg-slate-50 dark:bg-dark-bg p-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-primary-dark text-white rounded-lg p-8">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {vendorName}! 👋</h1>
        <p className="text-gray-100">Here's what's happening with your store today.</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <VendorMetrics
          title="Total Revenue"
          value="₹45,230"
          change={12}
          icon="💰"
          trend="up"
        />
        <VendorMetrics
          title="Total Orders"
          value="284"
          change={8}
          icon={<ShoppingCart />}
          trend="up"
        />
        <VendorMetrics
          title="Active Products"
          value="42"
          change={-2}
          icon={<Package />}
          trend="down"
        />
        <VendorMetrics
          title="Customer Rating"
          value="4.8"
          change={0.3}
          icon="⭐"
          trend="up"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AnalyticsChart
            title="Sales This Week"
            data={salesData}
          />
        </div>
        <AnalyticsChart
          title="Sales by Category"
          data={categoryData}
        />
      </div>

      {/* Recent Orders */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-light-text dark:text-dark-text">
            Recent Orders
          </h2>
          <Button variant="secondary">View All</Button>
        </div>
        <OrderTable orders={recentOrders} />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 text-center">
          <Package size={32} className="text-primary mx-auto mb-3" />
          <h3 className="font-semibold text-light-text dark:text-dark-text mb-2">Add Product</h3>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
            Add a new product to your inventory
          </p>
          <Button size="sm" className="w-full">Add Product</Button>
        </div>

        <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 text-center">
          <TrendingUp size={32} className="text-success mx-auto mb-3" />
          <h3 className="font-semibold text-light-text dark:text-dark-text mb-2">View Analytics</h3>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
            Detailed sales analytics and insights
          </p>
          <Button size="sm" className="w-full">View Analytics</Button>
        </div>

        <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 text-center">
          <Package size={32} className="text-info mx-auto mb-3" />
          <h3 className="font-semibold text-light-text dark:text-dark-text mb-2">Manage Inventory</h3>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
            Monitor stock levels and restocking
          </p>
          <Button size="sm" className="w-full">Manage Inventory</Button>
        </div>
      </div>
    </div>
  );
}
