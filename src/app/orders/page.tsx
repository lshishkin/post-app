'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Order } from '@/types';
import { getOrders } from '@/lib/storage';
import { OrderList } from '@/components/OrderList';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const loadedOrders = getOrders();
    setOrders(loadedOrders.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()));
    setIsLoading(false);
  }, []);

  const handleOrderDeleted = () => {
    const loadedOrders = getOrders();
    setOrders(loadedOrders.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()));
  };

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <h1 className="text-3xl font-bold text-gray-900">История заявок</h1>
          <Link
            href="/"
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
          >
            + Новая заявка
          </Link>
        </div>

        <div className="rounded-lg bg-white p-6 shadow-sm sm:p-8">
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Загрузка...</p>
            </div>
          ) : (
            <OrderList orders={orders} onOrderDeleted={handleOrderDeleted} />
          )}
        </div>
      </div>
    </main>
  );
}
