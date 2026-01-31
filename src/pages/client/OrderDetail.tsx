import { useState, useEffect, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Package, 
  MapPin, 
  CreditCard, 
  Truck, 
  CheckCircle,
  Clock,
  XCircle,
  ArrowLeft,
  Phone,
  Mail
} from 'lucide-react';
import { Button, SEO, Loader } from '@/components/common';
import { ROUTES } from '@/constants';
import { ordersApi } from '@/services/api/ordersApi';
import type { Order } from '@/types';

export default function OrderDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [trackingExpanded, setTrackingExpanded] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!id) return;
      
      try {
        setIsLoading(true);
        const orderData = await ordersApi.getOrderById(id);
        setOrder(orderData);
      } catch (error) {
        console.error('Error fetching order:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  const getStatusIcon = useCallback((status: string) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-6 h-6 text-success" />;
      case 'out_for_delivery':
      case 'shipped':
        return <Truck className="w-6 h-6 text-primary" />;
      case 'processing':
      case 'confirmed':
        return <Package className="w-6 h-6 text-blue-500" />;
      case 'pending':
        return <Clock className="w-6 h-6 text-warning" />;
      case 'cancelled':
      case 'returned':
        return <XCircle className="w-6 h-6 text-error" />;
      default:
        return <Package className="w-6 h-6 text-muted-foreground" />;
    }
  }, []);

  const getStatusColor = useCallback((status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800';
      case 'out_for_delivery':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-900/20 dark:text-indigo-400 dark:border-indigo-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800';
      case 'processing':
        return 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/20 dark:text-purple-400 dark:border-purple-800';
      case 'confirmed':
        return 'bg-cyan-100 text-cyan-800 border-cyan-200 dark:bg-cyan-900/20 dark:text-cyan-400 dark:border-cyan-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800';
      case 'returned':
        return 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  }, []);

  // Backend order statuses: 'pending', 'confirmed', 'processing', 'shipped', 'out_for_delivery', 'delivered', 'cancelled', 'returned'
  const getTrackingSteps = useCallback((currentStatus: string) => {
    const statusOrder = ['pending', 'confirmed', 'processing', 'shipped', 'out_for_delivery', 'delivered'];
    const currentIndex = statusOrder.indexOf(currentStatus);
    
    // If cancelled or returned, show different tracking
    if (currentStatus === 'cancelled' || currentStatus === 'returned') {
      return [
        {
          title: 'Order Placed',
          description: 'Your order has been received',
          date: order?.createdAt,
          completed: true,
        },
        {
          title: currentStatus === 'cancelled' ? 'Order Cancelled' : 'Order Returned',
          description: currentStatus === 'cancelled' 
            ? 'Your order has been cancelled'
            : 'Your order has been returned',
          date: order?.cancelledAt || order?.updatedAt,
          completed: true,
          cancelled: true,
        },
      ];
    }

    return [
      {
        title: 'Order Placed',
        description: 'Your order has been received',
        date: order?.createdAt,
        completed: true,
        status: 'pending',
      },
      {
        title: 'Confirmed',
        description: 'Your order has been confirmed',
        date: currentIndex >= 1 ? order?.updatedAt : undefined,
        completed: currentIndex >= 1,
        status: 'confirmed',
      },
      {
        title: 'Processing',
        description: 'Your order is being prepared',
        date: currentIndex >= 2 ? order?.updatedAt : undefined,
        completed: currentIndex >= 2,
        status: 'processing',
      },
      {
        title: 'Shipped',
        description: 'Your order is on the way',
        date: currentIndex >= 3 ? order?.updatedAt : undefined,
        completed: currentIndex >= 3,
        status: 'shipped',
      },
      {
        title: 'Out for Delivery',
        description: 'Your order is out for delivery',
        date: currentIndex >= 4 ? order?.updatedAt : undefined,
        completed: currentIndex >= 4,
        status: 'out_for_delivery',
      },
      {
        title: 'Delivered',
        description: 'Your order has been delivered',
        date: currentStatus === 'delivered' ? order?.deliveredAt || order?.updatedAt : undefined,
        completed: currentStatus === 'delivered',
        status: 'delivered',
      },
    ];
  }, [order]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-muted-foreground mb-4">Order not found</p>
          <Button onClick={() => navigate(ROUTES.ORDERS)}>
            View All Orders
          </Button>
        </div>
      </div>
    );
  }

  const trackingSteps = getTrackingSteps(order.status || 'pending');

  return (
    <>
      <SEO 
        title={`Order #${order.orderId || order._id?.slice(-8) || order.id?.slice(0, 8) || 'Details'}`}
        description="View your order details and track shipment"
      />

      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-6 sm:py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="mb-6 sm:mb-8 flex items-center gap-2 hover:gap-3 transition-all h-12 sm:h-auto touch-manipulation group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Orders</span>
          </Button>

          {/* Header */}
          <div className="bg-gradient-to-br from-card to-card/50 backdrop-blur-sm rounded-2xl shadow-lg border border-border/50 p-6 sm:p-8 mb-6 sm:mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 sm:gap-6 relative z-10">
              <div className="min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <Package className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground truncate">
                    Order #{order.orderId || order._id?.slice(-8) || order.id?.slice(0, 8) || 'N/A'}
                  </h1>
                </div>
                <div className="flex items-center gap-2 text-sm sm:text-base text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>
                    Placed on {new Date(order.orderDate || order.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3 self-start md:self-center">
                <div className="flex-shrink-0 p-2 rounded-full bg-background/50">
                  {getStatusIcon(order.status || 'pending')}
                </div>
                <span className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl border-2 font-bold text-sm sm:text-base shadow-sm ${getStatusColor(order.status || 'pending')}`}>
                  {(order.status || 'pending').split('_').map((word: string) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6 sm:space-y-8">
              {/* Order Tracking */}
              <div className="bg-gradient-to-br from-card to-card/80 backdrop-blur-sm rounded-2xl shadow-lg border border-border/50 p-6 sm:p-8 relative overflow-hidden">
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-2xl" />
                <div 
                  className="flex items-center justify-between mb-6 sm:mb-8 cursor-pointer touch-manipulation group relative z-10"
                  onClick={() => setTrackingExpanded(!trackingExpanded)}
                >
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-primary/10">
                      <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                    </div>
                    Order Tracking
                  </h2>
                  <span className="text-sm sm:text-base text-primary font-semibold group-hover:gap-2 flex items-center gap-1 transition-all">
                    {trackingExpanded ? 'Hide' : 'Show'} Details
                    <span className="text-xs">▼</span>
                  </span>
                </div>

                {trackingExpanded && (
                  <div className="space-y-6 sm:space-y-8 relative z-10">
                    {trackingSteps.map((step: any, index) => (
                      <div key={index} className="flex gap-3 sm:gap-5 group">
                        <div className="flex flex-col items-center flex-shrink-0">
                          <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                            step.completed 
                              ? step.cancelled 
                                ? 'bg-gradient-to-br from-red-500 to-red-600 text-white shadow-lg shadow-red-500/30 ring-4 ring-red-500/20'
                                : 'bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-lg shadow-primary/30 ring-4 ring-primary/20 group-hover:scale-110'
                              : 'bg-muted/50 text-muted-foreground border-2 border-border'
                          }`}>
                            {step.completed ? (
                              step.cancelled ? (
                                <XCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                              ) : (
                                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                              )
                            ) : (
                              <div className="w-2.5 h-2.5 rounded-full bg-current" />
                            )}
                          </div>
                          {index < trackingSteps.length - 1 && (
                            <div className={`w-1 h-16 sm:h-20 mt-2 rounded-full transition-all ${
                              step.completed 
                                ? step.cancelled 
                                  ? 'bg-gradient-to-b from-red-500 to-red-400' 
                                  : 'bg-gradient-to-b from-primary to-primary/60'
                                : 'bg-border/50'
                            }`} />
                          )}
                        </div>
                        <div className="flex-1 pb-6 sm:pb-8 min-w-0">
                          <h3 className={`font-bold text-base sm:text-lg mb-1 ${
                            step.completed 
                              ? step.cancelled 
                                ? 'text-red-600 dark:text-red-400' 
                                : 'text-foreground'
                              : 'text-muted-foreground'
                          }`}>
                            {step.title}
                          </h3>
                          <p className="text-sm sm:text-base text-muted-foreground mt-1 leading-relaxed">
                            {step.description}
                          </p>
                          {step.date && (
                            <div className="flex items-center gap-2 mt-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                              <p className="text-xs sm:text-sm text-muted-foreground font-medium">
                                {new Date(step.date).toLocaleDateString('en-IN', {
                                  day: 'numeric',
                                  month: 'short',
                                  year: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Order Items */}
              <div className="bg-gradient-to-br from-card to-card/80 backdrop-blur-sm rounded-2xl shadow-lg border border-border/50 p-6 sm:p-8 relative overflow-hidden">
                <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-primary/10 rounded-full blur-2xl" />
                <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-6 flex items-center gap-3 relative z-10">
                  <div className="p-2 rounded-xl bg-primary/10">
                    <Package className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  </div>
                  Order Items
                  <span className="ml-auto text-sm font-normal text-muted-foreground">
                    {order.items?.length || 0} {order.items?.length === 1 ? 'item' : 'items'}
                  </span>
                </h2>
                <div className="space-y-4 sm:space-y-5 relative z-10">
                  {order.items?.map((item, index) => (
                    <div key={index} className="flex gap-4 sm:gap-6 p-4 sm:p-5 rounded-xl bg-background/50 border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-md group">
                      <div className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-xl overflow-hidden bg-muted/30 ring-2 ring-border group-hover:ring-primary/30 transition-all">
                        <img
                          src={item.image || item.product?.images?.[0] || item.product?.image || 'https://via.placeholder.com/80'}
                          alt={item.name || item.product?.name || 'Product'}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link 
                          to={`/product/${item.productId}`}
                          className="font-bold text-base sm:text-lg text-foreground hover:text-primary line-clamp-2 transition-colors group-hover:underline"
                        >
                          {item.name || item.product?.name || 'Product'}
                        </Link>
                        <div className="flex items-center gap-4 mt-3 flex-wrap">
                          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted/50">
                            <span className="text-xs font-medium text-muted-foreground">Qty:</span>
                            <span className="text-sm font-bold text-foreground">{item.quantity}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-lg sm:text-xl font-bold text-primary">
                              ₹{item.price.toFixed(2)}
                            </span>
                            <span className="text-xs text-muted-foreground">each</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-xs text-muted-foreground mb-1">Total</p>
                        <p className="text-xl sm:text-2xl font-bold text-foreground">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  )) || (
                    <p className="text-sm text-center text-muted-foreground py-8">No items information available</p>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6 sm:space-y-8">
              {/* Order Summary */}
              <div className="bg-gradient-to-br from-card to-card/80 backdrop-blur-sm rounded-2xl shadow-lg border border-border/50 p-6 sm:p-8 relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
                <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-6 relative z-10">
                  Order Summary
                </h2>
                <div className="space-y-4 relative z-10">
                  <div className="flex justify-between items-center py-3 border-b border-border/30">
                    <span className="text-sm sm:text-base text-muted-foreground font-medium">Subtotal</span>
                    <span className="font-bold text-base sm:text-lg text-foreground">₹{order.totalAmount?.toFixed(2) || '0.00'}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-border/30">
                    <span className="text-sm sm:text-base text-muted-foreground font-medium">Shipping</span>
                    <span className="font-bold text-base sm:text-lg text-foreground">₹{order.shippingCost?.toFixed(2) || '0.00'}</span>
                  </div>
                  {order.discount && order.discount > 0 && (
                    <div className="flex justify-between items-center py-3 border-b border-border/30">
                      <span className="text-sm sm:text-base text-muted-foreground font-medium">Discount</span>
                      <span className="font-bold text-base sm:text-lg text-green-600 dark:text-green-400">-₹{order.discount?.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center py-3 border-b border-border/30">
                    <span className="text-sm sm:text-base text-muted-foreground font-medium">Tax (GST)</span>
                    <span className="font-bold text-base sm:text-lg text-foreground">₹{order.taxAmount?.toFixed(2) || '0.00'}</span>
                  </div>
                  <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl p-4 mt-4">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-lg sm:text-xl text-foreground">Total Amount</span>
                      <span className="font-bold text-primary text-2xl sm:text-3xl">
                        ₹{order.finalPrice?.toFixed(2) || '0.00'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-gradient-to-br from-card to-card/80 backdrop-blur-sm rounded-2xl shadow-lg border border-border/50 p-6 sm:p-8 relative overflow-hidden">
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
                <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-6 flex items-center gap-3 relative z-10">
                  <div className="p-2 rounded-xl bg-primary/10">
                    <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  </div>
                  Shipping Address
                </h2>
                <div className="space-y-3 relative z-10">
                  <div className="p-4 rounded-xl bg-background/50 border border-border/30">
                    <p className="font-bold text-base sm:text-lg text-foreground mb-3">
                      {order.shippingAddress?.name || 'Customer Name'}
                    </p>
                    <div className="space-y-2 text-sm sm:text-base text-muted-foreground">
                      <p className="leading-relaxed">
                        {order.shippingAddress?.addressLine1 || 'Address Line 1'}
                      </p>
                      {order.shippingAddress?.addressLine2 && (
                        <p className="leading-relaxed">{order.shippingAddress.addressLine2}</p>
                      )}
                      <p className="font-medium text-foreground mt-2">
                        {order.shippingAddress?.city || 'City'}, {order.shippingAddress?.state || 'State'} - {order.shippingAddress?.postalCode || '000000'}
                      </p>
                    </div>
                    <div className="pt-4 mt-4 border-t border-border/30">
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <div className="p-2 rounded-lg bg-muted/50">
                          <Phone className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-sm sm:text-base">+91 XXXX-XXXX</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-gradient-to-br from-card to-card/80 backdrop-blur-sm rounded-2xl shadow-lg border border-border/50 p-6 sm:p-8 relative overflow-hidden">
                <div className="absolute -top-10 -left-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
                <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-6 flex items-center gap-3 relative z-10">
                  <div className="p-2 rounded-xl bg-primary/10">
                    <CreditCard className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  </div>
                  Payment Method
                </h2>
                <div className="space-y-4 relative z-10">
                  <div className="p-4 rounded-xl bg-background/50 border border-border/30">
                    <p className="text-base sm:text-lg font-bold text-foreground mb-3">
                      {order.paymentMethod ? (order.paymentMethod.charAt(0).toUpperCase() + order.paymentMethod.slice(1)).replace('_', ' ') : 'Not specified'}
                    </p>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        order.paymentStatus === 'paid' ? 'bg-green-500' : 'bg-yellow-500'
                      } animate-pulse`} />
                      <span className={`font-semibold text-sm sm:text-base ${
                        order.paymentStatus === 'paid' ? 'text-green-600 dark:text-green-400' : 'text-yellow-600 dark:text-yellow-400'
                      }`}>
                        {order.paymentStatus === 'paid' ? 'Payment Successful' : 'Payment Pending'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                {order.status === 'delivered' && (
                  <Button className="w-full h-12 text-base font-semibold shadow-lg hover:shadow-xl transition-all">
                    Leave a Review
                  </Button>
                )}
                {(order.status === 'pending' || order.status === 'processing') && (
                  <Button variant="outline" className="w-full h-12 text-base font-semibold border-2 border-red-500 text-red-600 hover:bg-red-500 hover:text-white dark:text-red-400 dark:hover:text-white transition-all">
                    Cancel Order
                  </Button>
                )}
                <Link to={ROUTES.CONTACT} className="block">
                  <Button variant="outline" className="w-full h-12 text-base font-semibold border-2 hover:bg-muted transition-all">
                    <Mail className="w-4 h-4 mr-2" />
                    Contact Support
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
