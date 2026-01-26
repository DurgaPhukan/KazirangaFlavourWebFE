import React, { useState, useMemo, useCallback } from 'react';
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
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress | null>(null);

  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card' | 'upi'>('cod');

  const { shippingCost, tax, finalTotal } = useMemo(() => {
    const shipping = totalPrice > 500 ? 0 : 50;
    const calculatedTax = totalPrice * 0.18; // 18% GST
    const total = totalPrice + shipping + calculatedTax;
    return { shippingCost: shipping, tax: calculatedTax, finalTotal: total };
  }, [totalPrice]);

  // Redirect if cart is empty
  React.useEffect(() => {
    if (items.length === 0) {
      navigate(ROUTES.CART);
    }
  }, [items.length, navigate]);

  const handleAddressSelect = useCallback((address: Address) => {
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
  }, []);

  const handleContinueToPayment = useCallback(() => {
    if (!shippingAddress || !selectedAddress) {
      dispatch(addToast({
        type: 'error',
        message: 'Please select a delivery address',
      }));
      return;
    }
    setCurrentStep(2);
  }, [dispatch, shippingAddress, selectedAddress]);

  const handlePlaceOrder = useCallback(async () => {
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
        const productId = item.product?.id || item.productId || (item.product as any)?._id;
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
        message: `Order #${order?.orderId || order?.id || ''} placed successfully!`,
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
  }, [items, shippingAddress, selectedAddress, paymentMethod, dispatch, navigate]);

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
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {/* Step 1: Shipping Address */}
            {currentStep === 1 && (
              <div className="bg-card dark:bg-card border border-border rounded-xl p-4 sm:p-6 shadow-sm">
                <AddressSelector
                  selectedAddressId={selectedAddress?.id}
                  onSelectAddress={handleAddressSelect}
                  title="Select Delivery Address"
                />

                <div className="mt-6 sm:mt-8 flex justify-end">
                  <Button
                    onClick={handleContinueToPayment}
                    disabled={!shippingAddress}
                    size="lg"
                    className="w-full sm:w-auto sm:min-w-[200px] h-12 sm:h-auto touch-manipulation"
                  >
                    Continue to Payment
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Payment Method */}
            {currentStep === 2 && (
              <div className="space-y-4 sm:space-y-6">
                {/* Shipping Address Summary */}
                <div className="bg-card dark:bg-card border border-border rounded-xl p-4 sm:p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4 gap-3">
                    <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <FiTruck className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-foreground">Delivery Address</h3>
                    </div>
                    <Button
                      onClick={() => setCurrentStep(1)}
                      variant="ghost"
                      size="sm"
                      className="flex-shrink-0 touch-manipulation"
                    >
                      Change
                    </Button>
                  </div>
                  {shippingAddress && (
                    <div className="text-xs sm:text-sm text-muted-foreground">
                      <p className="font-medium text-sm sm:text-base text-foreground">{shippingAddress.name}</p>
                      <p>{shippingAddress.addressLine1}</p>
                      {shippingAddress.addressLine2 && <p>{shippingAddress.addressLine2}</p>}
                      {shippingAddress.landmark && <p>Landmark: {shippingAddress.landmark}</p>}
                      <p>{shippingAddress.city}, {shippingAddress.state} - {shippingAddress.postalCode}</p>
                      <p className="mt-2">Phone: {shippingAddress.phoneNumber}</p>
                    </div>
                  )}
                </div>

                {/* Payment Method */}
                <div className="bg-card dark:bg-card border border-border rounded-lg p-4 sm:p-6">
                  <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                    <FiCreditCard className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                    <h2 className="text-lg sm:text-xl font-bold text-foreground">Payment Method</h2>
                  </div>

                  <div className="space-y-2 sm:space-y-3">
                    {/* Cash on Delivery */}
                    <label className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 border border-border rounded-lg cursor-pointer hover:bg-muted/50 dark:hover:bg-muted/20 transition-colors touch-manipulation">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="w-4 h-4 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm sm:text-base text-foreground">Cash on Delivery</p>
                        <p className="text-xs sm:text-sm text-muted-foreground">Pay when you receive</p>
                      </div>
                      <FiPackage className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground flex-shrink-0" />
                    </label>

                    {/* Card Payment */}
                    <label className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 border border-border rounded-lg cursor-pointer hover:bg-muted/50 dark:hover:bg-muted/20 transition-colors touch-manipulation">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={paymentMethod === 'card'}
                        onChange={() => setPaymentMethod('card')}
                        className="w-4 h-4 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm sm:text-base text-foreground">Credit/Debit Card</p>
                        <p className="text-xs sm:text-sm text-muted-foreground">Secure payment via card</p>
                      </div>
                      <FiCreditCard className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground flex-shrink-0" />
                    </label>

                    {/* UPI */}
                    <label className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 border border-border rounded-lg cursor-pointer hover:bg-muted/50 dark:hover:bg-muted/20 transition-colors touch-manipulation">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="upi"
                        checked={paymentMethod === 'upi'}
                        onChange={() => setPaymentMethod('upi')}
                        className="w-4 h-4 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm sm:text-base text-foreground">UPI</p>
                        <p className="text-xs sm:text-sm text-muted-foreground">Pay via UPI apps</p>
                      </div>
                      <span className="text-xs font-bold text-muted-foreground flex-shrink-0">UPI</span>
                    </label>
                  </div>

                  <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row gap-2 sm:gap-3">
                    <Button
                      onClick={() => setCurrentStep(1)}
                      variant="outline"
                      size="lg"
                      className="flex-1 h-12 sm:h-auto touch-manipulation"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={handlePlaceOrder}
                      size="lg"
                      className="flex-1 h-12 sm:h-auto touch-manipulation"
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
            <div className="bg-card dark:bg-card border border-border dark:border-border/50 rounded-lg p-4 sm:p-6 lg:sticky lg:top-24">
              <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-foreground">Order Summary</h2>
              
              {/* Items */}
              <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6 max-h-48 sm:max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.productId} className="flex gap-2 sm:gap-3">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg overflow-hidden bg-muted dark:bg-muted/20 flex-shrink-0">
                      <img
                        src={item.product.image || item.product.images[0] || 'https://via.placeholder.com/150'}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-xs sm:text-sm truncate text-foreground">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      <p className="text-xs sm:text-sm font-medium text-foreground">₹{(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Totals */}
              <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6 pt-4 sm:pt-6 border-t border-border dark:border-border/50">
                <div className="flex justify-between text-xs sm:text-sm">
                  <span className="text-muted-foreground">Subtotal ({totalItems} items)</span>
                  <span className="font-medium text-foreground">₹{totalPrice.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-xs sm:text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium">
                    {shippingCost === 0 ? (
                      <span className="text-green-600 dark:text-green-400 font-semibold">FREE</span>
                    ) : (
                      <span className="text-foreground">{`₹${shippingCost.toFixed(2)}`}</span>
                    )}
                  </span>
                </div>
                
                <div className="flex justify-between text-xs sm:text-sm">
                  <span className="text-muted-foreground">Tax (GST 18%)</span>
                  <span className="font-medium text-foreground">₹{tax.toFixed(2)}</span>
                </div>
                
                <div className="border-t border-border dark:border-border/50 pt-2 sm:pt-3 mt-2 sm:mt-3">
                  <div className="flex justify-between">
                    <span className="font-bold text-base sm:text-lg text-foreground">Total</span>
                    <span className="font-bold text-base sm:text-lg text-primary">
                      ₹{finalTotal.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="pt-4 sm:pt-6 border-t border-border dark:border-border/50">
                <div className="space-y-1.5 sm:space-y-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <FiCheck className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 dark:text-green-400 flex-shrink-0" />
                    <span>Secure checkout</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiCheck className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 dark:text-green-400 flex-shrink-0" />
                    <span>Free returns within 30 days</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiCheck className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 dark:text-green-400 flex-shrink-0" />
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
