import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string | number;
  icon?: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral' | { value: number; direction: 'up' | 'down' };
  color?: string;
}

export const StatCard: React.FC<StatCardProps> = React.memo(({
  title,
  value,
  change = '0%',
  icon,
  trend = 'neutral',
}) => {
  // Determine trend color
  let trendColor = 'text-gray-600';
  let displayChange = change;
  if (typeof trend === 'object') {
    trendColor = trend.direction === 'up' ? 'text-green-600' : 'text-red-600';
    displayChange = `${trend.value}%`;
  } else {
    trendColor = trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-gray-600';
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon && <div className="text-2xl">{icon}</div>}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {displayChange && <p className={`text-xs ${trendColor}`}>{displayChange} from last month</p>}
      </CardContent>
    </Card>
  );
});

StatCard.displayName = 'StatCard';

export default StatCard;
