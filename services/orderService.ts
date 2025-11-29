import { Order, CartItem, OrderStatus } from '../types';

// Mock database
const orders: Record<string, Order> = {
  'ORD-DEMO-01': {
    id: 'ORD-DEMO-01',
    date: new Date().toLocaleDateString(),
    items: [],
    total: 125.50,
    status: 'shipped',
    trackingNumber: 'TRK-99887766',
    estimatedDelivery: 'Tomorrow'
  },
  'ORD-DEMO-02': {
    id: 'ORD-DEMO-02',
    date: new Date().toLocaleDateString(),
    items: [],
    total: 45.00,
    status: 'delivered',
    trackingNumber: 'TRK-11223344',
    estimatedDelivery: 'Delivered'
  }
};

const generateId = () => {
  return 'ORD-' + Math.random().toString(36).substr(2, 6).toUpperCase();
};

const generateTracking = () => {
  return 'TRK-' + Math.floor(10000000 + Math.random() * 90000000);
};

export const createOrder = async (items: CartItem[], total: number): Promise<Order> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  const id = generateId();
  const newOrder: Order = {
    id,
    date: new Date().toLocaleDateString(),
    items: [...items],
    total,
    status: 'placed',
    // In a real app, tracking number might appear later, but we assign it now for demo
    trackingNumber: generateTracking(),
    estimatedDelivery: '3-5 Business Days'
  };

  orders[id] = newOrder;
  return newOrder;
};

export const getOrder = async (orderId: string): Promise<Order | null> => {
  await new Promise(resolve => setTimeout(resolve, 800)); // Simulate network
  return orders[orderId] || null;
};
