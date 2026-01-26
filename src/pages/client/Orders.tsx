import { useState, useEffect, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Download, Eye, RotateCcw } from 'lucide-react';
import { Button, Loader } from '@/components/common';
import { ordersApi } from '@/services/api/ordersApi';
import type { Order } from '@/types';


type OrderStatus = 'all' | 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export default function Orders() {
  const [selectedFilter, setSelectedFilter] = useState<OrderStatus>('all');
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setIsLoading(true);
        const response = await ordersApi.getUserOrders('', 1, 50);
        const mappedOrders = (response.data || []).map(order => ({
          ...order,
          id: order._id || order.id || order.orderId,
          items: order.items?.map(item => ({
            id: typeof item.productId === 'object' ? item.productId._id : item.productId,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            image: item.image || (typeof item.productId === 'object' && item.productId.images?.[0]) || '',
            productId: item.productId,
            vendorId: item.vendorId,
          })) || [],
        }));
        setOrders(mappedOrders);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const filteredOrders = useMemo(() => 
    selectedFilter === 'all'
      ? orders
      : orders.filter(order => order.status === selectedFilter),
    [selectedFilter, orders]
  );

  const getStatusColor = useCallback((status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800/50';
      case 'shipped':
        return 'bg-blue-100 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800/50';
      case 'processing':
        return 'bg-amber-100 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/50';
      case 'cancelled':
        return 'bg-red-100 dark:bg-red-950/30 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800/50';
      default:
        return 'bg-muted dark:bg-muted/20 text-muted-foreground border border-border dark:border-border/50';
    }
  }, []);

  const getStatusIcon = useCallback((status: string) => {
    switch (status) {
      case 'delivered':
        return '✓';
      case 'shipped':
        return '📦';
      case 'processing':
        return '⏳';
      case 'cancelled':
        return '✕';
      default:
        return '•';
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2">
            My Orders
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            {filteredOrders.length} {selectedFilter === 'all' ? 'orders' : `${selectedFilter} orders`}
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-1.5 sm:gap-2 mb-4 sm:mb-6 overflow-x-auto pb-2 scrollbar-hide">
          {(['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'] as const).map(status => (
            <button
              key={status}
              onClick={() => setSelectedFilter(status)}
              className={`px-3 sm:px-4 py-2 rounded-lg font-medium text-xs sm:text-sm whitespace-nowrap transition-all touch-manipulation ${
                selectedFilter === status
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'bg-card dark:bg-card text-foreground hover:bg-muted dark:hover:bg-muted/20 border border-border dark:border-border/50'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {/* Orders List */}
        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <Loader />
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="bg-card dark:bg-card border border-border dark:border-border/50 rounded-lg p-8 sm:p-12 text-center">
            <p className="text-muted-foreground text-base sm:text-lg mb-2">
              No {selectedFilter === 'all' ? 'orders' : `${selectedFilter} orders`} yet
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground mb-6">
              Start shopping to see your orders here
            </p>
            <Link to="/products">
              <Button className="mt-2 h-12 sm:h-auto touch-manipulation">
                Start Shopping
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            {filteredOrders.map(order => (
              <div
                key={order.id}
                className="bg-card dark:bg-card rounded-lg overflow-hidden border border-border dark:border-border/50 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Order Header */}
                <button
                  onClick={() => setExpandedOrder(expandedOrder === (order.id || order._id) ? null : (order.id || order._id || null))}
                  className="w-full p-4 sm:p-6 flex items-start sm:items-center justify-between hover:bg-muted/50 dark:hover:bg-muted/10 transition-colors touch-manipulation"
                >
                  <div className="flex-1 text-left min-w-0">
                    <div className="flex flex-col xs:flex-row xs:items-center gap-2 xs:gap-4 mb-3">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm sm:text-base text-foreground truncate">
                          Order #{order.orderId || order.id}
                        </p>
                        <p className="text-xs sm:text-sm text-muted-foreground">
                          {new Date(order.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                      <span className={`px-2.5 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium flex items-center gap-1 self-start ${getStatusColor(order.status || 'pending')}`}>
                        <span className="text-xs sm:text-base">{getStatusIcon(order.status || 'pending')}</span>
                        <span className="hidden xs:inline">
                          {(order.status || 'pending').charAt(0).toUpperCase() + (order.status || 'pending').slice(1)}
                        </span>
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-xs sm:text-sm">
                      <div>
                        <p className="text-muted-foreground">Total Amount</p>
                        <p className="font-semibold text-foreground mt-0.5">₹{order.totalAmount.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Items</p>
                        <p className="font-semibold text-foreground mt-0.5">{order.items?.length || 0}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Payment</p>
                        <p className="font-semibold text-foreground uppercase mt-0.5">
                          {order.paymentMethod || 'COD'}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Status</p>
                        <p className={`font-semibold mt-0.5 ${
                          order.paymentStatus === 'paid' ? 'text-green-600 dark:text-green-400' : 
                          order.paymentStatus === 'cod' ? 'text-blue-600 dark:text-blue-400' :
                          order.paymentStatus === 'processing' ? 'text-amber-600 dark:text-amber-400' :
                          order.paymentStatus === 'failed' ? 'text-red-600 dark:text-red-400' : 'text-muted-foreground'
                        }`}>
                          {order.paymentStatus === 'cod' ? 'COD' : 
                           order.paymentStatus === 'processing' ? 'Processing' :
                           order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <ChevronDown
                    size={20}
                    className={`text-muted-foreground transition-transform flex-shrink-0 ml-2 ${
                      expandedOrder === order.id ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Expanded Details */}
                {expandedOrder === order.id && (
                  <div className="border-t border-border dark:border-border/50 p-4 sm:p-6 space-y-4 sm:space-y-6">
                    {/* Items */}
                    <div>
                      <h3 className="font-semibold text-sm sm:text-base text-foreground mb-3 sm:mb-4">Order Items</h3>
                      <div className="space-y-2 sm:space-y-3">
                        {order.items?.map((item: any, idx: number) => (
                          <div key={item.id || idx} className="flex gap-2 sm:gap-4 p-3 sm:p-4 bg-muted/30 dark:bg-muted/10 rounded-lg">
                            <img
                              src={item.image || '/placeholder.jpg'}
                              alt={item.name}
                              className="w-16 h-16 sm:w-20 sm:h-20 rounded object-cover flex-shrink-0"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = '/placeholder.jpg';
                              }}
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-xs sm:text-sm text-foreground line-clamp-2">{item.name}</p>
                              {item.vendorId && typeof item.vendorId === 'object' && (
                                <p className="text-xs text-muted-foreground mt-0.5">
                                  Sold by: {item.vendorId.shopName}
                                </p>
                              )}
                              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                                ₹{item.price.toFixed(2)} × {item.quantity}
                              </p>
                              <p className="font-semibold text-primary text-sm sm:text-base mt-1 sm:mt-2">
                                ₹{(item.price * item.quantity).toFixed(2)}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Pricing Breakdown */}
                    <div className="bg-muted/30 dark:bg-muted/10 rounded-lg p-3 sm:p-4 space-y-2 text-xs sm:text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Items Total</span>
                        <span className="text-foreground font-medium">
                          ₹{order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}
                        </span>
                      </div>
                      {order.discount && order.discount > 0 && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Discount</span>
                          <span className="text-green-600 dark:text-green-400 font-medium">-₹{order.discount.toFixed(2)}</span>
                        </div>
                      )}
                      {order.shippingCost && order.shippingCost > 0 && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Shipping</span>
                          <span className="text-foreground font-medium">₹{order.shippingCost.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="border-t border-border dark:border-border/50 pt-2 mt-2 flex justify-between font-semibold">
                        <span className="text-foreground">Total Amount</span>
                        <span className="text-primary">₹{order.totalAmount.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Shipping Address */}
                    <div>
                      <h3 className="font-semibold text-sm sm:text-base text-foreground mb-2">Shipping Address</h3>
                      {order.shippingAddress ? (
                        <div className="text-xs sm:text-sm text-muted-foreground space-y-0.5">
                          <p className="text-foreground font-medium">
                            {order.shippingAddress.name}
                          </p>
                          <p>
                            {order.shippingAddress.addressLine1}
                          </p>
                          {order.shippingAddress.addressLine2 && (
                            <p>
                              {order.shippingAddress.addressLine2}
                            </p>
                          )}
                          <p>
                            {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}
                          </p>
                          <p>
                            {order.shippingAddress.country || 'India'}
                          </p>
                        </div>
                      ) : (
                        <p className="text-xs sm:text-sm text-muted-foreground">No address available</p>
                      )}
                    </div>

                    {/* Timeline */}
                    {order.status !== 'cancelled' && (
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base text-foreground mb-3 sm:mb-4">Order Timeline</h3>
                        <div className="space-y-2 sm:space-y-3">
                          {[
                            { label: 'Order Placed', completed: true, date: order.createdAt },
                            {
                              label: 'Confirmed',
                              completed: ['confirmed', 'processing', 'shipped', 'out_for_delivery', 'delivered'].includes(order.status || ''),
                              date: undefined
                            },
                            {
                              label: 'Processing',
                              completed: ['processing', 'shipped', 'out_for_delivery', 'delivered'].includes(order.status || ''),
                              date: undefined
                            },
                            {
                              label: 'Shipped',
                              completed: ['shipped', 'out_for_delivery', 'delivered'].includes(order.status || ''),
                              date: undefined
                            },
                            {
                              label: 'Out for Delivery',
                              completed: ['out_for_delivery', 'delivered'].includes(order.status || ''),
                              date: undefined
                            },
                            {
                              label: 'Delivered',
                              completed: order.status === 'delivered',
                              date: order.status === 'delivered' ? order.updatedAt : undefined
                            },
                          ].map((step, idx) => (
                            <div key={idx} className="flex gap-2 sm:gap-4">
                              <div className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full mt-1 flex-shrink-0 ${
                                step.completed ? 'bg-green-500 dark:bg-green-400' : 'bg-border dark:bg-border/50'
                              }`} />
                              <div className="flex-1 min-w-0">
                                <p className={`font-medium text-xs sm:text-sm ${
                                  step.completed ? 'text-green-600 dark:text-green-400' : 'text-muted-foreground'
                                }`}>
                                  {step.label}
                                </p>
                                {step.date && (
                                  <p className="text-xs text-muted-foreground mt-0.5">
                                    {new Date(step.date).toLocaleDateString()}
                                  </p>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex flex-col xs:flex-row gap-2 sm:gap-3">
                      <Link to={`/orders/${order.id}`} className="flex-1">
                        <Button variant="secondary" className="w-full h-12 sm:h-auto flex items-center justify-center gap-2 touch-manipulation">
                          <Eye size={16} className="sm:w-[18px] sm:h-[18px]" />
                          <span className="text-sm sm:text-base">View Details</span>
                        </Button>
                      </Link>
                      {order.status === 'delivered' && (
                        <Button variant="secondary" className="flex-1 h-12 sm:h-auto touch-manipulation">
                          <RotateCcw size={16} className="sm:w-[18px] sm:h-[18px] mr-2" />
                          <span className="text-sm sm:text-base">Return</span>
                        </Button>
                      )}
                      <Button variant="secondary" className="flex-1 h-12 sm:h-auto touch-manipulation">
                        <Download size={16} className="sm:w-[18px] sm:h-[18px] mr-2" />
                        <span className="text-sm sm:text-base">Invoice</span>
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
