import { useState, useEffect, useMemo, useCallback } from 'react';
import { Loader, Button } from '@/components/common';
import { adminApi } from '@/services/api/adminApi';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Package,
  CheckCircle,
  Clock,
  Search,
  Eye,
  Download,
  DollarSign,
  ShoppingCart,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function AdminOrders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [paymentFilter, setPaymentFilter] = useState<string>('all');
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [showStatusDialog, setShowStatusDialog] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [newStatus, setNewStatus] = useState('');
  const [newPaymentStatus, setNewPaymentStatus] = useState('');
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    processing: 0,
    delivered: 0,
    cancelled: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    fetchOrders();
  }, [statusFilter, paymentFilter]);

  const fetchOrders = useCallback(async () => {
    try {
      setIsLoading(true);
      const filters: any = {};
      if (statusFilter !== 'all') filters.status = statusFilter;
      if (paymentFilter !== 'all') filters.paymentStatus = paymentFilter;
      
      const data = await adminApi.getOrders(1, 100, filters);
      const ordersList = data.orders || [];
      setOrders(ordersList);

      // Calculate stats
      const allData = await adminApi.getOrders(1, 1000);
      const allOrders = allData.orders || [];
      
      setStats({
        total: allOrders.length,
        pending: allOrders.filter((o: any) => o.status === 'pending').length,
        processing: allOrders.filter((o: any) => o.status === 'processing' || o.status === 'confirmed').length,
        delivered: allOrders.filter((o: any) => o.status === 'delivered').length,
        cancelled: allOrders.filter((o: any) => o.status === 'cancelled' || o.status === 'returned').length,
        totalRevenue: allOrders
          .filter((o: any) => o.paymentStatus === 'paid' || (o.paymentStatus === 'cod' && o.status === 'delivered'))
          .reduce((sum: number, o: any) => sum + (o.totalAmount || 0), 0),
      });
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setIsLoading(false);
    }
  }, [statusFilter, paymentFilter]);

  const handleViewDetails = useCallback(async (order: any) => {
    try {
      const fullOrder = await adminApi.getOrderDetails(order._id || order.id);
      setSelectedOrder(fullOrder);
      setShowDetailsDialog(true);
    } catch (error) {
      console.error('Error fetching order details:', error);
      alert('Failed to fetch order details');
    }
  }, []);

  const handleUpdateStatus = useCallback((order: any) => {
    setSelectedOrder(order);
    setNewStatus(order.status);
    setNewPaymentStatus(order.paymentStatus);
    setShowStatusDialog(true);
  }, []);

  const confirmUpdateStatus = useCallback(async () => {
    try {
      await adminApi.updateOrderStatus(
        selectedOrder._id || selectedOrder.id,
        newStatus !== selectedOrder.status ? newStatus : undefined,
        newPaymentStatus !== selectedOrder.paymentStatus ? newPaymentStatus : undefined
      );
      alert('Order updated successfully!');
      setShowStatusDialog(false);
      setSelectedOrder(null);
      fetchOrders();
    } catch (error) {
      console.error('Error updating order:', error);
      alert('Failed to update order');
    }
  }, [selectedOrder, newStatus, newPaymentStatus, fetchOrders]);

  const getStatusBadge = useCallback((status: string) => {
    const statusConfig: any = {
      pending: { color: 'bg-warning', label: 'Pending' },
      confirmed: { color: 'bg-info', label: 'Confirmed' },
      processing: { color: 'bg-info', label: 'Processing' },
      shipped: { color: 'bg-primary', label: 'Shipped' },
      out_for_delivery: { color: 'bg-primary', label: 'Out for Delivery' },
      delivered: { color: 'bg-success', label: 'Delivered' },
      cancelled: { color: 'bg-error', label: 'Cancelled' },
      returned: { color: 'bg-error', label: 'Returned' },
    };
    const config = statusConfig[status] || { color: 'bg-secondary', label: status };
    return <Badge className={config.color}>{config.label}</Badge>;
  }, []);

  const getPaymentBadge = useCallback((paymentStatus: string) => {
    const statusConfig: any = {
      pending: { color: 'bg-warning', label: 'Pending' },
      processing: { color: 'bg-info', label: 'Processing' },
      paid: { color: 'bg-success', label: 'Paid' },
      cod: { color: 'bg-primary', label: 'COD' },
      failed: { color: 'bg-error', label: 'Failed' },
      refunded: { color: 'bg-secondary', label: 'Refunded' },
    };
    const config = statusConfig[paymentStatus] || { color: 'bg-secondary', label: paymentStatus };
    return <Badge className={config.color}>{config.label}</Badge>;
  }, []);

  const filteredOrders = useMemo(() => orders.filter(order => {
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    const orderId = (order.orderId || order._id || '').toString().toLowerCase();
    const customerName = `${order.userId?.firstName || ''} ${order.userId?.lastName || ''}`.toLowerCase();
    const email = (order.userId?.email || '').toLowerCase();
    return orderId.includes(searchLower) || customerName.includes(searchLower) || email.includes(searchLower);
  }), [orders, searchTerm]);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-700 rounded-2xl p-8 text-white shadow-lg">
        <h1 className="text-4xl font-bold mb-2">Order Management</h1>
        <p className="text-white/90">Track and manage all customer orders</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Orders</p>
                <p className="text-3xl font-bold">{stats.total}</p>
              </div>
              <ShoppingCart className="w-10 h-10 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Pending</p>
                <p className="text-3xl font-bold">{stats.pending}</p>
              </div>
              <Clock className="w-10 h-10 text-warning" />
            </div>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Processing</p>
                <p className="text-3xl font-bold">{stats.processing}</p>
              </div>
              <Package className="w-10 h-10 text-info" />
            </div>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Delivered</p>
                <p className="text-3xl font-bold">{stats.delivered}</p>
              </div>
              <CheckCircle className="w-10 h-10 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
                <p className="text-2xl font-bold">₹{stats.totalRevenue.toLocaleString()}</p>
              </div>
              <DollarSign className="w-10 h-10 text-success" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-4 sm:pt-6">
          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4 sm:w-5 sm:h-5" />
              <Input
                placeholder="Search by order ID, customer name, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 sm:pl-10 h-12 sm:h-auto"
              />
            </div>
            <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-3">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="h-12 sm:h-auto">
                  <SelectValue placeholder="Order Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="shipped">Shipped</SelectItem>
                  <SelectItem value="delivered">Delivered</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Select value={paymentFilter} onValueChange={setPaymentFilter}>
                <SelectTrigger className="h-12 sm:h-auto">
                  <SelectValue placeholder="Payment Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Payments</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="cod">COD</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="secondary" className="h-12 sm:h-auto">
                <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="ml-2">Export</span>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      {filteredOrders.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl">Orders ({filteredOrders.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <div className="inline-block min-w-full align-middle">
                <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-2 sm:p-4 font-semibold text-xs sm:text-sm whitespace-nowrap">Order ID</th>
                    <th className="text-left p-2 sm:p-4 font-semibold text-xs sm:text-sm whitespace-nowrap">Customer</th>
                    <th className="text-left p-2 sm:p-4 font-semibold text-xs sm:text-sm whitespace-nowrap">Items</th>
                    <th className="text-left p-2 sm:p-4 font-semibold text-xs sm:text-sm whitespace-nowrap">Amount</th>
                    <th className="text-left p-2 sm:p-4 font-semibold text-xs sm:text-sm whitespace-nowrap">Payment</th>
                    <th className="text-left p-2 sm:p-4 font-semibold text-xs sm:text-sm whitespace-nowrap">Status</th>
                    <th className="text-left p-2 sm:p-4 font-semibold text-xs sm:text-sm whitespace-nowrap">Date</th>
                    <th className="text-left p-2 sm:p-4 font-semibold text-xs sm:text-sm whitespace-nowrap">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order._id || order.id} className="border-b hover:bg-muted/50">
                      <td className="p-2 sm:p-4">
                        <span className="font-mono text-xs sm:text-sm">
                          #{order.orderId || (order._id || '').slice(-8)}
                        </span>
                      </td>
                      <td className="p-2 sm:p-4">
                        <div>
                          <p className="font-medium text-xs sm:text-sm truncate max-w-[120px] sm:max-w-none">
                            {`${order.userId?.firstName || ''} ${order.userId?.lastName || ''}`.trim() || 'N/A'}
                          </p>
                          <p className="text-xs text-muted-foreground truncate max-w-[120px] sm:max-w-none">{order.userId?.email || 'N/A'}</p>
                        </div>
                      </td>
                      <td className="p-2 sm:p-4 text-xs sm:text-sm">{order.items?.length || 0} items</td>
                      <td className="p-2 sm:p-4 font-semibold text-xs sm:text-sm whitespace-nowrap">₹{(order.totalAmount || 0).toLocaleString()}</td>
                      <td className="p-2 sm:p-4">{getPaymentBadge(order.paymentStatus)}</td>
                      <td className="p-2 sm:p-4">{getStatusBadge(order.status)}</td>
                      <td className="p-2 sm:p-4 text-xs sm:text-sm whitespace-nowrap">
                        {new Date(order.createdAt).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </td>
                      <td className="p-2 sm:p-4">
                        <div className="flex gap-1 sm:gap-2">
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => handleViewDetails(order)}
                            className="h-9 sm:h-auto touch-manipulation"
                          >
                            <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                            <span className="ml-1 hidden sm:inline">View</span>
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleUpdateStatus(order)}
                            className="h-9 sm:h-auto touch-manipulation"
                          >
                            <span className="text-xs sm:text-sm">Edit</span>
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="py-8 sm:py-12 text-center px-4">
            <ShoppingCart className="w-12 h-12 sm:w-16 sm:h-16 text-muted-foreground mx-auto mb-3 sm:mb-4" />
            <p className="text-muted-foreground text-sm sm:text-base lg:text-lg">
              {searchTerm ? 'No orders found matching your search' : 'No orders found'}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Update Status Dialog */}
      <Dialog open={showStatusDialog} onOpenChange={setShowStatusDialog}>
        <DialogContent className="w-[95vw] sm:max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">Update Order Status</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label className="text-sm sm:text-base">Order Status</Label>
              <Select value={newStatus} onValueChange={setNewStatus}>
                <SelectTrigger className="h-12 sm:h-auto">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="shipped">Shipped</SelectItem>
                  <SelectItem value="out_for_delivery">Out for Delivery</SelectItem>
                  <SelectItem value="delivered">Delivered</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                  <SelectItem value="returned">Returned</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-sm sm:text-base">Payment Status</Label>
              <Select value={newPaymentStatus} onValueChange={setNewPaymentStatus}>
                <SelectTrigger className="h-12 sm:h-auto">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="cod">COD</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                  <SelectItem value="refunded">Refunded</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter className="flex-col xs:flex-row gap-2">
            <Button variant="secondary" onClick={() => setShowStatusDialog(false)} className="w-full xs:w-auto h-12 sm:h-auto">
              Cancel
            </Button>
            <Button onClick={confirmUpdateStatus} className="w-full xs:w-auto h-12 sm:h-auto">
              Update Order
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Details Dialog */}
      <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
        <DialogContent className="w-[95vw] sm:max-w-2xl lg:max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">Order Details</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4 sm:space-y-6 py-4">
              {/* Order Info */}
              <div>
                <h3 className="font-semibold mb-2 sm:mb-3 text-primary text-sm sm:text-base">Order Information</h3>
                <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground mb-1 text-xs sm:text-sm">Order ID</p>
                    <p className="font-medium font-mono text-xs sm:text-sm">
                      #{selectedOrder.orderId || (selectedOrder._id || '').slice(-8)}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1 text-xs sm:text-sm">Order Date</p>
                    <p className="font-medium text-xs sm:text-sm">
                      {new Date(selectedOrder.createdAt).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Order Status</p>
                    {getStatusBadge(selectedOrder.status)}
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Payment Status</p>
                    {getPaymentBadge(selectedOrder.paymentStatus)}
                  </div>
                </div>
              </div>

              {/* Customer Info */}
              <div>
                <h3 className="font-semibold mb-3 text-primary">Customer Information</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground mb-1">Name</p>
                    <p className="font-medium">
                      {`${selectedOrder.userId?.firstName || ''} ${selectedOrder.userId?.lastName || ''}`.trim() || 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Email</p>
                    <p className="font-medium">{selectedOrder.userId?.email || 'N/A'}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-muted-foreground mb-1">Phone</p>
                    <p className="font-medium">{selectedOrder.userId?.phone || 'N/A'}</p>
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              {selectedOrder.deliveryAddress && (
                <div>
                  <h3 className="font-semibold mb-3 text-primary">Delivery Address</h3>
                  <div className="text-sm bg-muted p-4 rounded-lg">
                    <p>{selectedOrder.deliveryAddress.street || ''}</p>
                    <p>{selectedOrder.deliveryAddress.city || ''}, {selectedOrder.deliveryAddress.state || ''}</p>
                    <p>{selectedOrder.deliveryAddress.postalCode || ''}</p>
                    <p>{selectedOrder.deliveryAddress.country || ''}</p>
                  </div>
                </div>
              )}

              {/* Order Items */}
              <div>
                <h3 className="font-semibold mb-3 text-primary">Order Items</h3>
                <div className="space-y-3">
                  {selectedOrder.items?.map((item: any, idx: number) => (
                    <div key={idx} className="flex items-center gap-4 p-3 bg-muted rounded-lg">
                      {item.productId?.images?.[0] && (
                        <img
                          src={item.productId.images[0]}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded"
                        />
                      )}
                      <div className="flex-1">
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Qty: {item.quantity} × ₹{item.price}
                        </p>
                      </div>
                      <p className="font-semibold">₹{(item.quantity * item.price).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Breakdown */}
              <div>
                <h3 className="font-semibold mb-3 text-primary">Price Breakdown</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{((selectedOrder.totalAmount || 0) - (selectedOrder.deliveryCharge || 0)).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Charge</span>
                    <span>₹{(selectedOrder.deliveryCharge || 0).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-bold text-base pt-2 border-t">
                    <span>Total Amount</span>
                    <span>₹{(selectedOrder.totalAmount || 0).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="secondary" onClick={() => setShowDetailsDialog(false)}>
              Close
            </Button>
            <Button onClick={() => {
              setShowDetailsDialog(false);
              handleUpdateStatus(selectedOrder);
            }}>
              Update Status
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
