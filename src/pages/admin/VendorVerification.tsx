import { useState, useEffect, useCallback } from 'react';
import { Loader, Button } from '@/components/common';
import { adminApi } from '@/services/api/adminApi';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Search,
  Filter,
  Download,
  Eye
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function VendorVerification() {
  const [vendors, setVendors] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'pending' | 'verified' | 'rejected' | 'all'>('pending');
  const [searchTerm, setSearchTerm] = useState('');
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<any>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    verified: 0,
    rejected: 0,
  });

  useEffect(() => {
    fetchVendors();
  }, [activeTab]);

  const fetchVendors = useCallback(async () => {
    try {
      setIsLoading(true);
      const status = activeTab === 'all' ? undefined : activeTab;
      const data = await adminApi.getVendors(1, 100, status);
      setVendors(data.vendors || []);
      
      // Calculate stats
      const allVendors = await adminApi.getVendors(1, 1000);
      const vendorsList = allVendors.vendors || [];
      setStats({
        total: vendorsList.length,
        pending: vendorsList.filter((v: any) => v.verificationStatus === 'pending').length,
        verified: vendorsList.filter((v: any) => v.verificationStatus === 'verified' || v.verificationStatus === 'approved').length,
        rejected: vendorsList.filter((v: any) => v.verificationStatus === 'rejected').length,
      });
    } catch (error) {
      console.error('Error fetching vendors:', error);
    } finally {
      setIsLoading(false);
    }
  }, [activeTab]);

  const handleApprove = useCallback(async (vendorId: string) => {
    if (!confirm('Are you sure you want to approve this vendor?')) return;
    
    try {
      await adminApi.verifyVendor(vendorId, 'verified');
      alert('Vendor approved successfully!');
      fetchVendors();
    } catch (error) {
      console.error('Error approving vendor:', error);
      alert('Failed to approve vendor');
    }
  }, [fetchVendors]);

  const handleReject = useCallback((vendor: any) => {
    setSelectedVendor(vendor);
    setRejectionReason('');
    setShowRejectDialog(true);
  }, []);

  const confirmReject = useCallback(async () => {
    if (!rejectionReason.trim()) {
      alert('Please enter a rejection reason');
      return;
    }

    try {
      await adminApi.verifyVendor(selectedVendor._id || selectedVendor.id, 'rejected', rejectionReason);
      alert('Vendor rejected successfully!');
      setShowRejectDialog(false);
      setSelectedVendor(null);
      setRejectionReason('');
      fetchVendors();
    } catch (error) {
      console.error('Error rejecting vendor:', error);
      alert('Failed to reject vendor');
    }
  }, [selectedVendor, rejectionReason, fetchVendors]);

  const handleViewDetails = (vendor: any) => {
    setSelectedVendor(vendor);
    setShowViewDialog(true);
  };

  const filteredVendors = vendors.filter(vendor => {
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    const vendorName = `${vendor.userId?.firstName || ''} ${vendor.userId?.lastName || ''}`.toLowerCase();
    const shopName = (vendor.shopName || '').toLowerCase();
    const email = (vendor.userId?.email || '').toLowerCase();
    return vendorName.includes(searchLower) || shopName.includes(searchLower) || email.includes(searchLower);
  });

  const tabs = [
    { id: 'pending', label: 'Pending', count: stats.pending, icon: Clock, color: 'text-warning' },
    { id: 'verified', label: 'Verified', count: stats.verified, icon: CheckCircle, color: 'text-success' },
    { id: 'rejected', label: 'Rejected', count: stats.rejected, icon: XCircle, color: 'text-error' },
    { id: 'all', label: 'All', count: stats.total, icon: Users, color: 'text-primary' },
  ];

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-8 text-white shadow-lg">
        <h1 className="text-4xl font-bold mb-2">Vendor Verification</h1>
        <p className="text-white/90">Review and manage vendor applications</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <Card 
              key={tab.id}
              className={`cursor-pointer transition-all hover:shadow-lg ${
                activeTab === tab.id ? 'ring-2 ring-primary shadow-lg' : ''
              }`}
              onClick={() => setActiveTab(tab.id as any)}
            >
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{tab.label}</p>
                    <p className="text-3xl font-bold">{tab.count}</p>
                  </div>
                  <Icon className={`w-10 h-10 ${tab.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                placeholder="Search by name, shop, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="secondary">
              <Filter size={18} className="mr-2" />
              Filters
            </Button>
            <Button variant="secondary">
              <Download size={18} className="mr-2" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Vendor Cards */}
      {filteredVendors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVendors.map((vendor) => (
            <Card key={vendor._id || vendor.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-1">
                      {`${vendor.userId?.firstName || ''} ${vendor.userId?.lastName || ''}`.trim() || 'N/A'}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">{vendor.shopName || 'N/A'}</p>
                    <p className="text-xs text-muted-foreground mt-1">{vendor.userId?.email || 'N/A'}</p>
                  </div>
                  <Badge 
                    className={
                      vendor.verificationStatus === 'pending' ? 'bg-warning text-warning-foreground' :
                      vendor.verificationStatus === 'verified' || vendor.verificationStatus === 'approved' ? 'bg-success text-success-foreground' :
                      'bg-error text-error-foreground'
                    }
                  >
                    {vendor.verificationStatus}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Phone:</span>
                    <span className="font-medium">{vendor.contactNumber || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Applied:</span>
                    <span className="font-medium">
                      {new Date(vendor.createdAt).toLocaleDateString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Location:</span>
                    <span className="font-medium">{vendor.address?.city || 'N/A'}</span>
                  </div>
                </div>

                {vendor.rejectionReason && (
                  <div className="bg-error/10 border border-error/20 rounded-lg p-3">
                    <p className="text-xs font-semibold text-error mb-1">Rejection Reason:</p>
                    <p className="text-xs text-muted-foreground">{vendor.rejectionReason}</p>
                  </div>
                )}

                <div className="flex gap-2 pt-2">
                  <Button 
                    variant="secondary" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => handleViewDetails(vendor)}
                  >
                    <Eye size={16} className="mr-1" />
                    View
                  </Button>
                  {vendor.verificationStatus === 'pending' && (
                    <>
                      <Button 
                        size="sm" 
                        className="flex-1 bg-success hover:bg-success/90"
                        onClick={() => handleApprove(vendor._id || vendor.id)}
                      >
                        <CheckCircle size={16} className="mr-1" />
                        Approve
                      </Button>
                      <Button 
                        variant="destructive" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => handleReject(vendor)}
                      >
                        <XCircle size={16} className="mr-1" />
                        Reject
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="py-12 text-center">
            <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">
              {searchTerm ? 'No vendors found matching your search' : `No ${activeTab} vendors`}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Reject Dialog */}
      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Vendor Application</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <p className="text-sm text-muted-foreground">
              Please provide a reason for rejecting {selectedVendor?.shopName || 'this vendor'}'s application:
            </p>
            <div className="space-y-2">
              <Label htmlFor="rejection-reason">Rejection Reason</Label>
              <textarea
                id="rejection-reason"
                className="w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Enter detailed reason for rejection..."
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="secondary" onClick={() => setShowRejectDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmReject}>
              Confirm Rejection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Details Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Vendor Details</DialogTitle>
          </DialogHeader>
          {selectedVendor && (
            <div className="space-y-6 py-4">
              {/* Basic Info */}
              <div>
                <h3 className="font-semibold mb-3 text-primary">Basic Information</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground mb-1">Full Name</p>
                    <p className="font-medium">
                      {`${selectedVendor.userId?.firstName || ''} ${selectedVendor.userId?.lastName || ''}`.trim() || 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Shop Name</p>
                    <p className="font-medium">{selectedVendor.shopName || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Email</p>
                    <p className="font-medium">{selectedVendor.userId?.email || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Phone</p>
                    <p className="font-medium">{selectedVendor.contactNumber || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Status</p>
                    <Badge 
                      className={
                        selectedVendor.verificationStatus === 'pending' ? 'bg-warning' :
                        selectedVendor.verificationStatus === 'verified' || selectedVendor.verificationStatus === 'approved' ? 'bg-success' :
                        'bg-error'
                      }
                    >
                      {selectedVendor.verificationStatus}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Applied Date</p>
                    <p className="font-medium">
                      {new Date(selectedVendor.createdAt).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              </div>

              {/* Address Info */}
              {selectedVendor.address && (
                <div>
                  <h3 className="font-semibold mb-3 text-primary">Address</h3>
                  <div className="text-sm space-y-1">
                    <p>{selectedVendor.address.street || ''}</p>
                    <p>{selectedVendor.address.city || ''}, {selectedVendor.address.state || ''}</p>
                    <p>{selectedVendor.address.postalCode || ''}</p>
                    <p>{selectedVendor.address.country || ''}</p>
                  </div>
                </div>
              )}

              {/* Shop Description */}
              {selectedVendor.shopDescription && (
                <div>
                  <h3 className="font-semibold mb-3 text-primary">Shop Description</h3>
                  <p className="text-sm text-muted-foreground">{selectedVendor.shopDescription}</p>
                </div>
              )}

              {/* Documents */}
              {selectedVendor.documents && selectedVendor.documents.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-3 text-primary">Documents</h3>
                  <div className="space-y-2">
                    {selectedVendor.documents.map((_doc: string, idx: number) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <span className="text-sm">Document {idx + 1}</span>
                        <Button size="sm" variant="secondary">
                          <Download size={14} className="mr-1" />
                          Download
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Rejection Reason */}
              {selectedVendor.rejectionReason && (
                <div>
                  <h3 className="font-semibold mb-3 text-error">Rejection Reason</h3>
                  <div className="bg-error/10 border border-error/20 rounded-lg p-4">
                    <p className="text-sm">{selectedVendor.rejectionReason}</p>
                  </div>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="secondary" onClick={() => setShowViewDialog(false)}>
              Close
            </Button>
            {selectedVendor?.verificationStatus === 'pending' && (
              <>
                <Button 
                  className="bg-success hover:bg-success/90"
                  onClick={() => {
                    handleApprove(selectedVendor._id || selectedVendor.id);
                    setShowViewDialog(false);
                  }}
                >
                  <CheckCircle size={16} className="mr-1" />
                  Approve
                </Button>
                <Button 
                  variant="destructive"
                  onClick={() => {
                    setShowViewDialog(false);
                    handleReject(selectedVendor);
                  }}
                >
                  <XCircle size={16} className="mr-1" />
                  Reject
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
