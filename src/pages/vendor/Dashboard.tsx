import { Package, ShoppingCart, TrendingUp, Plus, Eye, DollarSign, Users } from 'lucide-react';
import { VendorMetrics, OrderTable, AnalyticsChart } from '@/components/vendor';
import { Button } from '@/components/common';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';

interface VendorDashboardProps {
  vendorName?: string;
}

export default function VendorDashboard({ vendorName }: VendorDashboardProps) {
  const user = useSelector((state: RootState) => state.auth.user);
  const displayName = vendorName || `${user?.firstName || 'Vendor'} ${user?.lastName || ''}`.trim();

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
    <div className="space-y-8 bg-background p-6 rounded-lg">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground rounded-lg p-8 shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {displayName}! 👋</h1>
        <p className="text-primary-foreground/80">Here's what's happening with your store today.</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <VendorMetrics
          title="Total Revenue"
          value="₹45,230"
          change={12}
          icon={<DollarSign />}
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
          title="Total Customers"
          value="156"
          change={15}
          icon={<Users />}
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
          <Link to="/vendor/orders">
            <Button variant="secondary">
              <Eye size={18} />
              View All
            </Button>
          </Link>
        </div>
        <OrderTable orders={recentOrders} />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/vendor/add-product" className="block">
          <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 text-center hover:shadow-lg transition-shadow cursor-pointer border-2 border-transparent hover:border-primary">
            <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus size={32} className="text-primary" />
            </div>
            <h3 className="font-semibold text-light-text dark:text-dark-text mb-2 text-lg">Add Product</h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
              Add a new product to your inventory
            </p>
            <Button size="sm" className="w-full">Get Started</Button>
          </div>
        </Link>

        <Link to="/vendor/analytics" className="block">
          <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 text-center hover:shadow-lg transition-shadow cursor-pointer border-2 border-transparent hover:border-success">
            <div className="w-16 h-16 bg-success bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp size={32} className="text-success" />
            </div>
            <h3 className="font-semibold text-light-text dark:text-dark-text mb-2 text-lg">View Analytics</h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
              Detailed sales analytics and insights
            </p>
            <Button size="sm" className="w-full" variant="secondary">View Details</Button>
          </div>
        </Link>

        <Link to="/vendor/inventory" className="block">
          <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 text-center hover:shadow-lg transition-shadow cursor-pointer border-2 border-transparent hover:border-info">
            <div className="w-16 h-16 bg-info bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package size={32} className="text-info" />
            </div>
            <h3 className="font-semibold text-light-text dark:text-dark-text mb-2 text-lg">Manage Inventory</h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
              Monitor stock levels and restocking
            </p>
            <Button size="sm" className="w-full" variant="secondary">Manage Stock</Button>
          </div>
        </Link>
      </div>
    </div>
  );
}
