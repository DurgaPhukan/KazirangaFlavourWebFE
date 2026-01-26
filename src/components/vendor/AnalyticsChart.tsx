import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

interface AnalyticsChartProps {
  data?: any[];
  title?: string;
  type?: 'line' | 'bar' | 'doughnut';
}

export const AnalyticsChart: React.FC<AnalyticsChartProps> = ({
  data = [],
  title = 'Analytics',
  type = 'line',
}) => {
  const chartData = {
    labels: data.map((item) => item.label || item.name || ''),
    datasets: [
      {
        label: title,
        data: data.map((item) => item.value || item.count || 0),
        backgroundColor: type === 'doughnut' 
          ? [
              'rgba(40, 85, 112, 0.8)',   // Primary
              'rgba(74, 122, 153, 0.8)',  // Primary Light
              'rgba(212, 175, 55, 0.8)',  // Gold
              'rgba(22, 163, 74, 0.8)',   // Success
              'rgba(234, 88, 12, 0.8)',   // Warning
              'rgba(220, 38, 38, 0.8)',   // Error
            ]
          : type === 'line' 
            ? 'rgba(40, 85, 112, 0.2)'    // Semi-transparent for area fill
            : 'rgba(40, 85, 112, 0.8)',   // Solid for bars
        borderColor: type === 'doughnut' 
          ? [
              'rgba(40, 85, 112, 1)',     // Primary
              'rgba(74, 122, 153, 1)',    // Primary Light
              'rgba(212, 175, 55, 1)',    // Gold
              'rgba(22, 163, 74, 1)',     // Success
              'rgba(234, 88, 12, 1)',     // Warning
              'rgba(220, 38, 38, 1)',     // Error
            ]
          : 'rgba(40, 85, 112, 1)',       // Primary
        borderWidth: 2,
        tension: 0.4,
        fill: type === 'line',
        pointRadius: type === 'line' ? 4 : 0,
        pointHoverRadius: type === 'line' ? 6 : 0,
        pointBackgroundColor: 'rgba(40, 85, 112, 1)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: type === 'doughnut',
        position: 'bottom' as const,
        labels: {
          color: 'rgb(90, 82, 73)', // theme text color
          font: {
            size: 12,
          },
          padding: 15,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(26, 23, 21, 0.95)', // dark theme
        padding: 16,
        borderColor: 'rgba(40, 85, 112, 1)', // primary color
        borderWidth: 2,
        titleColor: '#fff',
        bodyColor: '#fff',
        titleFont: {
          size: 14,
          weight: 'bold' as const,
        },
        bodyFont: {
          size: 13,
        },
        displayColors: true,
        callbacks: {
          label: function(context: any) {
            const dataItem = data[context.dataIndex];
            let label = context.dataset.label || '';
            
            if (label) {
              label += ': ';
            }
            
            // Format revenue values
            const value = context.parsed.y || context.parsed || 0;
            if (title.toLowerCase().includes('revenue') || title.toLowerCase().includes('products')) {
              label += '₹' + value.toLocaleString();
            } else {
              label += value.toLocaleString();
            }
            
            // Add extra info if available
            const extraInfo = [];
            if (dataItem.date) {
              extraInfo.push(`Date: ${new Date(dataItem.date).toLocaleDateString('en-IN')}`);
            }
            if (dataItem.dateRange) {
              extraInfo.push(`Period: ${dataItem.dateRange}`);
            }
            if (dataItem.month) {
              extraInfo.push(`Month: ${dataItem.month}`);
            }
            
            return extraInfo.length > 0 ? [label, ...extraInfo] : label;
          },
        },
      },
    },
    scales: type !== 'doughnut' ? {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
          drawBorder: false,
        },
        ticks: {
          color: 'rgb(122, 113, 104)', // secondary text
          padding: 10,
          callback: function(value: any) {
            // Format large numbers with K/L notation
            if (value >= 100000) {
              return '₹' + (value / 100000).toFixed(1) + 'L';
            } else if (value >= 1000) {
              return '₹' + (value / 1000).toFixed(1) + 'K';
            }
            return '₹' + value;
          },
        },
      },
      x: {
        grid: {
          display: false,
          drawBorder: false,
        },
        ticks: {
          color: 'rgb(122, 113, 104)', // secondary text
          padding: 10,
          maxRotation: 45,
          minRotation: 0,
        },
      },
    } : undefined,
  };

  const ChartComponent = type === 'line' ? Line : type === 'bar' ? Bar : Doughnut;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          {data.length > 0 ? (
            <ChartComponent data={chartData} options={options} />
          ) : (
            <div className="h-full flex items-center justify-center text-gray-500">
              <p>No data available</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default AnalyticsChart;
