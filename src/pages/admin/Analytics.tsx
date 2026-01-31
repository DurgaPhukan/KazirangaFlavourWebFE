import { useState, useEffect, useMemo } from 'react';
import { Loader } from '@/components/common';
import { adminApi } from '@/services/api/adminApi';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function AdminAnalytics() {
  const [analyticsData, setAnalyticsData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const data = await adminApi.getAnalytics();
        console.log('Analytics data:', data);
        console.log('revenueByMonth:', data?.revenueByMonth);
        console.log('topProducts:', data?.topProducts);
        console.log('ordersByStatus:', data?.ordersByStatus);
        console.log('userGrowth:', data?.userGrowth);
        setAnalyticsData(data);
      } catch (error) {
        console.error('Error fetching analytics:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  // Calculate metrics from analytics data
  const metrics = useMemo(() => {
    if (!analyticsData) return [];

    const totalRevenue = analyticsData.revenueByMonth?.reduce((sum: number, item: any) => sum + (item.revenue || 0), 0) || 0;
    const totalOrders = analyticsData.revenueByMonth?.reduce((sum: number, item: any) => sum + (item.count || 0), 0) || 0;
    const totalUsers = analyticsData.userGrowth?.reduce((sum: number, item: any) => sum + (item.count || 0), 0) || 0;
    const avgOrderValue = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;

    return [
      { metric: 'Total Revenue (6 months)', value: `₹${totalRevenue.toLocaleString('en-IN')}`, change: '0%', trend: 'up' },
      { metric: 'Total Users', value: totalUsers, change: '0%', trend: 'up' },
      { metric: 'Total Products', value: analyticsData.topProducts?.length || 0, change: '0%', trend: 'up' },
      { metric: 'Total Orders (6 months)', value: totalOrders, change: '0%', trend: 'up' },
      { metric: 'Avg Order Value', value: `₹${avgOrderValue.toLocaleString('en-IN')}`, change: '0%', trend: 'up' },
      { metric: 'Product Catalog', value: analyticsData.topProducts?.length || 0, change: '0%', trend: 'up' },
    ];
  }, [analyticsData]);

  const topProducts = analyticsData?.topProducts || [];
  const ordersByStatus = analyticsData?.ordersByStatus || [];
  const revenueByMonth = analyticsData?.revenueByMonth || [];
  const userGrowth = analyticsData?.userGrowth || [];

  // Prepare chart data
  const revenueChartData = {
    labels: revenueByMonth.map((item: any) => item._id),
    datasets: [
      {
        label: 'Revenue (₹)',
        data: revenueByMonth.map((item: any) => item.revenue),
        borderColor: 'rgb(var(--primary))',
        backgroundColor: 'rgba(var(--primary) / 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const ordersChartData = {
    labels: revenueByMonth.map((item: any) => item._id),
    datasets: [
      {
        label: 'Orders',
        data: revenueByMonth.map((item: any) => item.count),
        backgroundColor: 'rgba(var(--success) / 0.8)',
        borderColor: 'rgb(var(--success))',
        borderWidth: 1,
      },
    ],
  };

  const statusChartData = {
    labels: ordersByStatus.map((item: any) => item._id),
    datasets: [
      {
        data: ordersByStatus.map((item: any) => item.count),
        backgroundColor: [
          'rgba(var(--chart-1) / 0.8)',
          'rgba(var(--chart-2) / 0.8)',
          'rgba(var(--chart-3) / 0.8)',
          'rgba(var(--chart-4) / 0.8)',
          'rgba(var(--chart-5) / 0.8)',
        ],
        borderColor: [
          'rgb(var(--chart-1))',
          'rgb(var(--chart-2))',
          'rgb(var(--chart-3))',
          'rgb(var(--chart-4))',
          'rgb(var(--chart-5))',
        ],
        borderWidth: 2,
      },
    ],
  };

  const topProductsChartData = {
    labels: topProducts.slice(0, 5).map((item: any) => item.name),
    datasets: [
      {
        label: 'Units Sold',
        data: topProducts.slice(0, 5).map((item: any) => item.soldCount),
        backgroundColor: 'rgba(var(--secondary) / 0.8)',
        borderColor: 'rgb(var(--secondary))',
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right' as const,
      },
    },
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-800 dark:to-blue-900 rounded-2xl p-8 text-white shadow-lg">
        <h1 className="text-4xl font-bold mb-2">Analytics Dashboard</h1>
        <p className="text-blue-100">Comprehensive insights into your platform's performance</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map((data, idx) => {
          const colors = ['from-blue-500 to-blue-600', 'from-green-500 to-green-600', 'from-purple-500 to-purple-600', 'from-orange-500 to-orange-600', 'from-pink-500 to-pink-600', 'from-indigo-500 to-indigo-600'];
          return (
            <div key={idx} className={`bg-gradient-to-br ${colors[idx % colors.length]} rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow transform hover:scale-105`}>
              <p className="text-blue-100 text-sm font-medium mb-3">
                {data.metric}
              </p>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-bold">
                  {data.value}
                </p>
                <span className="text-xs font-semibold bg-white/20 px-3 py-1 rounded-full">
                  {data.trend === 'up' ? '↑' : '↓'} {data.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Revenue by Month */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-500/60 rounded"></div>
            <h2 className="text-2xl font-bold text-card-foreground">
              Revenue Trend
            </h2>
          </div>
          {revenueByMonth.length > 0 ? (
            <div className="h-80">
              <Line data={revenueChartData} options={chartOptions} />
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-4">No revenue data available</p>
          )}
        </div>

        <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 bg-gradient-to-b from-green-500 to-green-500/60 rounded"></div>
            <h2 className="text-2xl font-bold text-card-foreground">
              Orders by Month
            </h2>
          </div>
          {revenueByMonth.length > 0 ? (
            <div className="h-80">
              <Bar data={ordersChartData} options={chartOptions} />
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-4">No order data available</p>
          )}
        </div>
      </div>

      {/* Orders by Status Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 bg-gradient-to-b from-orange-500 to-orange-500/60 rounded"></div>
            <h2 className="text-2xl font-bold text-card-foreground">
              Orders by Status
            </h2>
          </div>
          {ordersByStatus.length > 0 ? (
            <div className="h-80 flex items-center justify-center">
              <Doughnut data={statusChartData} options={doughnutOptions} />
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-4">No order status data available</p>
          )}
        </div>

        <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 bg-gradient-to-b from-purple-500 to-purple-500/60 rounded"></div>
            <h2 className="text-2xl font-bold text-card-foreground">
              Top 5 Products
            </h2>
          </div>
          {topProducts.length > 0 ? (
            <div className="h-80">
              <Bar data={topProductsChartData} options={chartOptions} />
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-4">No product data available</p>
          )}
        </div>
      </div>

      {/* Revenue Details Table */}
      <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-primary to-primary/60 rounded"></div>
          <h2 className="text-2xl font-bold text-card-foreground">
            Revenue by Month - Details
          </h2>
        </div>
        {revenueByMonth.length > 0 ? (
          <div className="space-y-4">
            {revenueByMonth.map((month: any, idx: number) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-transparent dark:from-gray-800 dark:to-transparent rounded-lg hover:from-blue-100 dark:hover:from-gray-700 transition-colors border-l-4 border-blue-500">
                <div>
                  <p className="font-semibold text-gray-800 dark:text-white">{month._id || 'N/A'}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    {month.count || 0} orders
                  </p>
                </div>
                <p className="font-bold text-lg text-blue-600 dark:text-blue-400">₹{(month.revenue || 0).toLocaleString('en-IN')}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-4">No revenue data available</p>
        )}
      </div>
    </div>
  );
}
