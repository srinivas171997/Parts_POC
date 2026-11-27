import { createSlice } from '@reduxjs/toolkit';
const slice = createSlice({ name: 'cart', initialState: [], reducers: {
  addToCart(state, action) { const item = state.find(i => i.id === action.payload.id); if (item) item.quantity += 1; else state.push({ ...action.payload, quantity: 1 }); },
  changeQuantity(state, action) { const item = state.find(i => i.id === action.payload.id); if (item) item.quantity = Math.max(1, action.payload.quantity); },
  removeFromCart(state, action) { return state.filter(i => i.id !== action.payload); },
  clearCart() { return []; }
} });
export const { addToCart, changeQuantity, removeFromCart, clearCart } = slice.actions;
export default slice.reducer;
