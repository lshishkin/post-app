import { Order, FormData } from '@/types';

const ORDERS_KEY = 'delivery_orders';

export function getOrders(): Order[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(ORDERS_KEY);
    if (!stored) return [];
    return JSON.parse(stored).map((order: any) => ({
      ...order,
      createdAt: new Date(order.createdAt),
    }));
  } catch {
    return [];
  }
}

export function saveOrder(formData: FormData): Order {
  const order: Order = {
    ...formData,
    id: Date.now().toString(),
    createdAt: new Date(),
    status: 'pending',
  };

  const orders = getOrders();
  orders.push(order);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  
  return order;
}

export function deleteOrder(id: string): void {
  const orders = getOrders();
  const filtered = orders.filter((order) => order.id !== id);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(filtered));
}

export function getOrderById(id: string): Order | null {
  const orders = getOrders();
  return orders.find((order) => order.id === id) || null;
}
