import { useEffect } from 'react';
import { useQueries } from '@tanstack/react-query';
import { catalogApi } from '@/api/services';
import { FALLBACK_IMAGE } from '@/lib/format';
import { syncLine } from '@/store/slices/cartSlice';
import { useCart } from './useStore';

/** Keeps cart prices/stock in line with the catalogue so the shopper never sees stale totals. */
export const useCartSync = () => {
  const { items, dispatch } = useCart();
  const results = useQueries({
    queries: items.map((i) => ({
      queryKey: ['product', i.productId],
      queryFn: () => catalogApi.product(i.productId),
      staleTime: 30_000,
      retry: false,
    })),
  });
  useEffect(() => {
    results.forEach((r, idx) => {
      const id = items[idx]?.productId;
      if (!id || r.isFetching) return;
      if (r.data) {
        const p = r.data;
        dispatch(syncLine({ productId: id, live: { price: p.discountPrice || p.price, originalPrice: p.price, stock: p.stock, name: p.name, image: p.images?.[0] || FALLBACK_IMAGE } }));
      } else if (r.isError) dispatch(syncLine({ productId: id, live: null }));
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [results.map((r) => r.dataUpdatedAt + String(r.isError)).join('|')]);
  return { blocked: items.some((i) => i.issue === 'unavailable' || i.stock <= 0) };
};
