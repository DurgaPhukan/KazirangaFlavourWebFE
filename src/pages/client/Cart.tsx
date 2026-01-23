import React, { useState } from 'react';
import Header from '@/layout/Header';
import Footer from '@/layout/Footer';
import { dummyProducts } from '@/constants/dummyData';
import { FiArrowLeft, FiShoppingCart } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { Button } from '@/components/common';
import CartItem from '@/components/client/CartItem';

const Cart: React.FC = () => {
  const [cartItems, setCartItems] = useState([
    { id: '1', productId: '1', product: dummyProducts[0], quantity: 2, price: dummyProducts[0].price },
    { id: '2', productId: '3', product: dummyProducts[2], quantity: 1, price: dummyProducts[2].price },
  ]);

  const handleQuantityChange = (itemId: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const handleRemove = (itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = Math.round(subtotal * 0.1); // 10% discount
  const tax = Math.round(subtotal * 0.05); // 5% tax
  const total = subtotal - discount + tax;

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center py-20">
            <FiShoppingCart className="w-16 h-16 text-text-secondary mx-auto mb-4 opacity-50" />
            <h2 className="text-2xl font-bold text-on-surface mb-2">Your cart is empty</h2>
            <p className="text-text-secondary mb-6">
              Add some products to get started!
            </p>
            <Link to="/products">
              <Button>Continue Shopping</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Link
            to="/products"
            className="flex items-center gap-2 text-primary hover:text-primary-dark mb-6 font-medium"
          >
            <FiArrowLeft className="w-5 h-5" />
            Continue Shopping
          </Link>

          <h1 className="text-3xl font-bold text-on-surface mb-8">Shopping Cart</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 bg-surface rounded-lg p-6 dark:bg-dark-surface dark:border dark:border-dark-border">
              <h2 className="text-xl font-semibold text-on-surface mb-6">
                {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in cart
              </h2>

              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onQuantityChange={(qty) => handleQuantityChange(item.id, qty)}
                  onRemove={() => handleRemove(item.id)}
                />
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-surface rounded-lg p-6 dark:bg-dark-surface dark:border dark:border-dark-border h-fit">
              <h3 className="text-lg font-semibold text-on-surface mb-6">Order Summary</h3>

              <div className="space-y-4 mb-6 pb-6 border-b border-border dark:border-dark-border">
                <div className="flex justify-between text-on-surface">
                  <span>Subtotal</span>
                  <span className="font-medium">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-success">
                  <span>Discount (10%)</span>
                  <span className="font-medium">-₹{discount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-on-surface">
                  <span>Shipping</span>
                  <span className="font-medium">Free</span>
                </div>
                <div className="flex justify-between text-on-surface">
                  <span>Tax (5%)</span>
                  <span className="font-medium">₹{tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between text-xl font-bold text-on-surface mb-6">
                <span>Total</span>
                <span className="text-primary">₹{total.toFixed(2)}</span>
              </div>

              <Button className="w-full mb-3">Proceed to Checkout</Button>
              <Button variant="outline" className="w-full">
                Continue Shopping
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Cart;
