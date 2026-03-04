'use client';

import { Order } from '@/types';
import Link from 'next/link';
import { formatDate, getCargoTypeLabel } from '@/lib/utils';

interface OrderCardProps {
  order: Order;
  onDelete: () => void;
}

export function OrderCard({ order, onDelete }: OrderCardProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 hover:shadow-md transition-shadow">
      <div className="mb-4 flex items-start justify-between">
        <Link
          href={`/orders/${order.id}`}
          className="flex-1 hover:underline"
        >
          <h3 className="text-lg font-semibold text-gray-900">
            {order.senderCity} → {order.recipientCity}
          </h3>
        </Link>
        <button
          onClick={onDelete}
          className="ml-4 text-red-600 hover:text-red-800 text-sm font-medium"
        >
          Удалить
        </button>
      </div>

      <div className="space-y-2 text-sm text-gray-600">
        <p>
          <span className="font-medium">Отправитель:</span> {order.senderName}
        </p>
        <p>
          <span className="font-medium">Получатель:</span> {order.recipientName}
        </p>
        <p>
          <span className="font-medium">Груз:</span>{' '}
          {getCargoTypeLabel(order.cargoType)} ({order.weight} кг)
        </p>
        <p>
          <span className="font-medium">Дата:</span> {formatDate(order.createdAt)}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span
          className={`text-xs font-semibold px-3 py-1 rounded-full ${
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
        <Link
          href={`/orders/${order.id}`}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          Подробнее →
        </Link>
      </div>
    </div>
  );
}
