import { AnalyticsChart } from '@/components/vendor';
import { Button, Loader } from '@/components/common';
import { Calendar, Download, TrendingUp, TrendingDown, Users, ShoppingBag, DollarSign } from 'lucide-react';
import { useState, useEffect } from 'react';
import { vendorApi } from '@/services/api/vendorApi';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function VendorAnalytics() {
  const [dateRange, setDateRange] = useState('30days');
  const [analyticsData, setAnalyticsData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showCustomRange, setShowCustomRange] = useState(false);
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');

  const handleExportReport = () => {
    // Create CSV content
    const csvContent = generateCSVReport();
    
    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `analytics-report-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleApplyCustomRange = async () => {
    if (!customStartDate || !customEndDate) {
      alert('Please select both start and end dates');
      return;
    }
    
    const start = new Date(customStartDate);
    const end = new Date(customEndDate);
    
    if (start > end) {
      alert('Start date cannot be after end date');
      return;
    }
    
    setShowCustomRange(false);
    
    // Fetch analytics with custom date range
    try {
      setIsLoading(true);
      const data = await vendorApi.getAnalytics('custom', customStartDate, customEndDate);
      setAnalyticsData(data);
      setDateRange('custom'); // Set to custom to show in UI
    } catch (error) {
      console.error('Error fetching custom analytics:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const generateCSVReport = () => {
    const performanceMetrics = analyticsData?.performanceMetrics || [];
    const topProducts = analyticsData?.topProducts || [];
    const keyMetrics = analyticsData?.keyMetrics || {};
    
    let csv = 'Kaziranga Flavours - Vendor Analytics Report\n';
    csv += `Generated on: ${new Date().toLocaleDateString('en-IN')}\n\n`;
    
    // Performance Metrics
    csv += 'PERFORMANCE METRICS\n';
    csv += 'Metric,Value,Change (%)\n';
    performanceMetrics.forEach((metric: any) => {
      csv += `${metric.title},${metric.value},${metric.change}\n`;
    });
    
    csv += '\nKEY PERFORMANCE INDICATORS\n';
    csv += `Average Order Value,₹${keyMetrics.avgOrderValue?.value || 0},${keyMetrics.avgOrderValue?.change || 0}%\n`;
    csv += `Conversion Rate,${keyMetrics.conversionRate?.value || 0}%,${keyMetrics.conversionRate?.change || 0}%\n`;
    csv += `Customer Retention,${keyMetrics.customerRetention?.value || 0}%,${keyMetrics.customerRetention?.change || 0}%\n`;
    
    csv += '\nTOP PRODUCTS\n';
    csv += 'Rank,Product,Revenue\n';
    topProducts.forEach((product: any, idx: number) => {
      csv += `${idx + 1},${product.label},₹${product.value}\n`;
    });
    
    return csv;
  };

  useEffect(() => {
    const fetchAnalytics = async () => {
      // Skip if custom range (already loaded by handleApplyCustomRange)
      if (dateRange === 'custom') return;
      
      try {
        setIsLoading(true);
        const data = await vendorApi.getAnalytics(dateRange);
        setAnalyticsData(data);
      } catch (error) {
        console.error('Error fetching analytics:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchAnalytics();
  }, [dateRange]);

  if (isLoading) {
    return <Loader />;
  }

  const salesData = analyticsData?.salesData || [];
  const categoryData = analyticsData?.categoryData || [];
  const dailyOrders = analyticsData?.dailyOrders || [];
  const topProducts = analyticsData?.topProducts || [];
  const revenueData = analyticsData?.revenueData || [];
  const revenueTitle = analyticsData?.revenueTitle || 'Revenue Trend';
  const performanceMetrics = analyticsData?.performanceMetrics || [];
  const keyMetrics = analyticsData?.keyMetrics || {
    avgOrderValue: { value: 0, change: 0, percentage: 0 },
    conversionRate: { value: '0', change: 0, percentage: 0 },
    customerRetention: { value: '0', change: 0, percentage: 0 },
  };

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
            onChange={(e) => {
              if (e.target.value !== 'custom') {
                setDateRange(e.target.value);
              }
            }}
            className="px-4 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface text-light-text dark:text-dark-text focus:ring-2 focus:ring-primary"
          >
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
            <option value="1year">Last Year</option>
            {dateRange === 'custom' && (
              <option value="custom">Custom Range ({customStartDate} to {customEndDate})</option>
            )}
          </select>
          <Button variant="secondary" onClick={() => setShowCustomRange(true)}>
            <Calendar size={18} />
            Custom Range
          </Button>
          <Button variant="secondary" onClick={handleExportReport}>
            <Download size={18} />
            Export Report
          </Button>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {performanceMetrics.map((metric: any, idx: number) => {
          const IconComponent = metric.icon === 'DollarSign' ? DollarSign :
                                metric.icon === 'ShoppingBag' ? ShoppingBag :
                                metric.icon === 'Users' ? Users : TrendingUp;
          return (
            <div 
              key={idx}
              className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 border border-light-border dark:border-dark-border hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`${metric.bgColor} bg-opacity-10 p-3 rounded-lg`}>
                  <div className={`${metric.bgColor.replace('bg-', 'text-')}`}>
                    <IconComponent className="w-8 h-8" />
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
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-light-surface dark:bg-dark-surface rounded-lg border border-light-border dark:border-dark-border overflow-hidden">
            <AnalyticsChart
              title={revenueTitle}
              data={revenueData}
              type="line"
            />
            {revenueData.length > 0 && (
              <div className="px-6 pb-4 pt-2 border-t border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4">
                    <div>
                      <span className="text-light-text-secondary dark:text-dark-text-secondary">Total Revenue: </span>
                      <span className="font-bold text-primary">
                        ₹{revenueData.reduce((sum: number, item: any) => sum + item.value, 0).toLocaleString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-light-text-secondary dark:text-dark-text-secondary">Average: </span>
                      <span className="font-bold text-light-text dark:text-dark-text">
                        ₹{Math.round(revenueData.reduce((sum: number, item: any) => sum + item.value, 0) / revenueData.length).toLocaleString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-light-text-secondary dark:text-dark-text-secondary">Peak: </span>
                      <span className="font-bold text-success">
                        ₹{Math.max(...revenueData.map((item: any) => item.value)).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="text-light-text-secondary dark:text-dark-text-secondary text-xs">
                    {revenueData.length} data points
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <AnalyticsChart
          title="Weekly Sales Trend"
          data={salesData}
          type="bar"
        />
        <AnalyticsChart
          title="Revenue by Category (Top 5)"
          data={categoryData}
          type="doughnut"
        />
        <AnalyticsChart
          title="Daily Orders"
          data={dailyOrders}
          type="bar"
        />
        <AnalyticsChart
          title="Top 5 Products by Revenue"
          data={topProducts}
          type="bar"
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
              <span className={`text-xs font-medium ${
                keyMetrics.avgOrderValue.change >= 0 ? 'text-success' : 'text-error'
              }`}>
                {keyMetrics.avgOrderValue.change >= 0 ? '+' : ''}{keyMetrics.avgOrderValue.change}%
              </span>
            </div>
            <p className="text-3xl font-bold text-primary mb-2">₹{keyMetrics.avgOrderValue.value.toLocaleString()}</p>
            <div className="w-full bg-light-border dark:bg-dark-border rounded-full h-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: `${Math.min(keyMetrics.avgOrderValue.percentage, 100)}%` }}></div>
            </div>
          </div>

          <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 border border-light-border dark:border-dark-border">
            <div className="flex items-center justify-between mb-3">
              <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm font-medium">
                Conversion Rate
              </p>
              <span className={`text-xs font-medium ${
                keyMetrics.conversionRate.change >= 0 ? 'text-success' : 'text-error'
              }`}>
                {keyMetrics.conversionRate.change >= 0 ? '+' : ''}{keyMetrics.conversionRate.change}%
              </span>
            </div>
            <p className="text-3xl font-bold text-info mb-2">{keyMetrics.conversionRate.value}%</p>
            <div className="w-full bg-light-border dark:bg-dark-border rounded-full h-2">
              <div className="bg-info h-2 rounded-full" style={{ width: `${Math.min(keyMetrics.conversionRate.percentage, 100)}%` }}></div>
            </div>
          </div>

          <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 border border-light-border dark:border-dark-border">
            <div className="flex items-center justify-between mb-3">
              <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm font-medium">
                Customer Retention
              </p>
              <span className={`text-xs font-medium ${
                keyMetrics.customerRetention.change >= 0 ? 'text-success' : 'text-error'
              }`}>
                {keyMetrics.customerRetention.change >= 0 ? '+' : ''}{keyMetrics.customerRetention.change}%
              </span>
            </div>
            <p className="text-3xl font-bold text-success mb-2">{keyMetrics.customerRetention.value}%</p>
            <div className="w-full bg-light-border dark:bg-dark-border rounded-full h-2">
              <div className="bg-success h-2 rounded-full" style={{ width: `${Math.min(keyMetrics.customerRetention.percentage, 100)}%` }}></div>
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
          {topProducts.map((product: any, idx: number) => (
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

      {/* Custom Date Range Dialog */}
      <Dialog open={showCustomRange} onOpenChange={setShowCustomRange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Select Custom Date Range</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="start-date">Start Date</Label>
              <Input
                id="start-date"
                type="date"
                value={customStartDate}
                onChange={(e) => setCustomStartDate(e.target.value)}
                max={customEndDate || new Date().toISOString().split('T')[0]}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="end-date">End Date</Label>
              <Input
                id="end-date"
                type="date"
                value={customEndDate}
                onChange={(e) => setCustomEndDate(e.target.value)}
                min={customStartDate}
                max={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="secondary" onClick={() => setShowCustomRange(false)}>
              Cancel
            </Button>
            <Button onClick={handleApplyCustomRange}>
              Apply Range
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
