export default function AdminAnalytics() {
  const analyticsData = [
    { metric: 'Total Revenue', value: '₹45,23,000', change: '+15.3%', trend: 'up' },
    { metric: 'Total Users', value: '5,240', change: '+8.2%', trend: 'up' },
    { metric: 'Total Products', value: '1,850', change: '+12.5%', trend: 'up' },
    { metric: 'Total Orders', value: '8,420', change: '+5.1%', trend: 'up' },
    { metric: 'Avg Order Value', value: '₹535', change: '+3.2%', trend: 'up' },
    { metric: 'Conversion Rate', value: '3.8%', change: '+0.6%', trend: 'up' },
  ];

  const topVendors = [
    { name: 'Assam Foods Co.', revenue: 1245000, orders: 245 },
    { name: 'Kasturi Spices', revenue: 980000, orders: 189 },
    { name: 'Tea Valley Estate', revenue: 750000, orders: 142 },
  ];

  const topProducts = [
    { name: 'Premium Assam Black Tea', sales: 850, revenue: 382500 },
    { name: 'Kasturi Masala Mix', sales: 620, revenue: 173600 },
    { name: 'Golden Turmeric Powder', sales: 540, revenue: 216000 },
  ];

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-800 dark:to-blue-900 rounded-2xl p-8 text-white shadow-lg">
        <h1 className="text-4xl font-bold mb-2">Analytics Dashboard</h1>
        <p className="text-blue-100">Comprehensive insights into your platform's performance</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {analyticsData.map((data, idx) => {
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

      {/* Top Vendors */}
      <div className="bg-white dark:bg-dark-surface rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-blue-400 rounded"></div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Top Vendors by Revenue
          </h2>
        </div>
        <div className="space-y-4">
          {topVendors.map((vendor, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-transparent dark:from-gray-800 dark:to-transparent rounded-lg hover:from-blue-100 dark:hover:from-gray-700 transition-colors border-l-4 border-blue-500">
              <div>
                <p className="font-semibold text-gray-800 dark:text-white">{vendor.name}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                  {vendor.orders} orders
                </p>
              </div>
              <p className="font-bold text-lg text-blue-600 dark:text-blue-400">₹{vendor.revenue.toLocaleString('en-IN')}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Top Products */}
      <div className="bg-white dark:bg-dark-surface rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-green-600 to-green-400 rounded"></div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Top Products
          </h2>
        </div>
        <div className="space-y-4">
          {topProducts.map((product, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-transparent dark:from-gray-800 dark:to-transparent rounded-lg hover:from-green-100 dark:hover:from-gray-700 transition-colors border-l-4 border-green-500">
              <div>
                <p className="font-semibold text-gray-800 dark:text-white">{product.name}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                  {product.sales} units sold
                </p>
              </div>
              <p className="font-bold text-lg text-green-600 dark:text-green-400">₹{product.revenue.toLocaleString('en-IN')}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
