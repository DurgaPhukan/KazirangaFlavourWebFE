import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface AnalyticsChartProps {
  data?: any[];
  title?: string;
}

export const AnalyticsChart: React.FC<AnalyticsChartProps> = ({
  title = 'Analytics',
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 flex items-center justify-center text-gray-500">
          <p>Chart data visualization</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default AnalyticsChart;
