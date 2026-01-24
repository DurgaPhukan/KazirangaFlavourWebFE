import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FiCreditCard, FiTruck, FiPackage, FiCheck, FiArrowLeft } from 'react-icons/fi';
import type { RootState } from '@/store';
import { clearCart } from '@/store/slices/cartSlice';
import { addToast } from '@/store/slices/toastSlice';
import { Button } from '@/components/common/Button';
import { ROUTES } from '@/constants';
import SEO from '@/components/common/SEO';
import { ordersApi } from '@/services/api/ordersApi';
import { AddressSelector } from '@/components/client';
import type { Address } from '@/types';

interface ShippingAddress {
  name: string;
  phoneNumber: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  landmark?: string;
  country?: string;
}

const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, totalItems, totalPrice } = useSelector((state: RootState) => state.cart);
  const { user, token } = useSelector((state: RootState) => state.auth);
  const isAuthenticated = !!token && !!user;
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress | null>(null);

  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card' | 'upi'>('cod');

  const shippingCost = totalPrice > 500 ? 0 : 50;
  const tax = totalPrice * 0.18; // 18% GST
  const finalTotal = totalPrice + shippingCost + tax;

  // Redirect if cart is empty
  React.useEffect(() => {
    if (items.length === 0) {
      navigate(ROUTES.CART);
    }
  }, [items.length, navigate]);

  const handleAddressSelect = (address: Address) => {
    setSelectedAddress(address);
    setShippingAddress({
      name: address.name,
      phoneNumber: address.phoneNumber,
      addressLine1: address.addressLine1,
      addressLine2: address.addressLine2 || '',
      city: address.city,
      state: address.state,
      postalCode: address.postalCode,
      landmark: address.landmark,
      country: address.country || 'India',
    });
  };

  const handleContinueToPayment = () => {
    if (!shippingAddress || !selectedAddress) {
      dispatch(addToast({
        type: 'error',
        message: 'Please select a delivery address',
      }));
      return;
    }
    setCurrentStep(2);
  };

  const handlePlaceOrder = async () => {
    if (!shippingAddress || !selectedAddress) {
      dispatch(addToast({
        type: 'error',
        message: 'Please select a delivery address',
      }));
      setCurrentStep(1);
      return;
    }

    if (!paymentMethod) {
      dispatch(addToast({
        type: 'error',
        message: 'Please select a payment method',
      }));
      return;
    }

    setIsProcessing(true);
    
    try {
      // Map cart items to order items
      const orderItems = items.map(item => {
        console.log('Cart item:', item); // Debug log
        const productId = item.product?._id || item.product?.id || item.productId;
        if (!productId) {
          throw new Error('Invalid product ID in cart');
        }
        return {
          productId,
          quantity: item.quantity,
          price: item.price,
        };
      });

      const orderData: any = {
        items: orderItems,
        shippingAddressId: selectedAddress?.id, // Send address ID for backend reference
        shippingAddress: {
          name: shippingAddress.name,
          phoneNumber: shippingAddress.phoneNumber,
          addressLine1: shippingAddress.addressLine1,
          city: shippingAddress.city,
          state: shippingAddress.state,
          postalCode: shippingAddress.postalCode,
        },
        paymentMethod,
      };

      // Add optional fields only if they have values
      if (shippingAddress.addressLine2) {
        orderData.shippingAddress.addressLine2 = shippingAddress.addressLine2;
      }
      if (shippingAddress.landmark) {
        orderData.shippingAddress.landmark = shippingAddress.landmark;
      }
      if (shippingAddress.country) {
        orderData.shippingAddress.country = shippingAddress.country;
      }

      console.log('Order Data:', orderData); // Debug log
      const order = await ordersApi.createOrder(orderData);
      
      dispatch(clearCart());
      dispatch(addToast({
        type: 'success',
        message: 'Order placed successfully!',
      }));
      
      // Navigate to order confirmation or orders list
      navigate(ROUTES.ORDERS);
    } catch (error: any) {
      console.error('Order creation error:', error);
      console.error('Error response:', error.response?.data);
      dispatch(addToast({
        type: 'error',
        message: error.response?.data?.message || error.message || 'Failed to place order. Please try again.',
      }));
    } finally {
      setIsProcessing(false);
    }
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <>
      <SEO 
        title="Checkout"
        description="Complete your purchase securely"
      />
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <Button
            onClick={() => navigate(ROUTES.CART)}
            variant="ghost"
            size="sm"
            className="mb-4 hover:bg-muted"
          >
            <FiArrowLeft className="w-4 h-4 mr-2" />
            Back to Cart
          </Button>
          <h1 className="text-3xl md:text-4xl font-bold">Secure Checkout</h1>
          <p className="text-muted-foreground mt-2">Complete your order in simple steps</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-10">
          <div className="flex items-center justify-center gap-4 max-w-md mx-auto">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                currentStep >= 1 ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30' : 'bg-muted text-muted-foreground'
              }`}>
                {currentStep > 1 ? <FiCheck className="w-5 h-5" /> : '1'}
              </div>
              <span className={`hidden sm:block ${currentStep >= 1 ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}>
                Address
              </span>
            </div>
            
            <div className={`w-16 sm:w-24 h-1 rounded ${currentStep >= 2 ? 'bg-primary' : 'bg-border'}`} />
            
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                currentStep >= 2 ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30' : 'bg-muted text-muted-foreground'
              }`}>
                {currentStep > 2 ? <FiCheck className="w-5 h-5" /> : '2'}
              </div>
              <span className={`hidden sm:block ${currentStep >= 2 ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}>
                Payment
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: Shipping Address */}
            {currentStep === 1 && (
              <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                <AddressSelector
                  selectedAddressId={selectedAddress?.id}
                  onSelectAddress={handleAddressSelect}
                  title="Select Delivery Address"
                />

                <div className="mt-8 flex justify-end">
                  <Button
                    onClick={handleContinueToPayment}
                    disabled={!shippingAddress}
                    size="lg"
                    className="min-w-[200px]"
                  >
                    Continue to Payment
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Payment Method */}
            {currentStep === 2 && (
              <div className="space-y-6">
                {/* Shipping Address Summary */}
                <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <FiTruck className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="text-lg font-bold">Delivery Address</h3>
                    </div>
                    <Button
                      onClick={() => setCurrentStep(1)}
                      variant="ghost"
                      size="sm"
                    >
                      Change
                    </Button>
                  </div>
                  {shippingAddress && (
                    <div className="text-sm text-muted-foreground">
                      <p className="font-medium text-foreground">{shippingAddress.name}</p>
                      <p>{shippingAddress.addressLine1}</p>
                      {shippingAddress.addressLine2 && <p>{shippingAddress.addressLine2}</p>}
                      {shippingAddress.landmark && <p>Landmark: {shippingAddress.landmark}</p>}
                      <p>{shippingAddress.city}, {shippingAddress.state} - {shippingAddress.postalCode}</p>
                      <p className="mt-2">Phone: {shippingAddress.phoneNumber}</p>
                    </div>
                  )}
                </div>

                {/* Payment Method */}
                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <FiCreditCard className="w-6 h-6 text-primary" />
                    <h2 className="text-xl font-bold">Payment Method</h2>
                  </div>

                  <div className="space-y-3">
                    {/* Cash on Delivery */}
                    <label className="flex items-center gap-4 p-4 border border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="w-4 h-4"
                      />
                      <div className="flex-1">
                        <p className="font-medium">Cash on Delivery</p>
                        <p className="text-sm text-muted-foreground">Pay when you receive</p>
                      </div>
                      <FiPackage className="w-5 h-5 text-muted-foreground" />
                    </label>

                    {/* Card Payment */}
                    <label className="flex items-center gap-4 p-4 border border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={paymentMethod === 'card'}
                        onChange={() => setPaymentMethod('card')}
                        className="w-4 h-4"
                      />
                      <div className="flex-1">
                        <p className="font-medium">Credit/Debit Card</p>
                        <p className="text-sm text-muted-foreground">Secure payment via card</p>
                      </div>
                      <FiCreditCard className="w-5 h-5 text-muted-foreground" />
                    </label>

                    {/* UPI */}
                    <label className="flex items-center gap-4 p-4 border border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="upi"
                        checked={paymentMethod === 'upi'}
                        onChange={() => setPaymentMethod('upi')}
                        className="w-4 h-4"
                      />
                      <div className="flex-1">
                        <p className="font-medium">UPI</p>
                        <p className="text-sm text-muted-foreground">Pay via UPI apps</p>
                      </div>
                      <span className="text-xs font-bold text-muted-foreground">UPI</span>
                    </label>
                  </div>

                  <div className="mt-6 flex gap-3">
                    <Button
                      onClick={() => setCurrentStep(1)}
                      variant="outline"
                      size="lg"
                      className="flex-1"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={handlePlaceOrder}
                      size="lg"
                      className="flex-1"
                      disabled={isProcessing}
                    >
                      {isProcessing ? 'Processing...' : `Place Order - ₹${finalTotal.toFixed(2)}`}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-lg p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>
              
              {/* Items */}
              <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.productId} className="flex gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      <img
                        src={item.product.image || item.product.images[0] || 'https://via.placeholder.com/150'}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      <p className="text-sm font-medium">₹{(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Totals */}
              <div className="space-y-3 mb-6 pt-6 border-t border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal ({totalItems} items)</span>
                  <span className="font-medium">₹{totalPrice.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium">
                    {shippingCost === 0 ? (
                      <span className="text-green-600 dark:text-green-400">FREE</span>
                    ) : (
                      `₹${shippingCost.toFixed(2)}`
                    )}
                  </span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax (GST 18%)</span>
                  <span className="font-medium">₹{tax.toFixed(2)}</span>
                </div>
                
                <div className="border-t border-border pt-3 mt-3">
                  <div className="flex justify-between">
                    <span className="font-bold text-lg">Total</span>
                    <span className="font-bold text-lg text-primary">
                      ₹{finalTotal.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 border-t border-border">
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <FiCheck className="w-4 h-4 text-green-500" />
                    <span>Secure checkout</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiCheck className="w-4 h-4 text-green-500" />
                    <span>Free returns within 30 days</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiCheck className="w-4 h-4 text-green-500" />
                    <span>24/7 customer support</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Checkout;
