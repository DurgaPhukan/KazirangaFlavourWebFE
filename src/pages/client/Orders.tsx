import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Download, Eye, RotateCcw } from 'lucide-react';
import { Button, Loader } from '@/components/common';
import { ordersApi } from '@/services/api/ordersApi';
import type { Order } from '@/types';
import { ROUTES } from '@/constants';

type OrderStatus = 'all' | 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

interface OrderItemDetail {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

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
        setOrders(response.data || []);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const filteredOrders = selectedFilter === 'all'
    ? orders
    : orders.filter(order => order.status === selectedFilter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-success bg-opacity-20 text-success';
      case 'shipped':
        return 'bg-info bg-opacity-20 text-info';
      case 'processing':
        return 'bg-warning bg-opacity-20 text-warning';
      case 'cancelled':
        return 'bg-error bg-opacity-20 text-error';
      default:
        return 'bg-light-border dark:bg-dark-border';
    }
  };

  const getStatusIcon = (status: string) => {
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
  };

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-light-text dark:text-dark-text mb-2">
            My Orders
          </h1>
          <p className="text-light-text-secondary dark:text-dark-text-secondary">
            {filteredOrders.length} {selectedFilter === 'all' ? 'orders' : `${selectedFilter} orders`}
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {(['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'] as const).map(status => (
            <button
              key={status}
              onClick={() => setSelectedFilter(status)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                selectedFilter === status
                  ? 'bg-primary text-white'
                  : 'bg-light-surface dark:bg-dark-surface text-light-text dark:text-dark-text hover:bg-light-surface-hover dark:hover:bg-dark-surface-hover'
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
          <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-12 text-center">
            <p className="text-light-text-secondary dark:text-dark-text-secondary text-lg">
              No {selectedFilter === 'all' ? 'orders' : `${selectedFilter} orders`} yet
            </p>
            <Button className="mt-6">
              Start Shopping
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map(order => (
              <div
                key={order.id}
                className="bg-light-surface dark:bg-dark-surface rounded-lg overflow-hidden border border-light-border dark:border-dark-border"
              >
                {/* Order Header */}
                <button
                  onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                  className="w-full p-6 flex items-center justify-between hover:bg-light-surface-hover dark:hover:bg-dark-surface-hover transition-colors"
                >
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-4 mb-3">
                      <div>
                        <p className="font-semibold text-light-text dark:text-dark-text">
                          Order #{order.id}
                        </p>
                        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                          {new Date(order.orderDate || order.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 ${getStatusColor(order.status || order.orderStatus || 'pending')}`}>
                        <span>{getStatusIcon(order.status || order.orderStatus || 'pending')}</span>
                        {(order.status || order.orderStatus || 'pending').charAt(0).toUpperCase() + (order.status || order.orderStatus || 'pending').slice(1)}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-light-text-secondary dark:text-dark-text-secondary">Total Amount</p>
                        <p className="font-semibold text-light-text dark:text-dark-text">₹{(order.finalPrice || order.totalAmount || 0).toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-light-text-secondary dark:text-dark-text-secondary">Items</p>
                        <p className="font-semibold text-light-text dark:text-dark-text">{order.items?.length || 1}</p>
                      </div>
                      <div>
                        <p className="text-light-text-secondary dark:text-dark-text-secondary">Payment</p>
                        <p className="font-semibold text-light-text dark:text-dark-text capitalize">
                          {typeof order.paymentMethod === 'string' ? order.paymentMethod : 'Card'}
                        </p>
                      </div>
                      <div>
                        <p className="text-light-text-secondary dark:text-dark-text-secondary">Payment Status</p>
                        <p className={`font-semibold ${order.paymentStatus === 'paid' ? 'text-success' : 'text-warning'}`}>
                          {order.paymentStatus ? order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1) : 'Pending'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <ChevronDown
                    size={24}
                    className={`text-light-text-secondary dark:text-dark-text-secondary transition-transform ${
                      expandedOrder === order.id ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Expanded Details */}
                {expandedOrder === order.id && (
                  <div className="border-t border-light-border dark:border-dark-border p-6 space-y-6">
                    {/* Items */}
                    <div>
                      <h3 className="font-semibold text-light-text dark:text-dark-text mb-4">Order Items</h3>
                      <div className="space-y-3">
                        {order.items?.map((item: OrderItemDetail) => (
                          <div key={item.id} className="flex gap-4 p-4 bg-light-bg dark:bg-dark-bg rounded-lg">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-20 h-20 rounded object-cover"
                            />
                            <div className="flex-1">
                              <p className="font-medium text-light-text dark:text-dark-text">{item.name}</p>
                              <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                                Qty: {item.quantity}
                              </p>
                              <p className="font-semibold text-primary mt-2">
                                ₹{(item.price * item.quantity).toFixed(2)}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Pricing Breakdown */}
                    <div className="bg-light-bg dark:bg-dark-bg rounded-lg p-4 space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-light-text-secondary dark:text-dark-text-secondary">Subtotal</span>
                        <span className="text-light-text dark:text-dark-text font-medium">
                          ₹{(order.totalPrice || order.totalAmount || 0).toFixed(2)}
                        </span>
                      </div>
                      {(order.discountApplied || 0) > 0 && (
                        <div className="flex justify-between">
                          <span className="text-light-text-secondary dark:text-dark-text-secondary">Discount</span>
                          <span className="text-success font-medium">-₹{(order.discountApplied || 0).toFixed(2)}</span>
                        </div>
                      )}
                      <div className="border-t border-light-border dark:border-dark-border pt-2 mt-2 flex justify-between font-semibold">
                        <span className="text-light-text dark:text-dark-text">Total</span>
                        <span className="text-primary">₹{(order.finalPrice || order.totalAmount || 0).toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Shipping Address */}
                    <div>
                      <h3 className="font-semibold text-light-text dark:text-dark-text mb-2">Shipping Address</h3>
                      <p className="text-light-text dark:text-dark-text">
                        {order.shippingAddress?.name || 'John Doe'}
                      </p>
                      <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                        {order.shippingAddress?.street || '123 Main Street'}
                      </p>
                      <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                        {order.shippingAddress?.city || 'Guwahati'}, {order.shippingAddress?.state || 'Assam'}
                      </p>
                    </div>

                    {/* Timeline */}
                    {(order.status || order.orderStatus) !== 'cancelled' && (
                      <div>
                        <h3 className="font-semibold text-light-text dark:text-dark-text mb-4">Order Timeline</h3>
                        <div className="space-y-3">
                          {[
                            { label: 'Order Confirmed', completed: true, date: order.orderDate || order.createdAt },
                            {
                              label: 'Processing',
                              completed: ['shipped', 'delivered'].includes(order.status || order.orderStatus || ''),
                              date: undefined
                            },
                            {
                              label: 'Shipped',
                              completed: ['shipped', 'delivered'].includes(order.status || order.orderStatus || ''),
                              date: undefined
                            },
                            {
                              label: 'Delivered',
                              completed: (order.status || order.orderStatus) === 'delivered',
                              date: undefined
                            },
                          ].map((step, idx) => (
                            <div key={idx} className="flex gap-4">
                              <div className={`w-4 h-4 rounded-full mt-1 ${step.completed ? 'bg-success' : 'bg-light-border dark:bg-dark-border'}`} />
                              <div>
                                <p className={`font-medium ${step.completed ? 'text-success' : 'text-light-text-secondary dark:text-dark-text-secondary'}`}>
                                  {step.label}
                                </p>
                                {step.date && (
                                  <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary">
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
                    <div className="flex gap-3">
                      <Link to={`/orders/${order.id}`} className="flex-1">
                        <Button variant="secondary" className="w-full flex items-center justify-center gap-2">
                          <Eye size={18} />
                          View Details
                        </Button>
                      </Link>
                      {order.status === 'delivered' && (
                        <Button variant="secondary" className="flex-1">
                          <RotateCcw size={18} />
                          Return Item
                        </Button>
                      )}
                      <Button variant="secondary" className="flex-1">
                        <Download size={18} />
                        Invoice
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
