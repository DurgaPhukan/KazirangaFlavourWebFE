import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, MapPin, CreditCard, Truck, Lock } from 'lucide-react';
import Header from '@/layout/Header';
import Footer from '@/layout/Footer';
import { Button, Input } from '@/components/common';

type CheckoutStep = 'address' | 'payment' | 'summary';

interface Address {
  name: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export default function Checkout() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('address');
  const [selectedAddress, setSelectedAddress] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);

  const [addresses] = useState<Address[]>([
    {
      name: 'John Doe',
      phone: '+91 9876543210',
      street: '123 Main Street, Apartment 4B',
      city: 'Guwahati',
      state: 'Assam',
      pincode: '781001',
      isDefault: true,
    },
    {
      name: 'John Doe',
      phone: '+91 9876543210',
      street: '456 Park Avenue',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001',
      isDefault: false,
    },
  ]);

  const cartItems = [
    {
      id: '1',
      name: 'Premium Assam Black Tea',
      price: 450,
      quantity: 2,
      image: 'https://via.placeholder.com/80',
    },
    {
      id: '2',
      name: 'Kasturi Masala Mix',
      price: 280,
      quantity: 1,
      image: 'https://via.placeholder.com/80',
    },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal * 0.1;
  const shipping = 50;
  const tax = (subtotal - discount + shipping) * 0.05;
  const total = subtotal - discount + shipping + tax;

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    navigate('/order-success');
  };

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-primary hover:text-primary-dark mb-8 transition-colors"
        >
          <ChevronLeft size={20} />
          Back to Cart
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            {/* Step Indicator */}
            <div className="flex gap-4 mb-8">
              {(['address', 'payment', 'summary'] as const).map((step, idx) => (
                <div key={step} className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentStep(step)}
                    className={`w-10 h-10 rounded-full font-semibold flex items-center justify-center transition-colors ${
                      currentStep === step
                        ? 'bg-primary text-white'
                        : ['address', 'payment'].includes(currentStep) && ['address', 'payment'].indexOf(step) < ['address', 'payment'].indexOf(currentStep)
                        ? 'bg-success text-white'
                        : 'bg-light-surface dark:bg-dark-surface text-light-text dark:text-dark-text'
                    }`}
                  >
                    {idx + 1}
                  </button>
                  <span className="hidden sm:inline font-medium text-light-text dark:text-dark-text capitalize">
                    {step === 'address' ? 'Shipping' : step}
                  </span>
                  {idx < 2 && <div className="h-1 w-8 bg-light-border dark:bg-dark-border mx-2" />}
                </div>
              ))}
            </div>

            {/* Address Step */}
            {currentStep === 'address' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-light-text dark:text-dark-text mb-6 flex items-center gap-2">
                    <MapPin size={24} />
                    Shipping Address
                  </h2>

                  {addresses.map((address, idx) => (
                    <label
                      key={idx}
                      className={`block p-4 border-2 rounded-lg cursor-pointer transition-all mb-4 ${
                        selectedAddress === idx
                          ? 'border-primary bg-primary bg-opacity-5'
                          : 'border-light-border dark:border-dark-border hover:border-primary'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          checked={selectedAddress === idx}
                          onChange={() => setSelectedAddress(idx)}
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <p className="font-semibold text-light-text dark:text-dark-text">{address.name}</p>
                          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">
                            {address.street}
                          </p>
                          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                            {address.city}, {address.state} {address.pincode}
                          </p>
                          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">
                            {address.phone}
                          </p>
                          {address.isDefault && (
                            <span className="inline-block mt-2 text-xs bg-success bg-opacity-20 text-success px-2 py-1 rounded">
                              Default Address
                            </span>
                          )}
                        </div>
                      </div>
                    </label>
                  ))}

                  <button className="text-primary hover:text-primary-dark font-medium mt-4">
                    + Add New Address
                  </button>
                </div>

                <Button
                  onClick={() => setCurrentStep('payment')}
                  className="w-full"
                >
                  Continue to Payment
                </Button>
              </div>
            )}

            {/* Payment Step */}
            {currentStep === 'payment' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-light-text dark:text-dark-text mb-6 flex items-center gap-2">
                    <CreditCard size={24} />
                    Payment Method
                  </h2>

                  <div className="space-y-3">
                    {[
                      { id: 'card', label: 'Credit/Debit Card', icon: '💳' },
                      { id: 'upi', label: 'UPI', icon: '📱' },
                      { id: 'wallet', label: 'Digital Wallet', icon: '👛' },
                      { id: 'netbanking', label: 'Net Banking', icon: '🏦' },
                      { id: 'cod', label: 'Cash on Delivery', icon: '💵' },
                    ].map(method => (
                      <label
                        key={method.id}
                        className={`block p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          paymentMethod === method.id
                            ? 'border-primary bg-primary bg-opacity-5'
                            : 'border-light-border dark:border-dark-border hover:border-primary'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            checked={paymentMethod === method.id}
                            onChange={() => setPaymentMethod(method.id)}
                          />
                          <span className="text-2xl">{method.icon}</span>
                          <span className="font-medium text-light-text dark:text-dark-text">{method.label}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-4 bg-light-surface dark:bg-dark-surface p-6 rounded-lg">
                    <Input
                      label="Cardholder Name"
                      placeholder="John Doe"
                    />
                    <Input
                      label="Card Number"
                      placeholder="1234 5678 9012 3456"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Expiry Date"
                        placeholder="MM/YY"
                      />
                      <Input
                        label="CVV"
                        placeholder="123"
                        type="password"
                      />
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <Button
                    variant="secondary"
                    onClick={() => setCurrentStep('address')}
                    className="flex-1"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={() => setCurrentStep('summary')}
                    className="flex-1"
                  >
                    Review Order
                  </Button>
                </div>
              </div>
            )}

            {/* Summary Step */}
            {currentStep === 'summary' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-light-text dark:text-dark-text mb-6">Order Summary</h2>

                  <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 mb-6">
                    <h3 className="font-semibold text-light-text dark:text-dark-text mb-4">Shipping Address</h3>
                    <p className="text-light-text dark:text-dark-text">
                      {addresses[selectedAddress].name}
                    </p>
                    <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm">
                      {addresses[selectedAddress].street}
                    </p>
                    <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm">
                      {addresses[selectedAddress].city}, {addresses[selectedAddress].state}{' '}
                      {addresses[selectedAddress].pincode}
                    </p>
                  </div>

                  <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6">
                    <h3 className="font-semibold text-light-text dark:text-dark-text mb-4">Payment Method</h3>
                    <p className="text-light-text dark:text-dark-text capitalize">
                      {paymentMethod === 'card'
                        ? 'Credit/Debit Card'
                        : paymentMethod === 'upi'
                        ? 'UPI'
                        : paymentMethod === 'wallet'
                        ? 'Digital Wallet'
                        : paymentMethod === 'netbanking'
                        ? 'Net Banking'
                        : 'Cash on Delivery'}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="secondary"
                    onClick={() => setCurrentStep('payment')}
                    className="flex-1"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handlePlaceOrder}
                    loading={isProcessing}
                    className="flex-1"
                  >
                    <Lock size={18} />
                    {isProcessing ? 'Processing...' : 'Place Order'}
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 sticky top-20">
              <h3 className="text-lg font-bold text-light-text dark:text-dark-text mb-6">Order Details</h3>

              <div className="space-y-4 mb-6 pb-6 border-b border-light-border dark:border-dark-border">
                {cartItems.map(item => (
                  <div key={item.id} className="flex gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-light-text dark:text-dark-text text-sm line-clamp-2">
                        {item.name}
                      </p>
                      <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mt-1">
                        Qty: {item.quantity}
                      </p>
                      <p className="font-semibold text-light-text dark:text-dark-text text-sm mt-1">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-light-text-secondary dark:text-dark-text-secondary">Subtotal</span>
                  <span className="text-light-text dark:text-dark-text font-medium">
                    ₹{subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-light-text-secondary dark:text-dark-text-secondary">Discount (10%)</span>
                  <span className="text-success font-medium">-₹{discount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-light-text-secondary dark:text-dark-text-secondary">Shipping</span>
                  <span className="text-light-text dark:text-dark-text font-medium">
                    ₹{shipping.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-light-text-secondary dark:text-dark-text-secondary">Tax (5%)</span>
                  <span className="text-light-text dark:text-dark-text font-medium">
                    ₹{tax.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-light-border dark:border-dark-border">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-light-text dark:text-dark-text">Total</span>
                  <span className="text-2xl font-bold text-primary">₹{total.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-2 text-xs text-light-text-secondary dark:text-dark-text-secondary bg-info bg-opacity-10 p-3 rounded">
                <Truck size={16} className="flex-shrink-0 mt-0.5" />
                <span>Your order will arrive in 3-5 business days</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
