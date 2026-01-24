import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FiTrash2, FiPlus, FiMinus, FiShoppingCart, FiArrowRight, FiLock } from 'react-icons/fi';
import type { RootState } from '@/store';
import { removeFromCart, updateCartItem, clearCart } from '@/store/slices/cartSlice';
import { addToast } from '@/store/slices/toastSlice';
import { Button } from '@/components/common/Button';
import { ROUTES } from '@/constants';
import SEO from '@/components/common/SEO';

const Cart: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, totalItems, totalPrice } = useSelector((state: RootState) => state.cart);
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  
  const shippingCost = totalPrice > 0 ? (totalPrice > 500 ? 0 : 50) : 0;
  const tax = totalPrice * 0.18; // 18% GST
  const finalTotal = totalPrice + shippingCost + tax;

  const handleUpdateQuantity = (productId: string, currentQuantity: number, change: number) => {
    const newQuantity = currentQuantity + change;
    if (newQuantity < 1) {
      handleRemoveItem(productId);
      return;
    }
    if (newQuantity > 10) {
      dispatch(addToast({
        type: 'warning',
        message: 'Maximum quantity is 10',
      }));
      return;
    }
    dispatch(updateCartItem({ productId, quantity: newQuantity }));
  };

  const handleRemoveItem = (productId: string) => {
    dispatch(removeFromCart(productId));
    dispatch(addToast({
      type: 'success',
      message: 'Item removed from cart',
    }));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
    dispatch(addToast({
      type: 'success',
      message: 'Cart cleared',
    }));
  };

  const handleCheckout = () => {
    // ProtectedRoute will handle authentication check
    navigate(ROUTES.CHECKOUT);
  };

  if (items.length === 0) {
    return (
      <>
        <SEO 
          title="Shopping Cart"
          description="Your shopping cart is empty. Browse our products and add items to your cart."
        />
        <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
          <div className="text-center max-w-md">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
              <FiShoppingCart className="w-12 h-12 text-muted-foreground" />
            </div>
            <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
            <p className="text-muted-foreground mb-8">
              Looks like you haven't added any items to your cart yet. Start shopping to fill it up!
            </p>
            <Button
              onClick={() => navigate(ROUTES.PRODUCTS)}
              size="lg"
              className="gap-2"
            >
              Browse Products
              <FiArrowRight />
            </Button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <SEO 
        title="Shopping Cart"
        description={`You have ${totalItems} item${totalItems !== 1 ? 's' : ''} in your cart`}
      />
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Shopping Cart ({totalItems} items)</h1>
          {items.length > 0 && (
            <Button
              onClick={handleClearCart}
              variant="ghost"
              size="sm"
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <FiTrash2 className="w-4 h-4 mr-2" />
              Clear Cart
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.productId}
                className="bg-card border border-border rounded-lg p-4 flex gap-4"
              >
                {/* Product Image */}
                <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
                  <img
                    src={item.product.image || item.product.images[0] || 'https://via.placeholder.com/150'}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-lg mb-1 truncate">{item.product.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    ₹{(item.price || 0).toFixed(2)} each
                  </p>
                  
                  {/* Variants */}
                  {(item.selectedSize || item.selectedColor) && (
                    <div className="flex gap-3 text-sm mb-3">
                      {item.selectedSize && (
                        <span className="px-2 py-1 bg-muted rounded">
                          Size: {item.selectedSize}
                        </span>
                      )}
                      {item.selectedColor && (
                        <span className="px-2 py-1 bg-muted rounded">
                          Color: {item.selectedColor}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-border rounded-lg">
                      <button
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity, -1)}
                        className="p-2 hover:bg-muted transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <FiMinus className="w-4 h-4" />
                      </button>
                      <span className="px-4 font-medium min-w-[3rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity, 1)}
                        className="p-2 hover:bg-muted transition-colors"
                        aria-label="Increase quantity"
                      >
                        <FiPlus className="w-4 h-4" />
                      </button>
                    </div>

                    <Button
                      onClick={() => handleRemoveItem(item.productId)}
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <FiTrash2 className="w-4 h-4 mr-1" />
                      Remove
                    </Button>
                  </div>
                </div>

                {/* Item Total */}
                <div className="text-right">
                  <p className="font-bold text-lg">
                    ₹{((item.price || 0) * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-lg p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal ({totalItems} items)</span>
                  <span className="font-medium">₹{(totalPrice || 0).toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium">
                    {shippingCost === 0 ? (
                      <span className="text-green-600 dark:text-green-400">FREE</span>
                    ) : (
                      `₹${(shippingCost || 0).toFixed(2)}`
                    )}
                  </span>
                </div>

                {totalPrice < 500 && totalPrice > 0 && (
                  <p className="text-xs text-muted-foreground">
                    Add ₹{(500 - (totalPrice || 0)).toFixed(2)} more for free shipping!
                  </p>
                )}
                
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax (GST 18%)</span>
                  <span className="font-medium">₹{(tax || 0).toFixed(2)}</span>
                </div>
                
                <div className="border-t border-border pt-3 mt-3">
                  <div className="flex justify-between">
                    <span className="font-bold text-lg">Total</span>
                    <span className="font-bold text-lg text-primary">
                      ₹{(finalTotal || 0).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleCheckout}
                size="lg"
                className="w-full gap-2"
              >
                {!isAuthenticated && <FiLock className="w-5 h-5" />}
                Proceed to Checkout
                <FiArrowRight />
              </Button>

              {!isAuthenticated && (
                <p className="text-xs text-center text-muted-foreground mt-2">
                  You'll be asked to login to complete your purchase
                </p>
              )}

              <Button
                onClick={() => navigate(ROUTES.PRODUCTS)}
                variant="outline"
                size="lg"
                className="w-full mt-3"
              >
                Continue Shopping
              </Button>

              {/* Trust Badges */}
              <div className="mt-6 pt-6 border-t border-border">
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-green-500" />
                    <span>Secure checkout</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-green-500" />
                    <span>Free returns within 30 days</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-green-500" />
                    <span>Customer support available</span>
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

export default Cart;
