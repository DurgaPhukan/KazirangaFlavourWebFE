import { useState, useEffect } from 'react';
import type { AdminTableColumn } from '@/components/admin';
import { AdminTable } from '@/components/admin';
import { adminApi } from '@/services/api/adminApi';
import { Loader } from '@/components/common';

export default function AdminVendors() {
  const [vendors, setVendors] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [pagination, setPagination] = useState<any>({});
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [stats, setStats] = useState({
    total: 0,
    verified: 0,
    pending: 0,
  });

  useEffect(() => {
    fetchVendors();
  }, [currentPage, statusFilter]);

  useEffect(() => {
    fetchVendorStats();
  }, []);

  const fetchVendorStats = async () => {
    try {
      console.log('Fetching vendor stats...');
      // Fetch all verified vendors count
      const verifiedData = await adminApi.getVendors(1, 1000, 'verified');
      console.log('Verified data:', verifiedData);
      // Fetch all pending vendors count
      const pendingData = await adminApi.getVendors(1, 1000, 'pending');
      console.log('Pending data:', pendingData);
      // Fetch total vendors count - don't pass status parameter
      const allData = await adminApi.getVendors(1, 1000);
      console.log('All vendors data:', allData);
      
      const newStats = {
        total: allData.pagination?.total || 0,
        verified: verifiedData.pagination?.total || 0,
        pending: pendingData.pagination?.total || 0,
      };
      console.log('Setting stats:', newStats);
      setStats(newStats);
    } catch (error) {
      console.error('Error fetching vendor stats:', error);
    }
  };

  const fetchVendors = async () => {
    try {
      setIsLoading(true);
      const data = await adminApi.getVendors(
        currentPage, 
        20, 
        statusFilter || undefined
      );
      console.log('Vendors data:', data);
      console.log('Pagination:', data.pagination);
      setVendors(data.vendors || []);
      setPagination(data.pagination || {});
    } catch (error) {
      console.error('Error fetching vendors:', error);
      setVendors([]);
    } finally {
      setIsLoading(false);
    }
  };

  const statsDisplay = [
    { label: 'Total Vendors', value: stats.total },
    { label: 'Verified', value: stats.verified },
    { label: 'Pending', value: stats.pending },
  ];

  if (isLoading && vendors.length === 0) {
    return <Loader />;
  }

  const columns: AdminTableColumn[] = [
    {
      header: 'Vendor Name',
      accessor: 'shopName',
    },
    {
      header: 'Owner',
      accessor: 'userId',
      render: (value: any) => value ? `${value.firstName || ''} ${value.lastName || ''}`.trim() || value.email : 'N/A',
    },
    {
      header: 'Email',
      accessor: 'email',
    },
    {
      header: 'Phone',
      accessor: 'phone',
    },
    {
      header: 'Verification Status',
      accessor: 'verificationStatus',
      render: (value: string) => (
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
          value === 'verified' ? 'bg-success bg-opacity-20 text-success' :
          value === 'pending' ? 'bg-warning bg-opacity-20 text-warning' :
          'bg-error bg-opacity-20 text-error'
        }`}>
          {value ? value.charAt(0).toUpperCase() + value.slice(1) : 'Unknown'}
        </span>
      ),
    },
    {
      header: 'Active',
      accessor: 'isActive',
      render: (value: boolean) => (
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
          value ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'
        }`}>
          {value ? 'Yes' : 'No'}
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
        {statsDisplay.map((stat, idx) => {
          const colors = ['from-purple-500 to-purple-600', 'from-green-500 to-green-600', 'from-orange-500 to-orange-600'];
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

      {/* Filters */}
      <div className="flex gap-4 items-center">
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
          }}
          className="px-4 py-2 border border-border rounded-lg bg-card text-card-foreground"
        >
          <option value="">All Status</option>
          <option value="verified">Verified</option>
          <option value="pending">Pending</option>
          <option value="rejected">Rejected</option>
        </select>
        <button
          onClick={fetchVendors}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
        >
          Refresh
        </button>
      </div>

      {/* Table */}
      <div className="bg-card rounded-2xl shadow-lg border border-border overflow-hidden">
        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <Loader />
          </div>
        ) : (
          <>
            <AdminTable
              columns={columns}
              data={vendors}
              onEdit={(row) => console.log('Edit vendor:', row)}
              onDelete={(row) => console.log('Delete vendor:', row)}
            />
            {pagination.totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 p-6 border-t border-border">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <span className="text-sm text-muted-foreground">
                  Page {currentPage} of {pagination.totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(pagination.totalPages, prev + 1))}
                  disabled={currentPage === pagination.totalPages}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
