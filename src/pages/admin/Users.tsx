import { useState, useEffect, useMemo, useCallback } from 'react';
import type { AdminTableColumn } from '@/components/admin';
import { AdminTable } from '@/components/admin';
import { Input, Loader } from '@/components/common';
import { Search } from 'lucide-react';
import { adminApi } from '@/services/api/adminApi';
import { useDispatch } from 'react-redux';
import { addToast } from '@/store/slices/toastSlice';

export default function AdminUsers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [users, setUsers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    fetchUsers();
  }, [roleFilter]);

  const fetchUsers = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await adminApi.getUsers(1, 100, { role: roleFilter !== 'all' ? roleFilter : undefined });
      setUsers(data.users || []);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setIsLoading(false);
    }
  }, [roleFilter]);

  const filteredUsers = useMemo(() => users.filter(u => {
    const fullName = `${u.firstName || ''} ${u.lastName || ''}`.trim();
    const matchesSearch = fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (u.email || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  }), [users, searchTerm, roleFilter]);

  const handleEditUser = useCallback(async (row: any) => {
    const newStatus = !row.isActive;
    if (confirm(`Are you sure you want to ${newStatus ? 'activate' : 'deactivate'} this user?`)) {
      try {
        await adminApi.updateUser(row.id, { isActive: newStatus });
        dispatch(addToast({
          type: 'success',
          message: `User ${newStatus ? 'activated' : 'deactivated'} successfully!`,
        }));
        fetchUsers(); // Refresh the list
      } catch (error: any) {
        dispatch(addToast({
          type: 'error',
          message: error.message || 'Failed to update user',
        }));
      }
    }
  }, [dispatch, fetchUsers]);

  const handleDeleteUser = useCallback(async (row: any) => {
    if (row.role === 'admin') {
      dispatch(addToast({
        type: 'error',
        message: 'Cannot delete admin users',
      }));
      return;
    }

    if (confirm(`Are you sure you want to delete user ${row.firstName} ${row.lastName}? This action cannot be undone.`)) {
      try {
        await adminApi.deleteUser(row.id);
        dispatch(addToast({
          type: 'success',
          message: 'User deleted successfully!',
        }));
        fetchUsers(); // Refresh the list
      } catch (error: any) {
        dispatch(addToast({
          type: 'error',
          message: error.message || 'Failed to delete user',
        }));
      }
    }
  }, [dispatch, fetchUsers]);

  const columns: AdminTableColumn[] = useMemo(() => [
    {
      header: 'Name',
      accessor: 'name',
      render: (value: any, row: any) => `${row.firstName || ''} ${row.lastName || ''}`.trim() || 'N/A',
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
          {value ? value.charAt(0).toUpperCase() + value.slice(1) : 'N/A'}
        </span>
      ),
    },
    {
      header: 'Status',
      accessor: 'isActive',
      render: (value: boolean, row: any) => {
        const isActive = value !== undefined ? value : row.isActive;
        return (
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${
            isActive ? 'bg-success bg-opacity-20 text-success' : 'bg-warning bg-opacity-20 text-warning'
          }`}>
            {isActive ? 'Active' : 'Inactive'}
          </span>
        );
      },
    },
  ], []);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground">User Management</h1>
          <p className="text-muted-foreground mt-1">Manage all customers, vendors and admins</p>
        </div>
        <div className="bg-primary/10 text-primary px-6 py-3 rounded-lg font-semibold">
          {filteredUsers.length} users
        </div>
      </div>

      {/* Filters */}
      <div className="bg-card rounded-2xl p-8 shadow-lg border border-border space-y-4">
        <h3 className="text-lg font-semibold text-card-foreground mb-4">Search & Filter</h3>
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
            className="px-4 py-3 rounded-lg border-2 border-border bg-background text-foreground font-medium min-w-48 focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Roles</option>
            <option value="customer">Customer</option>
            <option value="vendor">Vendor</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-card rounded-2xl shadow-lg border border-border overflow-hidden">
        <AdminTable
          columns={columns}
          data={filteredUsers}
          onEdit={handleEditUser}
          onDelete={handleDeleteUser}
        />
      </div>
    </div>
  );
}
