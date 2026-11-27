export const initialProducts = [
  { id: 'PT-1001', name: 'Brake Pad Set', category: 'Braking', sku: 'BRK-2041', price: 84.5, stock: 42, status: 'Active', updatedAt: '2026-11-20' },
  { id: 'PT-1002', name: 'Oil Filter', category: 'Engine', sku: 'ENG-1180', price: 18.99, stock: 8, status: 'Active', updatedAt: '2026-11-22' },
  { id: 'PT-1003', name: 'Air Intake Assembly', category: 'Engine', sku: 'ENG-3302', price: 142, stock: 0, status: 'Inactive', updatedAt: '2026-11-18' },
  { id: 'PT-1004', name: 'LED Headlamp', category: 'Electrical', sku: 'ELC-7781', price: 215, stock: 17, status: 'Active', updatedAt: '2026-11-24' },
  { id: 'PT-1005', name: 'Clutch Plate', category: 'Transmission', sku: 'TRN-4409', price: 96.75, stock: 31, status: 'Active', updatedAt: '2026-11-19' },
  { id: 'PT-1006', name: 'Coolant Pump', category: 'Cooling', sku: 'CLG-9012', price: 67.25, stock: 5, status: 'Active', updatedAt: '2026-11-25' },
  { id: 'PT-1007', name: 'Fuel Injector', category: 'Engine', sku: 'ENG-5510', price: 128, stock: 24, status: 'Active', updatedAt: '2026-11-21' },
  { id: 'PT-1008', name: 'Wheel Bearing', category: 'Suspension', sku: 'SUS-1122', price: 54, stock: 63, status: 'Active', updatedAt: '2026-11-17' }
];
export const initialOrders = [
  { id: 'ORD-8042', customer: 'Northstar Motors', date: '2026-11-26', items: 4, total: 428.5, status: 'Processing' },
  { id: 'ORD-8041', customer: 'Apex Auto Works', date: '2026-11-25', items: 2, total: 156.75, status: 'Shipped' },
  { id: 'ORD-8040', customer: 'Cityline Garage', date: '2026-11-24', items: 6, total: 812, status: 'Delivered' },
  { id: 'ORD-8039', customer: 'Northstar Motors', date: '2026-11-23', items: 1, total: 84.5, status: 'Cancelled' }
];
export function loadState(key, fallback) { try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; } catch { return fallback; } }
