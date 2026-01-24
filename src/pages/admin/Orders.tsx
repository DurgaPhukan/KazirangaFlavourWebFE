import type { AdminTableColumn } from '@/components/admin';
import { AdminTable } from '@/components/admin';
import { dummyOrders } from '@/constants/dummyData';

export default function AdminOrders() {
  const orders = dummyOrders.map(o => ({
    ...o,
    customerName: 'John Doe',
  }));

  const stats = [
    { label: 'Total Orders', value: orders.length, color: 'text-primary' },
    { label: 'Pending', value: orders.filter(o => o.status === 'pending').length, color: 'text-error' },
    { label: 'Processing', value: orders.filter(o => o.status === 'processing').length, color: 'text-warning' },
    { label: 'Delivered', value: orders.filter(o => o.status === 'delivered').length, color: 'text-success' },
  ];

  const columns: AdminTableColumn[] = [
    {
      header: 'Order ID',
      accessor: 'id',
      render: (value: string) => `#${(value || '').slice(0, 8)}`,
    },
    {
      header: 'Customer',
      accessor: 'customerName',
    },
    {
      header: 'Amount',
      accessor: 'finalPrice',
      render: (value: number) => `₹${(value || 0).toFixed(2)}`,
    },
    {
      header: 'Items',
      accessor: 'items',
      render: (value: any[]) => (value ? value.length : 1),
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (value: string) => (
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
          value === 'delivered' ? 'bg-success bg-opacity-20 text-success' :
          value === 'processing' ? 'bg-warning bg-opacity-20 text-warning' :
          'bg-error bg-opacity-20 text-error'
        }`}>
          {value ? value.charAt(0).toUpperCase() + value.slice(1) : 'Unknown'}
        </span>
      ),
    },
    {
      header: 'Date',
      accessor: 'orderDate',
      render: (value: string) => value ? new Date(value).toLocaleDateString() : 'N/A',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-700 dark:from-orange-800 dark:to-orange-900 rounded-2xl p-8 text-white shadow-lg">
        <h1 className="text-4xl font-bold mb-2">Order Management</h1>
        <p className="text-orange-100">Track and manage all customer orders</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const colors = [
            'from-blue-500 to-blue-600',
            'from-red-500 to-red-600',
            'from-yellow-500 to-yellow-600',
            'from-green-500 to-green-600',
          ];
          return (
            <div key={idx} className={`bg-gradient-to-br ${colors[idx]} rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow transform hover:scale-105`}>
              <p className="text-white/80 text-sm font-medium mb-3">
                {stat.label}
              </p>
              <p className="text-3xl font-bold">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Table */}
      <div className="bg-card rounded-2xl shadow-lg border border-border overflow-hidden">
        <AdminTable
          columns={columns}
          data={orders}
          onEdit={(row) => console.log('Edit order:', row)}
          onDelete={(row) => console.log('Delete order:', row)}
        />
      </div>
    </div>
  );
}
