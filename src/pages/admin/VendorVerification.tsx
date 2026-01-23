import { useState } from 'react';
import { VendorVerificationCard } from '@/components/admin';

export default function VendorVerification() {
  const [pendingVendors] = useState([
    {
      vendorName: 'Ravi Sharma',
      storeName: 'Assam Spice House',
      email: 'ravi@assamspice.com',
      appliedDate: new Date(Date.now() - 345600000).toISOString(),
      documents: ['GST Certificate', 'PAN', 'Bank Details', 'Store Photos'],
      status: 'pending' as const,
    },
    {
      vendorName: 'Anjali Das',
      storeName: 'Traditional Handlooms',
      email: 'anjali@handlooms.com',
      appliedDate: new Date(Date.now() - 604800000).toISOString(),
      documents: ['GST Certificate', 'PAN', 'Business License'],
      status: 'reviewing' as const,
    },
    {
      vendorName: 'Vikram Singh',
      storeName: 'Tea Estates',
      email: 'vikram@teaestates.com',
      appliedDate: new Date(Date.now() - 1209600000).toISOString(),
      documents: ['GST Certificate', 'PAN', 'Bank Details'],
      status: 'pending' as const,
      rejectionReason: undefined,
    },
  ]);

  const stats = [
    { label: 'Pending Applications', value: pendingVendors.filter(v => v.status === 'pending').length },
    { label: 'Under Review', value: pendingVendors.filter(v => v.status === 'reviewing').length },
  ];

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 dark:from-indigo-800 dark:to-indigo-900 rounded-2xl p-8 text-white shadow-lg">
        <h1 className="text-4xl font-bold mb-2">Vendor Verification</h1>
        <p className="text-indigo-100">Review and approve new vendor applications</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-6">
        {stats.map((stat, idx) => {
          const colors = ['from-orange-500 to-orange-600', 'from-blue-500 to-blue-600'];
          return (
            <div key={idx} className={`bg-gradient-to-br ${colors[idx]} rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow`}>
              <p className="text-white/80 text-sm font-medium mb-3">
                {stat.label}
              </p>
              <p className="text-3xl font-bold">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Vendor Cards */}
      {pendingVendors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pendingVendors.map((vendor, idx) => (
            <VendorVerificationCard
              key={idx}
              {...vendor}
              onApprove={() => alert(`Approved ${vendor.storeName}`)}
              onReject={() => alert(`Rejected ${vendor.storeName}`)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-dark-surface rounded-2xl p-12 text-center shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            No pending vendor applications
          </p>
        </div>
      )}
    </div>
  );
}
