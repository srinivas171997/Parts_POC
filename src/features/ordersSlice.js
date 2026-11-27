import { createSlice } from '@reduxjs/toolkit';
import { initialOrders, loadState } from '../utils/seed';
const slice = createSlice({ name: 'orders', initialState: loadState('partsflow-orders', initialOrders), reducers: {
  addOrder(state, action) { state.unshift(action.payload); },
  updateOrderStatus(state, action) { const order = state.find(o => o.id === action.payload.id); if (order) order.status = action.payload.status; }
} });
export const { addOrder, updateOrderStatus } = slice.actions;
export default slice.reducer;
