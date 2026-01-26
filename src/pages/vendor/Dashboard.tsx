import { Package, ShoppingCart, TrendingUp, Plus, Eye, DollarSign, Users } from 'lucide-react';
import { VendorMetrics, OrderTable, AnalyticsChart } from '@/components/vendor';
import { Button, Loader } from '@/components/common';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';
import { vendorApi } from '@/services/api/vendorApi';
import { useState, useEffect, useMemo, useCallback } from 'react';

interface VendorDashboardProps {
  vendorName?: string;
}

export default function VendorDashboard({ vendorName }: VendorDashboardProps) {
  const user = useSelector((state: RootState) => state.auth.user);
  const displayName = vendorName || `${user?.firstName || 'Vendor'} ${user?.lastName || ''}`.trim();
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const [dashboard, ordersData] = await Promise.all([
          vendorApi.getDashboard(),
          vendorApi.getOrders(1, 5), // Fetch 5 recent orders
        ]);
        setDashboardData(dashboard);
        setRecentOrders(ordersData?.orders || []);
      } catch (error) {
        console.error('Error fetching dashboard:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const stats = useMemo(() => dashboardData?.stats || {}, [dashboardData]);
  const charts = useMemo(() => dashboardData?.charts || {}, [dashboardData]);
  
  // Use real data from API or fallback to empty arrays
  const salesData = useMemo(() => charts.salesByDay || [], [charts.salesByDay]);
  const orderStatusData = useMemo(() => charts.orderStatusData || [], [charts.orderStatusData]);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8 bg-background p-3 sm:p-4 lg:p-6 rounded-lg">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground rounded-lg p-4 sm:p-6 lg:p-8 shadow-lg">
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-2">Welcome back, {displayName}! 👋</h1>
        <p className="text-sm sm:text-base text-primary-foreground/80">Here's what's happening with your store today.</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
        <VendorMetrics
          title="Total Revenue"
          value={`₹${stats.totalRevenue?.toLocaleString() || 0}`}
          change={12}
          icon={<DollarSign />}
          trend="up"
        />
        <VendorMetrics
          title="Total Orders"
          value={stats.totalOrders?.toString() || '0'}
          change={8}
          icon={<ShoppingCart />}
          trend="up"
        />
        <VendorMetrics
          title="Active Products"
          value={stats.activeProducts?.toString() || '0'}
          change={stats.outOfStockProducts > 0 ? -stats.outOfStockProducts : 0}
          icon={<Package />}
          trend={stats.outOfStockProducts > 0 ? 'down' : 'up'}
        />
        <VendorMetrics
          title="Orders to Process"
          value={stats.pendingOrders?.toString() || '0'}
          change={0}
          icon={<Users />}
          trend="up"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="lg:col-span-2">
          <AnalyticsChart
            title="Revenue - Last 7 Days"
            data={salesData}
            type="bar"
          />
        </div>
        <div>
          <AnalyticsChart
            title="Order Distribution"
            data={orderStatusData}
            type="doughnut"
          />
        </div>
      </div>

      {/* Recent Orders */}
      <div>
        <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-3 mb-4 sm:mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground">
            Recent Orders
          </h2>
          <Link to="/vendor/orders" className="w-full xs:w-auto">
            <Button variant="secondary" className="w-full xs:w-auto h-12 sm:h-auto">
              <Eye className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="ml-2">View All</span>
            </Button>
          </Link>
        </div>
        <OrderTable orders={recentOrders} />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <Link to="/vendor/add-product" className="block">
          <div className="bg-card dark:bg-card rounded-lg p-4 sm:p-6 text-center hover:shadow-lg transition-shadow cursor-pointer border-2 border-transparent hover:border-primary touch-manipulation">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Plus className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2 text-base sm:text-lg">Add Product</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
              Add a new product to your inventory
            </p>
            <Button size="sm" className="w-full h-10 sm:h-auto">Get Started</Button>
          </div>
        </Link>

        <Link to="/vendor/analytics" className="block">
          <div className="bg-card dark:bg-card rounded-lg p-4 sm:p-6 text-center hover:shadow-lg transition-shadow cursor-pointer border-2 border-transparent hover:border-green-500 touch-manipulation">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-500/10 dark:bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-green-500" />
            </div>
            <h3 className="font-semibold text-foreground mb-2 text-base sm:text-lg">View Analytics</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
              Detailed sales analytics and insights
            </p>
            <Button size="sm" className="w-full h-10 sm:h-auto" variant="secondary">View Details</Button>
          </div>
        </Link>

        <Link to="/vendor/inventory" className="block">
          <div className="bg-card dark:bg-card rounded-lg p-4 sm:p-6 text-center hover:shadow-lg transition-shadow cursor-pointer border-2 border-transparent hover:border-blue-500 touch-manipulation">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-500/10 dark:bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Package className="w-6 h-6 sm:w-8 sm:h-8 text-blue-500" />
            </div>
            <h3 className="font-semibold text-foreground mb-2 text-base sm:text-lg">Manage Inventory</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
              Monitor stock levels and restocking
            </p>
            <Button size="sm" className="w-full h-10 sm:h-auto" variant="secondary">Manage Stock</Button>
          </div>
        </Link>
      </div>
    </div>
  );
}
