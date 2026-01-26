import React, { useMemo, useCallback } from 'react';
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
  
  // Memoize expensive calculations
  const { shippingCost, tax, finalTotal } = useMemo(() => {
    const shipping = totalPrice > 0 ? (totalPrice > 500 ? 0 : 50) : 0;
    const calculatedTax = totalPrice * 0.18; // 18% GST
    const total = totalPrice + shipping + calculatedTax;
    return { shippingCost: shipping, tax: calculatedTax, finalTotal: total };
  }, [totalPrice]);

  const handleUpdateQuantity = useCallback((productId: string, currentQuantity: number, change: number) => {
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
  }, [dispatch]);

  const handleRemoveItem = useCallback((productId: string) => {
    dispatch(removeFromCart(productId));
    dispatch(addToast({
      type: 'success',
      message: 'Item removed from cart',
    }));
  }, [dispatch]);

  const handleClearCart = useCallback(() => {
    dispatch(clearCart());
    dispatch(addToast({
      type: 'success',
      message: 'Cart cleared',
    }));
  }, [dispatch]);

  const handleCheckout = useCallback(() => {
    // ProtectedRoute will handle authentication check
    navigate(ROUTES.CHECKOUT);
  }, [navigate]);

  if (items.length === 0) {
    return (
      <>
        <SEO 
          title="Shopping Cart"
          description="Your shopping cart is empty. Browse our products and add items to your cart."
        />
        <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-12">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6 rounded-full bg-muted dark:bg-muted/30 flex items-center justify-center">
              <FiShoppingCart className="w-10 h-10 sm:w-12 sm:h-12 text-muted-foreground" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-foreground">Your Cart is Empty</h1>
            <p className="text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8">
              Looks like you haven't added any items to your cart yet. Start shopping to fill it up!
            </p>
            <Button
              onClick={() => navigate(ROUTES.PRODUCTS)}
              size="lg"
              className="gap-2 w-full sm:w-auto"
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
      <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 max-w-7xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Shopping Cart ({totalItems} items)</h1>
          {items.length > 0 && (
            <Button
              onClick={handleClearCart}
              variant="ghost"
              size="sm"
              className="text-destructive hover:text-destructive hover:bg-destructive/10 touch-manipulation"
            >
              <FiTrash2 className="w-4 h-4 mr-2" />
              Clear Cart
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-3 sm:space-y-4">
            {items.map((item) => (
              <div
                key={item.productId}
                className="bg-card border border-border rounded-lg p-3 sm:p-4 flex flex-col xs:flex-row gap-3 sm:gap-4"
              >
                {/* Product Image */}
                <div className="w-full xs:w-20 sm:w-24 h-20 sm:h-24 flex-shrink-0 rounded-lg overflow-hidden bg-muted dark:bg-muted/30">
                  <img
                    src={item.product.image || item.product.images[0] || 'https://via.placeholder.com/150'}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-base sm:text-lg mb-1 text-foreground line-clamp-2">{item.product.name}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-2">
                    ₹{(item.price || 0).toFixed(2)} each
                  </p>
                  
                  {/* Variants */}
                  {(item.selectedSize || item.selectedColor) && (
                    <div className="flex flex-wrap gap-2 text-xs sm:text-sm mb-3">
                      {item.selectedSize && (
                        <span className="px-2 py-1 bg-muted dark:bg-muted/50 rounded text-foreground">
                          Size: {item.selectedSize}
                        </span>
                      )}
                      {item.selectedColor && (
                        <span className="px-2 py-1 bg-muted dark:bg-muted/50 rounded text-foreground">
                          Color: {item.selectedColor}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Quantity Controls & Remove */}
                  <div className="flex items-center justify-between gap-3 sm:gap-4">
                    <div className="flex items-center border border-border rounded-lg">
                      <button
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity, -1)}
                        className="p-1.5 sm:p-2 hover:bg-muted dark:hover:bg-muted/30 transition-colors touch-manipulation"
                        aria-label="Decrease quantity"
                      >
                        <FiMinus className="w-3 h-3 sm:w-4 sm:h-4" />
                      </button>
                      <span className="px-3 sm:px-4 font-medium min-w-[2.5rem] sm:min-w-[3rem] text-center text-sm sm:text-base">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity, 1)}
                        className="p-1.5 sm:p-2 hover:bg-muted dark:hover:bg-muted/30 transition-colors touch-manipulation"
                        aria-label="Increase quantity"
                      >
                        <FiPlus className="w-3 h-3 sm:w-4 sm:h-4" />
                      </button>
                    </div>

                    {/* Item Total - Mobile */}
                    <div className="xs:hidden text-right">
                      <p className="font-bold text-base text-primary">
                        ₹{((item.price || 0) * item.quantity).toFixed(2)}
                      </p>
                    </div>

                    <Button
                      onClick={() => handleRemoveItem(item.productId)}
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:text-destructive hover:bg-destructive/10 px-2 sm:px-3 touch-manipulation"
                    >
                      <FiTrash2 className="w-4 h-4 sm:mr-1" />
                      <span className="hidden sm:inline">Remove</span>
                    </Button>
                  </div>
                </div>

                {/* Item Total - Desktop */}
                <div className="hidden xs:block text-right flex-shrink-0">
                  <p className="font-bold text-base sm:text-lg text-primary">
                    ₹{((item.price || 0) * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-lg p-4 sm:p-6 lg:sticky lg:top-24">
              <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-foreground">Order Summary</h2>
              
              <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal ({totalItems} items)</span>
                  <span className="font-medium text-foreground">₹{(totalPrice || 0).toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium text-foreground">
                    {shippingCost === 0 ? (
                      <span className="text-green-600 dark:text-green-400 font-semibold">FREE</span>
                    ) : (
                      `₹${(shippingCost || 0).toFixed(2)}`
                    )}
                  </span>
                </div>

                {totalPrice < 500 && totalPrice > 0 && (
                  <p className="text-xs text-muted-foreground bg-muted/50 dark:bg-muted/20 p-2 rounded">
                    Add ₹{(500 - (totalPrice || 0)).toFixed(2)} more for free shipping!
                  </p>
                )}
                
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax (GST 18%)</span>
                  <span className="font-medium text-foreground">₹{(tax || 0).toFixed(2)}</span>
                </div>
                
                <div className="border-t border-border pt-2 sm:pt-3 mt-2 sm:mt-3">
                  <div className="flex justify-between">
                    <span className="font-bold text-base sm:text-lg text-foreground">Total</span>
                    <span className="font-bold text-lg sm:text-xl text-primary">
                      ₹{(finalTotal || 0).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleCheckout}
                size="lg"
                className="w-full gap-2 h-12 sm:h-auto touch-manipulation"
              >
                {!isAuthenticated && <FiLock className="w-4 h-4 sm:w-5 sm:h-5" />}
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
                className="w-full mt-3 h-12 sm:h-auto touch-manipulation"
              >
                Continue Shopping
              </Button>

              {/* Trust Badges */}
              <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-border">
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-green-500 flex-shrink-0" />
                    <span>Secure checkout</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-green-500 flex-shrink-0" />
                    <span>Free returns within 30 days</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-green-500 flex-shrink-0" />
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
