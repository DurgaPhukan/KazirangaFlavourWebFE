import { AnalyticsChart } from '@/components/vendor';
import { Button } from '@/components/common';
import { Calendar, Download, TrendingUp, TrendingDown, Users, ShoppingBag, DollarSign } from 'lucide-react';
import { useState } from 'react';

export default function VendorAnalytics() {
  const [dateRange, setDateRange] = useState('30days');

  const salesData = [
    { label: 'Week 1', value: 12500 },
    { label: 'Week 2', value: 15800 },
    { label: 'Week 3', value: 14200 },
    { label: 'Week 4', value: 18600 },
  ];

  const categoryData = [
    { label: 'Spices', value: 28500 },
    { label: 'Tea', value: 22800 },
    { label: 'Handicrafts', value: 14200 },
    { label: 'Textiles', value: 13500 },
  ];

  const dailyOrders = [
    { label: 'Mon', value: 24 },
    { label: 'Tue', value: 18 },
    { label: 'Wed', value: 32 },
    { label: 'Thu', value: 28 },
    { label: 'Fri', value: 42 },
    { label: 'Sat', value: 38 },
    { label: 'Sun', value: 21 },
  ];

  const topProducts = [
    { label: 'Assam Black Tea', value: 8500 },
    { label: 'Kasturi Masala', value: 7200 },
    { label: 'Golden Turmeric', value: 5800 },
    { label: 'Handicraft Bowl', value: 4300 },
  ];

  const revenueData = [
    { label: 'Jan', value: 45230 },
    { label: 'Feb', value: 52100 },
    { label: 'Mar', value: 48900 },
    { label: 'Apr', value: 61200 },
  ];

  const performanceMetrics = [
    {
      title: 'Total Revenue',
      value: '₹2,07,430',
      change: 12.5,
      icon: <DollarSign className="w-8 h-8" />,
      bgColor: 'bg-primary',
    },
    {
      title: 'Total Orders',
      value: '1,284',
      change: 8.2,
      icon: <ShoppingBag className="w-8 h-8" />,
      bgColor: 'bg-info',
    },
    {
      title: 'Active Customers',
      value: '856',
      change: 15.3,
      icon: <Users className="w-8 h-8" />,
      bgColor: 'bg-success',
    },
    {
      title: 'Avg. Order Value',
      value: '₹1,615',
      change: 5.7,
      icon: <TrendingUp className="w-8 h-8" />,
      bgColor: 'bg-warning',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">Analytics & Insights</h1>
          <p className="text-light-text-secondary dark:text-dark-text-secondary mt-1">
            Track your business performance and growth
          </p>
        </div>
        <div className="flex gap-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface text-light-text dark:text-dark-text focus:ring-2 focus:ring-primary"
          >
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
            <option value="1year">Last Year</option>
          </select>
          <Button variant="secondary">
            <Calendar size={18} />
            Custom Range
          </Button>
          <Button variant="secondary">
            <Download size={18} />
            Export Report
          </Button>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {performanceMetrics.map((metric, idx) => (
          <div 
            key={idx}
            className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 border border-light-border dark:border-dark-border hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`${metric.bgColor} bg-opacity-10 p-3 rounded-lg`}>
                <div className={`${metric.bgColor.replace('bg-', 'text-')}`}>
                  {metric.icon}
                </div>
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium ${
                metric.change >= 0 ? 'text-success' : 'text-error'
              }`}>
                {metric.change >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {Math.abs(metric.change)}%
              </div>
            </div>
            <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm mb-1">
              {metric.title}
            </p>
            <p className="text-2xl font-bold text-light-text dark:text-dark-text">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {/* Revenue Overview */}
      <div className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground rounded-lg p-8 shadow-lg">
        <h2 className="text-2xl font-bold mb-2">Revenue Overview</h2>
        <p className="text-primary-foreground/80 mb-6">Your earnings performance over time</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-primary-foreground/80 text-sm mb-1">This Month</p>
            <p className="text-3xl font-bold">₹61,200</p>
          </div>
          <div>
            <p className="text-primary-foreground/80 text-sm mb-1">Last Month</p>
            <p className="text-2xl font-semibold">₹48,900</p>
          </div>
          <div>
            <p className="text-primary-foreground/80 text-sm mb-1">Total Earnings</p>
            <p className="text-2xl font-semibold">₹2,07,430</p>
          </div>
          <div>
            <p className="text-primary-foreground/80 text-sm mb-1">Growth Rate</p>
            <p className="text-2xl font-semibold">+25.2%</p>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="lg:col-span-2">
          <AnalyticsChart
            title="Revenue Trend (Last 4 Months)"
            data={revenueData}
          />
        </div>
        <AnalyticsChart
          title="Monthly Sales Trend"
          data={salesData}
        />
        <AnalyticsChart
          title="Sales by Category"
          data={categoryData}
        />
        <AnalyticsChart
          title="Daily Orders This Week"
          data={dailyOrders}
        />
        <AnalyticsChart
          title="Top Products by Revenue"
          data={topProducts}
        />
      </div>

      {/* Key Metrics */}
      <div>
        <h2 className="text-xl font-bold text-light-text dark:text-dark-text mb-4">
          Key Performance Indicators
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 border border-light-border dark:border-dark-border">
            <div className="flex items-center justify-between mb-3">
              <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm font-medium">
                Avg. Order Value
              </p>
              <span className="text-xs text-success font-medium">+5.2%</span>
            </div>
            <p className="text-3xl font-bold text-primary mb-2">₹1,245</p>
            <div className="w-full bg-light-border dark:bg-dark-border rounded-full h-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: '78%' }}></div>
            </div>
          </div>

          <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 border border-light-border dark:border-dark-border">
            <div className="flex items-center justify-between mb-3">
              <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm font-medium">
                Conversion Rate
              </p>
              <span className="text-xs text-success font-medium">+0.6%</span>
            </div>
            <p className="text-3xl font-bold text-info mb-2">3.8%</p>
            <div className="w-full bg-light-border dark:bg-dark-border rounded-full h-2">
              <div className="bg-info h-2 rounded-full" style={{ width: '38%' }}></div>
            </div>
          </div>

          <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 border border-light-border dark:border-dark-border">
            <div className="flex items-center justify-between mb-3">
              <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm font-medium">
                Customer Retention
              </p>
              <span className="text-xs text-success font-medium">+2.1%</span>
            </div>
            <p className="text-3xl font-bold text-success mb-2">68%</p>
            <div className="w-full bg-light-border dark:bg-dark-border rounded-full h-2">
              <div className="bg-success h-2 rounded-full" style={{ width: '68%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Performing Products */}
      <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 border border-light-border dark:border-dark-border">
        <h2 className="text-xl font-bold text-light-text dark:text-dark-text mb-4">
          Top Performing Products
        </h2>
        <div className="space-y-3">
          {topProducts.map((product, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-light-bg dark:bg-dark-bg rounded-lg">
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold text-light-text-secondary dark:text-dark-text-secondary">
                  #{idx + 1}
                </span>
                <span className="font-medium text-light-text dark:text-dark-text">
                  {product.label}
                </span>
              </div>
              <div className="text-right">
                <p className="font-bold text-primary">₹{product.value.toLocaleString()}</p>
                <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary">
                  Revenue
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
