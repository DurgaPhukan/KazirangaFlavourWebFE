import { useDispatch, useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import type { RootState, AppDispatch } from '../store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

/**
 * Custom hook for auth state
 */
export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, token, isLoading, error } = useAppSelector((state) => state.auth);
  const isAuthenticated = !!token;

  return {
    user,
    token,
    isLoading,
    error,
    isAuthenticated,
    dispatch,
  };
};

/**
 * Custom hook for cart state
 */
export const useCart = () => {
  const dispatch = useAppDispatch();
  const { items, totalItems, totalPrice } = useAppSelector((state) => state.cart);

  return {
    items,
    totalItems,
    totalPrice,
    dispatch,
  };
};
