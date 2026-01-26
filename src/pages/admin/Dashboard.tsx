import { StatCard } from '@/components/admin';
import { Button, Loader } from '@/components/common';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Package, ShoppingCart, BarChart3, CheckCircle, TrendingUp, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { adminApi } from '@/services/api/adminApi';
import { useState, useEffect, useMemo, useCallback } from 'react';

export default function AdminDashboard() {
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const data = await adminApi.getDashboard();
        setDashboardData(data);
      } catch (error) {
        console.error('Error fetching dashboard:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  // Transform API data to stats array format
  const statsData = dashboardData?.stats || {};
  const stats = useMemo(() => [
    {
      title: 'Total Revenue',
      value: `₹${statsData.totalRevenue || 0}`,
      icon: <TrendingUp />,
      trend: { value: 0, direction: 'up' as const },
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Total Users',
      value: `${statsData.totalUsers || 0}`,
      icon: <Users />,
      trend: { value: 0, direction: 'up' as const },
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Total Products',
      value: `${statsData.totalProducts || 0}`,
      icon: <Package />,
      trend: { value: 0, direction: 'up' as const },
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Total Orders',
      value: `${statsData.totalOrders || 0}`,
      icon: <ShoppingCart />,
      trend: { value: 0, direction: 'up' as const },
      color: 'from-orange-500 to-orange-600',
    },
  ], [statsData.totalRevenue, statsData.totalUsers, statsData.totalProducts, statsData.totalOrders]);

  const recentActivities = dashboardData?.recentActivities || [];
  const pendingActions = dashboardData?.pendingActions || [];

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8 pb-8 sm:pb-10">
      {/* Header Section with Gradient */}
      <div className="bg-gradient-to-r from-primary to-primary/80 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 text-primary-foreground shadow-lg">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-1 sm:mb-2">Welcome back, Admin! 👋</h1>
        <p className="text-primary-foreground/80 text-sm sm:text-base lg:text-lg">
          Here's your platform performance overview for the last 30 days
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
        {stats.map((stat, idx) => (
          <StatCard
            key={idx}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            trend={stat.trend}
            color={stat.color}
          />
        ))}
      </div>

      {/* Pending Actions Alert */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        {pendingActions.map((action: any, idx: number) => (
          <Link key={idx} to={action.link}>
            <div className={`p-3 sm:p-4 rounded-lg border-2 border-${action.color} bg-${action.color}/10 hover:bg-${action.color}/20 transition-all cursor-pointer touch-manipulation`}>
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm text-muted-foreground mb-0.5 sm:mb-1">
                    {action.title}
                  </p>
                  <p className={`text-2xl sm:text-3xl font-bold text-${action.color}`}>
                    {action.count}
                  </p>
                </div>
                <AlertCircle className={`w-6 h-6 sm:w-8 sm:h-8 text-${action.color} flex-shrink-0`} />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions using shadcn Card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        <Link to="/admin/products">
          <Card className="hover:shadow-lg transition-all hover:scale-105 border-l-4 border-l-secondary cursor-pointer">
            <CardContent className="pt-4 sm:pt-6 text-center">
              <div className="text-4xl mb-3 sm:mb-4 bg-secondary w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto">
                <Package className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="font-semibold text-base sm:text-lg mb-1 sm:mb-2 text-card-foreground">
                Manage Products
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                Review and moderate all products
              </p>
              <Button className="w-full bg-secondary hover:bg-secondary/90 h-10 sm:h-auto" size="sm">
                Go to Products
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link to="/admin/users">
          <Card className="hover:shadow-lg transition-all hover:scale-105 border-l-4 border-l-success cursor-pointer">
            <CardContent className="pt-4 sm:pt-6 text-center">
              <div className="text-4xl mb-3 sm:mb-4 bg-success w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto">
                <Users className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="font-semibold text-base sm:text-lg mb-1 sm:mb-2 text-card-foreground">
                Manage Users
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                Monitor users and vendors
              </p>
              <Button className="w-full bg-success hover:bg-success/90 h-10 sm:h-auto" size="sm">
                Go to Users
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link to="/admin/vendor-verification">
          <Card className="hover:shadow-lg transition-all hover:scale-105 border-l-4 border-l-primary cursor-pointer">
            <CardContent className="pt-4 sm:pt-6 text-center">
              <div className="text-4xl mb-3 sm:mb-4 bg-primary w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="font-semibold text-base sm:text-lg mb-1 sm:mb-2 text-card-foreground">
                Verify Vendors
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                Review vendor applications
              </p>
              <Button className="w-full bg-primary hover:bg-primary/90 h-10 sm:h-auto" size="sm">
                Go to Verification
              </Button>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Recent Activities using shadcn Card */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="border-b pb-3 sm:pb-4">
          <CardTitle className="text-lg sm:text-xl lg:text-2xl flex items-center gap-2 sm:gap-3">
            <div className="w-1 h-6 sm:h-8 bg-gradient-to-b from-primary to-primary/40 rounded" />
            Recent Activities
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4 sm:pt-6">
          <div className="space-y-2 sm:space-y-3 lg:space-y-4">
            {recentActivities.map((activity: any, idx: number) => (
              <div key={idx} className="flex items-center justify-between p-2.5 sm:p-3 lg:p-4 bg-muted/30 dark:bg-muted/10 rounded-lg hover:bg-muted/50 dark:hover:bg-muted/20 transition-colors border-l-4 border-transparent hover:border-primary">
                <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 flex-1 min-w-0">
                  <div className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full flex-shrink-0 ${
                    activity.type === 'vendor' ? 'bg-primary' :
                    activity.type === 'order' ? 'bg-warning' :
                    activity.type === 'product' ? 'bg-success' :
                    activity.type === 'support' ? 'bg-info' :
                    'bg-secondary'
                  }`} />
                  <p className="text-foreground font-medium text-xs sm:text-sm truncate">{activity.event}</p>
                </div>
                <span className="text-xs text-muted-foreground font-semibold bg-muted dark:bg-muted/20 px-2 sm:px-3 py-1 rounded-full whitespace-nowrap ml-2">
                  {activity.time}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
