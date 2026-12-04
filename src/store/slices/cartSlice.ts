import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { CartLine } from '../../types/api';
import { STORAGE_KEYS } from '../../constants';

const load = (): CartLine[] => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || '[]'); } catch { return []; }
};
const save = (items: CartLine[]) => localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(items));

export const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: load() as CartLine[] },
  reducers: {
    addToCart: (state, { payload }: PayloadAction<CartLine>) => {
      const found = state.items.find((i) => i.productId === payload.productId);
      if (found) found.quantity = Math.min(found.quantity + payload.quantity, payload.stock || 99);
      else state.items.push({ ...payload, quantity: Math.min(payload.quantity, payload.stock || 99) });
      save(state.items);
    },
    setQuantity: (state, { payload }: PayloadAction<{ productId: string; quantity: number }>) => {
      const found = state.items.find((i) => i.productId === payload.productId);
      if (found) found.quantity = Math.max(1, Math.min(payload.quantity, found.stock || 99));
      save(state.items);
    },
    removeFromCart: (state, { payload }: PayloadAction<string>) => {
      state.items = state.items.filter((i) => i.productId !== payload);
      save(state.items);
    },
    /** Refresh a line with live data from the catalogue (null = product no longer available) */
    syncLine: (state, { payload }: PayloadAction<{ productId: string; live: Pick<CartLine, 'price' | 'originalPrice' | 'stock' | 'name' | 'image'> | null }>) => {
      const line = state.items.find((i) => i.productId === payload.productId);
      if (!line) return;
      if (!payload.live) { line.issue = 'unavailable'; line.stock = 0; }
      else { Object.assign(line, payload.live); delete line.issue; if (line.stock > 0 && line.quantity > line.stock) line.quantity = line.stock; }
      save(state.items);
    },
    clearCart: (state) => { state.items = []; localStorage.removeItem(STORAGE_KEYS.CART); },
  },
});

export const { addToCart, setQuantity, removeFromCart, clearCart, syncLine } = cartSlice.actions;
export default cartSlice.reducer;
