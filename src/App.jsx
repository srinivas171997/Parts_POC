import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Orders from './pages/Orders';
import Cart from './pages/Cart';
function Persistence(){const products=useSelector(s=>s.products),orders=useSelector(s=>s.orders);useEffect(()=>localStorage.setItem('partsflow-products',JSON.stringify(products)),[products]);useEffect(()=>localStorage.setItem('partsflow-orders',JSON.stringify(orders)),[orders]);return null;}
export default function App(){return <><Persistence/><Routes><Route element={<Layout/>}><Route index element={<Dashboard/>}/><Route path="products" element={<Products/>}/><Route path="orders" element={<Orders/>}/><Route path="cart" element={<Cart/>}/><Route path="*" element={<Dashboard/>}/></Route></Routes></>}
