import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface VendorMetricsProps {
  title?: string;
  value?: string | number;
  change?: string | number;
  icon?: React.ReactNode | string;
  trend?: 'up' | 'down' | 'neutral';
}

export const VendorMetrics: React.FC<VendorMetricsProps> = React.memo(({
  title = 'Metric',
  value = '0',
  change = '0%',
  icon,
  trend = 'neutral',
}) => {
  const trendColor = trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-gray-600';

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon && <div className="text-2xl">{icon}</div>}
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold">{value}</p>
        <p className={`text-xs ${trendColor}`}>{change} from last month</p>
      </CardContent>
    </Card>
  );
});

VendorMetrics.displayName = 'VendorMetrics';

export default VendorMetrics;
