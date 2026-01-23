export default function EarningsReport() {
  const earnings = [
    { month: 'January', total: 45230, orders: 128, avgOrder: 353 },
    { month: 'February', total: 52100, orders: 142, avgOrder: 367 },
    { month: 'March', total: 61500, orders: 165, avgOrder: 373 },
    { month: 'April', total: 58900, orders: 151, avgOrder: 390 },
    { month: 'May', total: 67200, orders: 178, avgOrder: 378 },
    { month: 'June', total: 73450, orders: 192, avgOrder: 383 },
  ];

  const totalEarnings = earnings.reduce((sum, m) => sum + m.total, 0);
  const totalOrders = earnings.reduce((sum, m) => sum + m.orders, 0);
  const avgEarnings = (totalEarnings / earnings.length).toFixed(0);

  const payouts = [
    { date: '2024-06-05', amount: 73450, status: 'completed', transactionId: 'TXN-001' },
    { date: '2024-05-05', amount: 67200, status: 'completed', transactionId: 'TXN-002' },
    { date: '2024-04-05', amount: 58900, status: 'completed', transactionId: 'TXN-003' },
    { date: '2024-03-05', amount: 61500, status: 'completed', transactionId: 'TXN-004' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">Earnings & Payouts</h1>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6">
          <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm mb-2">
            Total Earnings
          </p>
          <p className="text-3xl font-bold text-primary">₹{totalEarnings.toLocaleString('en-IN')}</p>
          <p className="text-xs text-success mt-2">+12.5% from last period</p>
        </div>

        <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6">
          <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm mb-2">
            Avg. Monthly Earnings
          </p>
          <p className="text-3xl font-bold text-primary">₹{avgEarnings}</p>
          <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mt-2">
            {Math.round(totalOrders / earnings.length)} orders/month
          </p>
        </div>

        <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6">
          <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm mb-2">
            Outstanding Balance
          </p>
          <p className="text-3xl font-bold text-warning">₹12,450</p>
          <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mt-2">
            Payable on 15th July
          </p>
        </div>
      </div>

      {/* Earnings Table */}
      <div className="bg-light-surface dark:bg-dark-surface rounded-lg overflow-hidden">
        <div className="p-6 border-b border-light-border dark:border-dark-border">
          <h2 className="text-lg font-semibold text-light-text dark:text-dark-text">
            Monthly Earnings
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg">
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">
                  Month
                </th>
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">
                  Total Earnings
                </th>
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">
                  Orders
                </th>
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">
                  Avg Order Value
                </th>
              </tr>
            </thead>
            <tbody>
              {earnings.map((earning, idx) => (
                <tr key={idx} className="border-b border-light-border dark:border-dark-border hover:bg-light-bg dark:hover:bg-dark-bg">
                  <td className="px-6 py-4 font-medium text-light-text dark:text-dark-text">
                    {earning.month}
                  </td>
                  <td className="px-6 py-4 font-semibold text-primary">
                    ₹{earning.total.toLocaleString('en-IN')}
                  </td>
                  <td className="px-6 py-4 text-light-text dark:text-dark-text">
                    {earning.orders}
                  </td>
                  <td className="px-6 py-4 text-light-text-secondary dark:text-dark-text-secondary">
                    ₹{earning.avgOrder}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payouts History */}
      <div className="bg-light-surface dark:bg-dark-surface rounded-lg overflow-hidden">
        <div className="p-6 border-b border-light-border dark:border-dark-border">
          <h2 className="text-lg font-semibold text-light-text dark:text-dark-text">
            Payout History
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg">
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">
                  Date
                </th>
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">
                  Amount
                </th>
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">
                  Status
                </th>
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">
                  Transaction ID
                </th>
              </tr>
            </thead>
            <tbody>
              {payouts.map((payout, idx) => (
                <tr key={idx} className="border-b border-light-border dark:border-dark-border hover:bg-light-bg dark:hover:bg-dark-bg">
                  <td className="px-6 py-4 text-light-text dark:text-dark-text">
                    {new Date(payout.date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 font-semibold text-primary">
                    ₹{payout.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-success bg-opacity-20 text-success px-3 py-1 rounded-full text-xs font-medium">
                      {payout.status.charAt(0).toUpperCase() + payout.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-mono text-light-text-secondary dark:text-dark-text-secondary">
                    {payout.transactionId}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
