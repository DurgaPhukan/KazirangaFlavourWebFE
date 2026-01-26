import { OrderTable } from '@/components/vendor';
import { useState, useEffect, useMemo, useCallback } from 'react';
import { Search, Filter, Download, Calendar } from 'lucide-react';
import { Input, Button, Loader } from '@/components/common';
import { vendorApi } from '@/services/api/vendorApi';
import { useDispatch } from 'react-redux';
import { addToast } from '@/store/slices/toastSlice';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';

export default function VendorOrders() {
  const dispatch = useDispatch();
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [newStatus, setNewStatus] = useState('');
  const [statusNotes, setStatusNotes] = useState('');
  const [availableStatuses, setAvailableStatuses] = useState<Array<{value: string, label: string}>>([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await vendorApi.getOrders(1, 50, statusFilter !== 'all' ? statusFilter : undefined);
        setOrders(data.orders || []);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchOrders();
  }, [statusFilter]);

  const handleEditOrder = useCallback(async (orderId: string) => {
    try {
      const data = await vendorApi.getOrderForEdit(orderId);
      setSelectedOrder(data.order);
      setNewStatus(data.order.status || 'pending');
      setAvailableStatuses(data.availableStatuses || []);
      setStatusNotes('');
    } catch (error: any) {
      dispatch(addToast({
        type: 'error',
        message: error.message || 'Failed to load order details',
      }));
    }
  }, [dispatch]);

  const handleUpdateStatus = useCallback(async () => {
    if (!selectedOrder) return;

    try {
      await vendorApi.updateOrderStatus(selectedOrder._id || selectedOrder.id, newStatus, statusNotes);
      
      dispatch(addToast({
        type: 'success',
        message: 'Order status updated successfully',
      }));

      // Refresh orders
      const data = await vendorApi.getOrders(1, 50, statusFilter !== 'all' ? statusFilter : undefined);
      setOrders(data.orders || []);
      setSelectedOrder(null);
    } catch (error: any) {
      dispatch(addToast({
        type: 'error',
        message: error.message || 'Failed to update order status',
      }));
    }
  }, [selectedOrder, newStatus, statusNotes, dispatch, statusFilter]);

  const filteredOrders = useMemo(() => orders.filter(order => {
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const orderId = order.orderId || order._id || '';
    const customerName = order.customerId?.firstName 
      ? `${order.customerId.firstName} ${order.customerId.lastName || ''}`.trim()
      : order.customerId?.email || '';
    
    const matchesSearch = !searchTerm || 
                         orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customerName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  }), [orders, statusFilter, searchTerm]);

  const stats = useMemo(() => [
    { 
      label: 'Total Orders', 
      value: orders.length, 
      color: 'text-primary',
      bgColor: 'bg-primary',
    },
    { 
      label: 'Confirmed', 
      value: orders.filter(o => o.status === 'confirmed').length, 
      color: 'text-info',
      bgColor: 'bg-info',
    },
    { 
      label: 'Processing', 
      value: orders.filter(o => o.status === 'processing').length, 
      color: 'text-warning',
      bgColor: 'bg-warning',
    },
    { 
      label: 'Shipped', 
      value: orders.filter(o => o.status === 'shipped' || o.status === 'out_for_delivery').length, 
      color: 'text-blue-500',
      bgColor: 'bg-blue-500',
    },
    { 
      label: 'Delivered', 
      value: orders.filter(o => o.status === 'delivered').length, 
      color: 'text-success',
      bgColor: 'bg-success',
    },
  ], [orders]);

  const totalRevenue = useMemo(() => orders.reduce((sum, order) => sum + order.totalAmount, 0), [orders]);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">Orders</h1>
          <p className="text-light-text-secondary dark:text-dark-text-secondary mt-1">
            Manage and track all your orders
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary">
            <Calendar size={18} />
            Date Range
          </Button>
          <Button variant="secondary">
            <Download size={18} />
            Export
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div 
            key={idx} 
            className="bg-light-surface dark:bg-dark-surface rounded-lg p-5 border border-light-border dark:border-dark-border hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm font-medium">
                {stat.label}
              </p>
              <div className={`w-3 h-3 rounded-full ${stat.bgColor}`}></div>
            </div>
            <p className={`text-3xl font-bold ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Revenue Summary */}
      <div className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground rounded-lg p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-primary-foreground/80 text-sm mb-1">Total Revenue</p>
            <p className="text-4xl font-bold">₹{totalRevenue.toLocaleString()}</p>
          </div>
          <div className="text-right">
            <p className="text-primary-foreground/80 text-sm mb-1">Average Order Value</p>
            <p className="text-2xl font-semibold">₹{(totalRevenue / orders.length).toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 border border-light-border dark:border-dark-border">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={20} className="text-light-text-secondary dark:text-dark-text-secondary" />
          <h3 className="font-semibold text-light-text dark:text-dark-text">Filters</h3>
        </div>
        <div className="flex gap-4 flex-col md:flex-row">
          <div className="flex-1">
            <Input
              placeholder="Search by order ID or customer name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={<Search size={18} />}
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {['all', 'confirmed', 'processing', 'shipped', 'out_for_delivery', 'delivered', 'cancelled'].map(status => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  statusFilter === status
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text hover:bg-light-border dark:hover:bg-dark-border'
                }`}
              >
                {status === 'all' ? 'All' : 
                 status === 'out_for_delivery' ? 'Out for Delivery' : 
                 status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-light-surface dark:bg-dark-surface rounded-lg overflow-hidden border border-light-border dark:border-dark-border">
        {filteredOrders.length > 0 ? (
          <OrderTable
            orders={filteredOrders}
            onEdit={handleEditOrder}
          />
        ) : (
          <div className="p-12 text-center">
            <Search className="w-16 h-16 text-light-text-secondary dark:text-dark-text-secondary mx-auto mb-4 opacity-50" />
            <p className="text-light-text-secondary dark:text-dark-text-secondary text-lg font-medium">
              No orders found
            </p>
            <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm mt-1">
              Try adjusting your filters or search terms
            </p>
          </div>
        )}
      </div>

      {/* Status Update Modal */}
      <Dialog open={!!selectedOrder} onOpenChange={(open) => !open && setSelectedOrder(null)}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Update Order Status</DialogTitle>
            <DialogDescription>
              Change the status of order #{selectedOrder?.orderId || selectedOrder?._id}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Payment Method</Label>
              <div className="px-3 py-2 rounded-md bg-muted text-sm uppercase">
                {selectedOrder?.paymentMethod || 'N/A'}
              </div>
            </div>

            <div className="grid gap-2">
              <Label>Payment Status</Label>
              <div className={`px-3 py-2 rounded-md text-sm font-medium ${
                selectedOrder?.paymentStatus === 'paid' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                selectedOrder?.paymentStatus === 'cod' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                selectedOrder?.paymentStatus === 'processing' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                selectedOrder?.paymentStatus === 'failed' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                'bg-muted'
              }`}>
                {selectedOrder?.paymentStatus === 'cod' ? 'Cash on Delivery' : 
                 selectedOrder?.paymentStatus === 'processing' ? 'Payment Processing' :
                 selectedOrder?.paymentStatus ? selectedOrder.paymentStatus.charAt(0).toUpperCase() + selectedOrder.paymentStatus.slice(1) : 'N/A'}
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="current-status">Current Order Status</Label>
              <div className="px-3 py-2 rounded-md bg-muted text-sm capitalize">
                {selectedOrder?.status ? selectedOrder.status.replace('_', ' ') : 'No status set'}
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="new-status">New Order Status</Label>
              <Select value={newStatus} onValueChange={setNewStatus}>
                <SelectTrigger id="new-status">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {availableStatuses.map(status => (
                    <SelectItem key={status.value} value={status.value}>
                      {status.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selectedOrder?.paymentStatus !== 'paid' && selectedOrder?.paymentStatus !== 'cod' && (
                <p className="text-xs text-muted-foreground text-amber-600 dark:text-amber-400">
                  ⚠ Payment not confirmed. Status can be updated but order processing will be restricted.
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <textarea
                id="notes"
                value={statusNotes}
                onChange={(e) => setStatusNotes(e.target.value)}
                placeholder="Add any notes about this status change..."
                rows={3}
                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setSelectedOrder(null)}
            >
              Cancel
            </Button>
            <Button type="button" onClick={handleUpdateStatus}>
              Update Status
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
