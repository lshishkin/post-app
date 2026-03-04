'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Order } from '@/types';
import { getOrderById } from '@/lib/storage';
import { formatDate, getCargoTypeLabel } from '@/lib/utils';

export default function OrderDetailPage() {
  const params = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const id = params.id as string;
    const fetchedOrder = getOrderById(id);
    setOrder(fetchedOrder);
    setIsLoading(false);
  }, [params.id]);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center py-12">
          <p className="text-gray-600">Загрузка...</p>
        </div>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <div className="rounded-lg bg-white p-6 shadow-sm text-center">
            <p className="text-gray-600 mb-4">Заявка не найдена</p>
            <Link
              href="/orders"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Вернуться к списку →
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/orders"
          className="mb-6 text-blue-600 hover:text-blue-800 font-medium"
        >
          ← Вернуться к списку
        </Link>

        <div className="rounded-lg bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">
              Детали заявки
            </h1>
            <span
              className={`text-sm font-semibold px-4 py-2 rounded-full ${
                order.status === 'pending'
                  ? 'bg-yellow-100 text-yellow-800'
                  : order.status === 'completed'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
              }`}
            >
              {order.status === 'pending'
                ? 'В обработке'
                : order.status === 'completed'
                  ? 'Доставлено'
                  : 'Отменено'}
            </span>
          </div>

          <div className="space-y-6">
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Информация об отправителе
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 bg-gray-50 p-4 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600">Имя</p>
                  <p className="font-medium text-gray-900">{order.senderName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Телефон</p>
                  <p className="font-medium text-gray-900">{order.senderPhone}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Город</p>
                  <p className="font-medium text-gray-900">{order.senderCity}</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Информация о получателе
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 bg-gray-50 p-4 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600">Имя</p>
                  <p className="font-medium text-gray-900">
                    {order.recipientName}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Город</p>
                  <p className="font-medium text-gray-900">
                    {order.recipientCity}
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Информация о посылке
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 bg-gray-50 p-4 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600">Тип груза</p>
                  <p className="font-medium text-gray-900">
                    {getCargoTypeLabel(order.cargoType)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Вес</p>
                  <p className="font-medium text-gray-900">{order.weight} кг</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Информация о доставке
              </h2>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600">Дата создания</p>
                  <p className="font-medium text-gray-900">
                    {formatDate(order.createdAt)}
                  </p>
                </div>
              </div>
            </section>

            <div className="space-y-3 pt-4 border-t border-gray-200">
              <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-800">
                <p className="font-medium mb-2">Маршрут доставки:</p>
                <p>
                  {order.senderCity} ({order.senderName}) → {order.recipientCity} (
                  {order.recipientName})
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
