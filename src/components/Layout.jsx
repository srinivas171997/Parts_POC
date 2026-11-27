import { NavLink, Outlet } from 'react-router-dom';
import { Badge, Box, IconButton } from '@mui/material';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded';
import { useSelector } from 'react-redux';
const nav = [{ to: '/', label: 'Overview', icon: <DashboardRoundedIcon /> }, { to: '/products', label: 'Products', icon: <Inventory2OutlinedIcon /> }, { to: '/orders', label: 'Orders', icon: <ShoppingBagOutlinedIcon /> }, { to: '/cart', label: 'Cart', icon: <ShoppingCartOutlinedIcon /> }];
export default function Layout() {
  const count = useSelector(s => s.cart.reduce((n, i) => n + i.quantity, 0));
  return <div className="app-shell"><aside className="sidebar"><div className="brand"><span className="brand-mark">P</span><span>parts<span className="brand-light">flow</span></span></div><div className="workspace-label">WORKSPACE</div><nav>{nav.map(item => <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}><span className="nav-icon">{item.icon}</span>{item.label}{item.to === '/cart' && count > 0 && <span className="nav-count">{count}</span>}</NavLink>)}</nav><div className="sidebar-bottom"><div className="help-card"><div className="help-icon">?</div><strong>Need a hand?</strong><p>Check the project guide for tips.</p><a href="https://github.com" target="_blank" rel="noreferrer">View documentation ↗</a></div><div className="profile"><div className="avatar">JD</div><div><strong>Jordan Davis</strong><small>Store manager</small></div><span className="profile-more">•••</span></div></div></aside><main className="main-area"><header className="topbar"><div className="mobile-brand">PartsFlow</div><div className="breadcrumb">Workspace <span>/</span> <strong>Inventory management</strong></div><div className="topbar-actions"><span className="date-label">Friday, November 27, 2026</span><IconButton size="small"><NotificationsNoneRoundedIcon /></IconButton><div className="avatar small">JD</div></div></header><Box className="page-content"><Outlet /></Box></main></div>;
}
