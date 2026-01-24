import { useState } from 'react';
import { Download, TrendingUp, DollarSign, Calendar, CreditCard, AlertCircle } from 'lucide-react';
import { Button } from '@/components/common';

export default function EarningsReport() {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('month');

  const earnings = [
    { month: 'January', total: 45230, orders: 128, avgOrder: 353, commission: 4523, payout: 40707 },
    { month: 'February', total: 52100, orders: 142, avgOrder: 367, commission: 5210, payout: 46890 },
    { month: 'March', total: 61500, orders: 165, avgOrder: 373, commission: 6150, payout: 55350 },
    { month: 'April', total: 58900, orders: 151, avgOrder: 390, commission: 5890, payout: 53010 },
    { month: 'May', total: 67200, orders: 178, avgOrder: 378, commission: 6720, payout: 60480 },
    { month: 'June', total: 73450, orders: 192, avgOrder: 383, commission: 7345, payout: 66105 },
  ];

  const totalEarnings = earnings.reduce((sum, m) => sum + m.total, 0);
  const totalOrders = earnings.reduce((sum, m) => sum + m.orders, 0);
  const avgEarnings = (totalEarnings / earnings.length).toFixed(0);
  const totalCommission = earnings.reduce((sum, m) => sum + m.commission, 0);
  const totalPayout = earnings.reduce((sum, m) => sum + m.payout, 0);
  const outstandingBalance = 12450;

  const payouts = [
    { date: '2024-06-05', amount: 66105, status: 'completed', transactionId: 'TXN-20240605-001', method: 'Bank Transfer' },
    { date: '2024-05-05', amount: 60480, status: 'completed', transactionId: 'TXN-20240505-001', method: 'Bank Transfer' },
    { date: '2024-04-05', amount: 53010, status: 'completed', transactionId: 'TXN-20240405-001', method: 'Bank Transfer' },
    { date: '2024-03-05', amount: 55350, status: 'processing', transactionId: 'TXN-20240305-001', method: 'Bank Transfer' },
  ];

  const taxBreakdown = {
    grossRevenue: totalEarnings,
    platformCommission: totalCommission,
    gst: totalCommission * 0.18,
    netEarnings: totalPayout,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">Earnings & Payouts</h1>
          <p className="text-light-text-secondary dark:text-dark-text-secondary mt-1">
            Track your revenue and payment history
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Download className="w-4 h-4" />
          Download Report
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-primary to-primary/80 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <p className="text-white/80 text-sm">Gross Revenue</p>
            <DollarSign className="w-5 h-5 opacity-80" />
          </div>
          <p className="text-3xl font-bold">₹{totalEarnings.toLocaleString('en-IN')}</p>
          <p className="text-xs text-white/60 mt-2 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            +12.5% from last period
          </p>
        </div>

        <div className="bg-gradient-to-br from-success to-success/80 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <p className="text-white/80 text-sm">Net Earnings</p>
            <CreditCard className="w-5 h-5 opacity-80" />
          </div>
          <p className="text-3xl font-bold">₹{totalPayout.toLocaleString('en-IN')}</p>
          <p className="text-xs text-white/60 mt-2">
            After commission & taxes
          </p>
        </div>

        <div className="bg-gradient-to-br from-warning to-warning/80 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <p className="text-white/80 text-sm">Pending Payout</p>
            <AlertCircle className="w-5 h-5 opacity-80" />
          </div>
          <p className="text-3xl font-bold">₹{outstandingBalance.toLocaleString('en-IN')}</p>
          <p className="text-xs text-white/60 mt-2">
            To be processed on 5th
          </p>
        </div>

        <div className="bg-gradient-to-br from-info to-info/80 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <p className="text-white/80 text-sm">Avg. Monthly</p>
            <Calendar className="w-5 h-5 opacity-80" />
          </div>
          <p className="text-3xl font-bold">₹{avgEarnings}</p>
          <p className="text-xs text-white/60 mt-2">
            {Math.round(totalOrders / earnings.length)} orders/month
          </p>
        </div>
      </div>

      {/* Tax & Commission Breakdown */}
      <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 border border-light-border dark:border-dark-border">
        <h2 className="text-lg font-bold text-light-text dark:text-dark-text mb-4">
          Revenue Breakdown
        </h2>
        <div className="space-y-3">
          <div className="flex justify-between items-center p-3 bg-light-bg dark:bg-dark-bg rounded">
            <span className="text-light-text dark:text-dark-text">Gross Revenue</span>
            <span className="font-semibold text-light-text dark:text-dark-text">
              ₹{taxBreakdown.grossRevenue.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="flex justify-between items-center p-3 bg-light-bg dark:bg-dark-bg rounded">
            <span className="text-light-text-secondary dark:text-dark-text-secondary">
              Platform Commission (10%)
            </span>
            <span className="font-semibold text-error">
              - ₹{taxBreakdown.platformCommission.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="flex justify-between items-center p-3 bg-light-bg dark:bg-dark-bg rounded">
            <span className="text-light-text-secondary dark:text-dark-text-secondary">
              GST on Commission (18%)
            </span>
            <span className="font-semibold text-error">
              - ₹{taxBreakdown.gst.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
            </span>
          </div>
          <div className="border-t border-light-border dark:border-dark-border pt-3 mt-3">
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-light-text dark:text-dark-text">Net Earnings</span>
              <span className="text-2xl font-bold text-success">
                ₹{taxBreakdown.netEarnings.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Monthly Earnings Chart */}
      <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 border border-light-border dark:border-dark-border">
        <h2 className="text-lg font-bold text-light-text dark:text-dark-text mb-4">
          Monthly Earnings Trend
        </h2>
        <div className="h-64 flex items-end justify-between gap-2 p-4 bg-light-bg dark:bg-dark-bg rounded">
          {earnings.map((earning, idx) => {
            const maxEarning = Math.max(...earnings.map(e => e.total));
            const heightPercentage = (earning.total / maxEarning) * 100;
            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                <div className="text-xs font-semibold text-primary">
                  ₹{(earning.total / 1000).toFixed(0)}k
                </div>
                <div
                  className="w-full bg-gradient-to-t from-primary to-primary/60 rounded-t transition-all hover:opacity-80"
                  style={{ height: `${heightPercentage}%` }}
                />
                <div className="text-xs text-light-text-secondary dark:text-dark-text-secondary mt-2">
                  {earning.month.slice(0, 3)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Earnings Table */}
      <div className="bg-light-surface dark:bg-dark-surface rounded-lg overflow-hidden border border-light-border dark:border-dark-border">
        <div className="p-6 border-b border-light-border dark:border-dark-border">
          <h2 className="text-lg font-semibold text-light-text dark:text-dark-text">
            Monthly Earnings Breakdown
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
                  Gross Revenue
                </th>
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">
                  Commission
                </th>
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">
                  Net Payout
                </th>
                <th className="px-6 py-4 text-left font-semibold text-light-text dark:text-dark-text">
                  Orders
                </th>
              </tr>
            </thead>
            <tbody>
              {earnings.map((earning, idx) => (
                <tr key={idx} className="border-b border-light-border dark:border-dark-border hover:bg-light-bg dark:hover:bg-dark-bg">
                  <td className="px-6 py-4 font-medium text-light-text dark:text-dark-text">
                    {earning.month}
                  </td>
                  <td className="px-6 py-4 font-semibold text-light-text dark:text-dark-text">
                    ₹{earning.total.toLocaleString('en-IN')}
                  </td>
                  <td className="px-6 py-4 text-error">
                    -₹{earning.commission.toLocaleString('en-IN')}
                  </td>
                  <td className="px-6 py-4 font-semibold text-success">
                    ₹{earning.payout.toLocaleString('en-IN')}
                  </td>
                  <td className="px-6 py-4 text-light-text-secondary dark:text-dark-text-secondary">
                    {earning.orders}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payouts History */}
      <div className="bg-light-surface dark:bg-dark-surface rounded-lg overflow-hidden border border-light-border dark:border-dark-border">
        <div className="p-6 border-b border-light-border dark:border-dark-border flex items-center justify-between">
          <h2 className="text-lg font-semibold text-light-text dark:text-dark-text">
            Payout History
          </h2>
          <Button variant="outline" size="sm">
            Request Payout
          </Button>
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
                  Method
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
                    {new Date(payout.date).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </td>
                  <td className="px-6 py-4 font-semibold text-primary">
                    ₹{payout.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="px-6 py-4 text-light-text-secondary dark:text-dark-text-secondary">
                    {payout.method}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      payout.status === 'completed' 
                        ? 'bg-success/20 text-success' 
                        : 'bg-warning/20 text-warning'
                    }`}>
                      {payout.status.charAt(0).toUpperCase() + payout.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-light-text-secondary dark:text-dark-text-secondary">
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
