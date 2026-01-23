import type { AdminTableColumn } from '@/components/admin';
import { AdminTable } from '@/components/admin';
import { dummyVendors } from '@/constants/dummyData';

export default function AdminVendors() {
  const vendorsWithStats = dummyVendors.map(v => ({
    ...v,
    totalOrders: Math.floor(Math.random() * 500) + 100,
    revenue: Math.floor(Math.random() * 5000000) + 500000,
    status: Math.random() > 0.2 ? 'active' : 'suspended',
  }));

  const stats = [
    { label: 'Total Vendors', value: vendorsWithStats.length },
    { label: 'Active', value: vendorsWithStats.filter(v => v.status === 'active').length },
    { label: 'Suspended', value: vendorsWithStats.filter(v => v.status === 'suspended').length },
  ];

  const columns: AdminTableColumn[] = [
    {
      header: 'Vendor Name',
      accessor: 'shopName',
    },
    {
      header: 'Email',
      accessor: 'email',
    },
    {
      header: 'Rating',
      accessor: 'rating',
      render: (value: number) => `⭐ ${value}`,
    },
    {
      header: 'Total Orders',
      accessor: 'totalOrders',
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (value: string) => (
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
          value === 'active' ? 'bg-success bg-opacity-20 text-success' :
          'bg-error bg-opacity-20 text-error'
        }`}>
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 dark:from-purple-800 dark:to-purple-900 rounded-2xl p-8 text-white shadow-lg">
        <h1 className="text-4xl font-bold mb-2">Vendor Management</h1>
        <p className="text-purple-100">Monitor and manage all vendors on the platform</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => {
          const colors = ['from-purple-500 to-purple-600', 'from-green-500 to-green-600', 'from-red-500 to-red-600'];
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
      <div className="bg-white dark:bg-dark-surface rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <AdminTable
          columns={columns}
          data={vendorsWithStats}
          onEdit={(row) => console.log('Edit vendor:', row)}
          onDelete={(row) => console.log('Delete vendor:', row)}
        />
      </div>
    </div>
  );
}
