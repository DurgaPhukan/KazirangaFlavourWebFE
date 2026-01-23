import { useState } from 'react';
import type { AdminTableColumn } from '@/components/admin';
import { AdminTable } from '@/components/admin';
import { Input } from '@/components/common';
import { Search } from 'lucide-react';

export default function AdminUsers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  const users = [
    {
      id: '1',
      name: 'Raj Kumar',
      email: 'raj@example.com',
      role: 'customer' as const,
      joinDate: new Date('2024-01-15').toISOString(),
      totalOrders: 12,
      totalSpent: 45000,
      status: 'active' as const,
    },
    {
      id: '2',
      name: 'Priya Singh',
      email: 'priya@assamfoods.com',
      role: 'vendor' as const,
      joinDate: new Date('2023-12-01').toISOString(),
      totalOrders: undefined,
      totalSpent: undefined,
      status: 'active' as const,
    },
    {
      id: '3',
      name: 'Amit Patel',
      email: 'amit@example.com',
      role: 'customer' as const,
      joinDate: new Date('2024-02-10').toISOString(),
      totalOrders: 5,
      totalSpent: 18500,
      status: 'inactive' as const,
    },
    {
      id: '4',
      name: 'Admin User',
      email: 'admin@kaziranga.com',
      role: 'admin' as const,
      joinDate: new Date('2023-01-01').toISOString(),
      totalOrders: undefined,
      totalSpent: undefined,
      status: 'active' as const,
    },
  ];

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         u.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const columns: AdminTableColumn[] = [
    {
      header: 'Name',
      accessor: 'name',
    },
    {
      header: 'Email',
      accessor: 'email',
    },
    {
      header: 'Role',
      accessor: 'role',
      render: (value: string) => (
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
          value === 'admin' ? 'bg-error bg-opacity-20 text-error' :
          value === 'vendor' ? 'bg-primary bg-opacity-20 text-primary' :
          'bg-info bg-opacity-20 text-info'
        }`}>
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </span>
      ),
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (value: string) => (
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
          value === 'active' ? 'bg-success bg-opacity-20 text-success' :
          value === 'inactive' ? 'bg-warning bg-opacity-20 text-warning' :
          'bg-error bg-opacity-20 text-error'
        }`}>
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white">User Management</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Manage all customers, vendors and admins</p>
        </div>
        <div className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-6 py-3 rounded-lg font-semibold">
          {filteredUsers.length} users
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-dark-surface rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700 space-y-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Search & Filter</h3>
        <div className="flex gap-4 flex-col md:flex-row">
          <div className="flex-1">
            <Input
              placeholder="Search users by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={<Search size={18} />}
              className="border-2 border-gray-300 dark:border-gray-600 rounded-lg"
            />
          </div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-white font-medium min-w-48 focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Roles</option>
            <option value="customer">Customer</option>
            <option value="vendor">Vendor</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-dark-surface rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <AdminTable
          columns={columns}
          data={filteredUsers}
          onEdit={(row) => console.log('Edit user:', row)}
          onDelete={(row) => console.log('Delete user:', row)}
        />
      </div>
    </div>
  );
}
