import { StatCard } from '@/components/admin';
import { Button } from '@/components/common';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Package, ShoppingCart, BarChart3, CheckCircle, TrendingUp, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const stats = [
    {
      title: 'Total Revenue',
      value: '₹12,45,000',
      icon: <TrendingUp />,
      trend: { value: 15, direction: 'up' as const },
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Total Users',
      value: '5,240',
      icon: <Users />,
      trend: { value: 8, direction: 'up' as const },
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Total Products',
      value: '1,850',
      icon: <Package />,
      trend: { value: 12, direction: 'up' as const },
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Total Orders',
      value: '8,420',
      icon: <ShoppingCart />,
      trend: { value: 5, direction: 'up' as const },
      color: 'from-orange-500 to-orange-600',
    },
  ];

  const recentActivities = [
    { event: 'New vendor registered', time: '2 mins ago', type: 'vendor' },
    { event: 'Order #12450 placed', time: '5 mins ago', type: 'order' },
    { event: 'New product listed', time: '15 mins ago', type: 'product' },
    { event: 'Customer complaint resolved', time: '1 hour ago', type: 'support' },
    { event: 'Payment processed', time: '2 hours ago', type: 'payment' },
  ];

  const pendingActions = [
    { title: 'Pending Vendor Verifications', count: 5, link: '/admin/vendor-verification', color: 'warning' },
    { title: 'Flagged Products', count: 3, link: '/admin/products', color: 'error' },
    { title: 'Pending Orders', count: 12, link: '/admin/orders', color: 'info' },
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* Header Section with Gradient */}
      <div className="bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-8 text-primary-foreground shadow-lg">
        <h1 className="text-4xl font-bold mb-2">Welcome back, Admin! 👋</h1>
        <p className="text-primary-foreground/80 text-lg">
          Here's your platform performance overview for the last 30 days
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {pendingActions.map((action, idx) => (
          <Link key={idx} to={action.link}>
            <div className={`p-4 rounded-lg border-2 border-${action.color} bg-${action.color}/10 hover:bg-${action.color}/20 transition-all cursor-pointer`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {action.title}
                  </p>
                  <p className={`text-3xl font-bold text-${action.color}`}>
                    {action.count}
                  </p>
                </div>
                <AlertCircle className={`w-8 h-8 text-${action.color}`} />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions using shadcn Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/admin/products">
          <Card className="hover:shadow-lg transition-all hover:scale-105 border-l-4 border-l-secondary cursor-pointer">
            <CardContent className="pt-6 text-center">
              <div className="text-4xl mb-4 bg-secondary w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Package className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-card-foreground">
                Manage Products
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Review and moderate all products
              </p>
              <Button className="w-full bg-secondary hover:bg-secondary/90" size="sm">
                Go to Products
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link to="/admin/users">
          <Card className="hover:shadow-lg transition-all hover:scale-105 border-l-4 border-l-success cursor-pointer">
            <CardContent className="pt-6 text-center">
              <div className="text-4xl mb-4 bg-success w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-card-foreground">
                Manage Users
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Monitor users and vendors
              </p>
              <Button className="w-full bg-success hover:bg-success/90" size="sm">
                Go to Users
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link to="/admin/vendor-verification">
          <Card className="hover:shadow-lg transition-all hover:scale-105 border-l-4 border-l-primary cursor-pointer">
            <CardContent className="pt-6 text-center">
              <div className="text-4xl mb-4 bg-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-card-foreground">
                Verify Vendors
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Review vendor applications
              </p>
              <Button className="w-full bg-primary hover:bg-primary/90" size="sm">
                Go to Verification
              </Button>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Recent Activities using shadcn Card */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="border-b pb-4">
          <CardTitle className="text-2xl flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-primary to-primary/40 rounded" />
            Recent Activities
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-4">
            {recentActivities.map((activity, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors border-l-4 border-transparent hover:border-primary">
                <div className="flex items-center gap-4 flex-1">
                  <div className={`w-3 h-3 rounded-full ${
                    activity.type === 'vendor' ? 'bg-primary' :
                    activity.type === 'order' ? 'bg-warning' :
                    activity.type === 'product' ? 'bg-success' :
                    activity.type === 'support' ? 'bg-info' :
                    'bg-secondary'
                  }`} />
                  <p className="text-foreground font-medium">{activity.event}</p>
                </div>
                <span className="text-xs text-muted-foreground font-semibold bg-muted px-3 py-1 rounded-full">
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
