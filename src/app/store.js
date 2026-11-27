import { configureStore } from '@reduxjs/toolkit';
import productsReducer from '../features/productsSlice';
import ordersReducer from '../features/ordersSlice';
import cartReducer from '../features/cartSlice';

export const store = configureStore({ reducer: { products: productsReducer, orders: ordersReducer, cart: cartReducer } });
