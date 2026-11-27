import { createSlice, nanoid } from '@reduxjs/toolkit';
import { initialProducts, loadState } from '../utils/seed';
const productsSlice = createSlice({ name: 'products', initialState: loadState('partsflow-products', initialProducts), reducers: {
  addProduct: { reducer(state, action) { state.unshift(action.payload); }, prepare(product) { return { payload: { ...product, id: `PT-${nanoid(6).toUpperCase()}`, updatedAt: new Date().toISOString().slice(0,10) } }; } },
  updateProduct(state, action) { const index = state.findIndex(p => p.id === action.payload.id); if (index !== -1) state[index] = { ...state[index], ...action.payload, updatedAt: new Date().toISOString().slice(0,10) }; },
  deleteProduct(state, action) { return state.filter(p => p.id !== action.payload); }
} });
export const { addProduct, updateProduct, deleteProduct } = productsSlice.actions;
export default productsSlice.reducer;
