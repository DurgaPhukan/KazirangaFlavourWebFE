import { AnalyticsChart } from '@/components/vendor';

export default function VendorAnalytics() {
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

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">Analytics & Insights</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnalyticsChart
          title="Monthly Sales Trend"
          data={salesData}
        />
        <AnalyticsChart
          title="Sales by Category"
          data={categoryData}
        />
        <AnalyticsChart
          title="Daily Orders"
          data={dailyOrders}
        />
        <AnalyticsChart
          title="Top Products by Revenue"
          data={topProducts}
        />
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6">
          <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm mb-2">
            Avg. Order Value
          </p>
          <p className="text-3xl font-bold text-primary">₹1,245</p>
          <p className="text-xs text-success mt-2">+5.2% from last month</p>
        </div>

        <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6">
          <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm mb-2">
            Conversion Rate
          </p>
          <p className="text-3xl font-bold text-primary">3.8%</p>
          <p className="text-xs text-success mt-2">+0.6% from last month</p>
        </div>

        <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6">
          <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm mb-2">
            Customer Retention
          </p>
          <p className="text-3xl font-bold text-primary">68%</p>
          <p className="text-xs text-success mt-2">+2.1% from last month</p>
        </div>
      </div>
    </div>
  );
}
