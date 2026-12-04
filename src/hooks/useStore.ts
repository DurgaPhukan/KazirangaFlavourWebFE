import { useDispatch, useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import type { RootState, AppDispatch } from '../store';
import { FLAT_SHIPPING, FREE_SHIPPING_THRESHOLD, GST_RATE } from '../lib/format';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, token, isLoading, error } = useAppSelector((s) => s.auth);
  return { user, token, isLoading, error, isAuthenticated: !!token, dispatch };
};

export const useCart = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector((s) => s.cart.items);
  const totalItems = items.reduce((n, i) => n + i.quantity, 0);
  const subtotal = items.reduce((n, i) => n + i.price * i.quantity, 0);
  const savings = items.reduce((n, i) => n + (i.originalPrice - i.price) * i.quantity, 0);
  const shipping = items.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
  const tax = Math.round(subtotal * GST_RATE);
  return { items, totalItems, subtotal, savings, shipping, tax, total: subtotal + shipping + tax, dispatch };
};
