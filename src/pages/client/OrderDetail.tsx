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
      case 'processing':
      case 'shipped':
        return <Truck className="w-6 h-6 text-primary" />;
      case 'pending':
        return <Clock className="w-6 h-6 text-warning" />;
      case 'cancelled':
        return <XCircle className="w-6 h-6 text-error" />;
      default:
        return <Package className="w-6 h-6 text-muted-foreground" />;
    }
  }, []);

  const getStatusColor = useCallback((status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-success/10 text-success border-success/20';
      case 'processing':
      case 'shipped':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'pending':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'cancelled':
        return 'bg-error/10 text-error border-error/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  }, []);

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

  const trackingSteps = [
    {
      title: 'Order Placed',
      description: 'Your order has been received',
      date: order.orderDate,
      completed: true,
    },
    {
      title: 'Processing',
      description: 'Your order is being prepared',
      date: order.orderDate,
      completed: order.status !== 'pending',
    },
    {
      title: 'Shipped',
      description: 'Your order is on the way',
      date: order.status === 'delivered' || order.status === 'shipped' ? order.orderDate : undefined,
      completed: order.status === 'delivered' || order.status === 'shipped',
    },
    {
      title: 'Delivered',
      description: 'Your order has been delivered',
      date: (order.status || order.orderStatus) === 'delivered' ? order.estimatedDelivery : undefined,
      completed: (order.status || order.orderStatus) === 'delivered',
    },
  ];

  return (
    <>
      <SEO 
        title={`Order #${order.orderId || order._id?.slice(-8) || order.id?.slice(0, 8) || 'Details'}`}
        description="View your order details and track shipment"
      />

      <div className="min-h-screen bg-background py-4 sm:py-6 lg:py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="mb-4 sm:mb-6 flex items-center gap-2 h-12 sm:h-auto touch-manipulation"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Orders
          </Button>

          {/* Header */}
          <div className="bg-card dark:bg-card rounded-lg shadow-sm border border-border dark:border-border/50 p-4 sm:p-6 mb-4 sm:mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 sm:gap-4">
              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-1 sm:mb-2 truncate">
                  Order #{order.orderId || order._id?.slice(-8) || order.id?.slice(0, 8) || 'N/A'}
                </h1>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Placed on {new Date(order.orderDate || order.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
              </div>
              <div className="flex items-center gap-2 self-start md:self-center">
                <div className="flex-shrink-0">{getStatusIcon(order.status || order.orderStatus || 'pending')}</div>
                <span className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border font-semibold text-xs sm:text-sm ${getStatusColor(order.status || order.orderStatus || 'pending')}`}>
                  {((order.status || order.orderStatus || 'pending').charAt(0).toUpperCase() + (order.status || order.orderStatus || 'pending').slice(1)).replace('_', ' ')}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-4 sm:space-y-6">
              {/* Order Tracking */}
              <div className="bg-card dark:bg-card rounded-lg shadow-sm border border-border dark:border-border/50 p-4 sm:p-6">
                <div 
                  className="flex items-center justify-between mb-4 sm:mb-6 cursor-pointer touch-manipulation"
                  onClick={() => setTrackingExpanded(!trackingExpanded)}
                >
                  <h2 className="text-lg sm:text-xl font-bold text-foreground flex items-center gap-2">
                    <Truck className="w-4 h-4 sm:w-5 sm:h-5" />
                    Order Tracking
                  </h2>
                  <span className="text-xs sm:text-sm text-primary font-medium">
                    {trackingExpanded ? 'Hide' : 'Show'} Details
                  </span>
                </div>

                {trackingExpanded && (
                  <div className="space-y-4 sm:space-y-6">
                    {trackingSteps.map((step, index) => (
                      <div key={index} className="flex gap-2 sm:gap-4">
                        <div className="flex flex-col items-center flex-shrink-0">
                          <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ${
                            step.completed 
                              ? 'bg-primary text-primary-foreground shadow-md' 
                              : 'bg-muted dark:bg-muted/20 text-muted-foreground'
                          }`}>
                            {step.completed ? (
                              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                            ) : (
                              <div className="w-2 h-2 rounded-full bg-current" />
                            )}
                          </div>
                          {index < trackingSteps.length - 1 && (
                            <div className={`w-0.5 h-12 sm:h-16 mt-2 ${
                              step.completed ? 'bg-primary' : 'bg-border dark:bg-border/50'
                            }`} />
                          )}
                        </div>
                        <div className="flex-1 pb-4 sm:pb-6 min-w-0">
                          <h3 className={`font-semibold text-sm sm:text-base ${
                            step.completed ? 'text-foreground' : 'text-muted-foreground'
                          }`}>
                            {step.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 sm:mt-1">
                            {step.description}
                          </p>
                          {step.date && (
                            <p className="text-xs text-muted-foreground mt-1">
                              {new Date(step.date).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Order Items */}
              <div className="bg-card dark:bg-card rounded-lg shadow-sm border border-border dark:border-border/50 p-4 sm:p-6">
                <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3 sm:mb-4 flex items-center gap-2">
                  <Package className="w-4 h-4 sm:w-5 sm:h-5" />
                  Order Items
                </h2>
                <div className="space-y-3 sm:space-y-4">
                  {order.items?.map((item, index) => (
                    <div key={index} className="flex gap-2 sm:gap-4 pb-3 sm:pb-4 border-b border-border dark:border-border/50 last:border-0">
                      <img
                        src={item.product?.images?.[0] || item.product?.image || 'https://via.placeholder.com/80'}
                        alt={item.product?.name || 'Product'}
                        className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <Link 
                          to={`/product/${item.productId}`}
                          className="font-semibold text-sm sm:text-base text-foreground hover:text-primary line-clamp-2"
                        >
                          {item.product?.name || 'Product'}
                        </Link>
                        <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 sm:mt-1">
                          Quantity: {item.quantity}
                        </p>
                        <p className="font-semibold text-sm sm:text-base text-primary mt-1 sm:mt-2">
                          ₹{item.price.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  )) || (
                    <p className="text-sm text-muted-foreground">No items information available</p>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4 sm:space-y-6">
              {/* Order Summary */}
              <div className="bg-card dark:bg-card rounded-lg shadow-sm border border-border dark:border-border/50 p-4 sm:p-6 lg:sticky lg:top-24">
                <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3 sm:mb-4">
                  Order Summary
                </h2>
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium text-foreground">₹{order.totalPrice?.toFixed(2) || '0.00'}</span>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-medium text-foreground">₹{order.shippingCost?.toFixed(2) || '0.00'}</span>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-muted-foreground">Tax (GST)</span>
                    <span className="font-medium text-foreground">₹{order.taxAmount?.toFixed(2) || '0.00'}</span>
                  </div>
                  <div className="border-t border-border dark:border-border/50 pt-2 sm:pt-3 mt-2 sm:mt-3">
                    <div className="flex justify-between">
                      <span className="font-bold text-base sm:text-lg text-foreground">Total</span>
                      <span className="font-bold text-primary text-lg sm:text-xl">
                        ₹{order.finalPrice?.toFixed(2) || '0.00'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-card rounded-lg shadow-sm border border-border p-6">
                <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Shipping Address
                </h2>
                <div className="text-sm space-y-2">
                  <p className="font-semibold text-foreground">
                    {order.shippingAddress?.name || 'Customer Name'}
                  </p>
                  <p className="text-muted-foreground">
                    {order.shippingAddress?.addressLine1 || 'Address Line 1'}
                  </p>
                  {order.shippingAddress?.addressLine2 && (
                    <p className="text-muted-foreground">{order.shippingAddress.addressLine2}</p>
                  )}
                  <p className="text-muted-foreground">
                    {order.shippingAddress?.city || 'City'}, {order.shippingAddress?.state || 'State'} - {order.shippingAddress?.postalCode || '000000'}
                  </p>
                  <div className="pt-3 mt-3 border-t border-border space-y-2">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="w-4 h-4" />
                      <span>+91 XXXX-XXXX</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-card rounded-lg shadow-sm border border-border p-6">
                <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Payment Method
                </h2>
                <p className="text-sm text-muted-foreground">
                  {order.paymentMethod ? (order.paymentMethod.charAt(0).toUpperCase() + order.paymentMethod.slice(1)).replace('_', ' ') : 'Not specified'}
                </p>
                <p className="text-sm mt-2">
                  <span className={`font-semibold ${
                    order.paymentStatus === 'paid' ? 'text-success' : 'text-warning'
                  }`}>
                    {order.paymentStatus === 'paid' ? 'Paid' : 'Pending'}
                  </span>
                </p>
              </div>

              {/* Actions */}
              {order.status === 'delivered' && (
                <Button className="w-full">
                  Leave a Review
                </Button>
              )}
              {(order.status === 'pending' || order.status === 'processing') && (
                <Button variant="outline" className="w-full border-error text-error hover:bg-error hover:text-error-foreground">
                  Cancel Order
                </Button>
              )}
              <Link to={ROUTES.CONTACT}>
                <Button variant="outline" className="w-full">
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Support
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
