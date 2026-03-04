'use client';

import { useState, useCallback, useMemo } from 'react';
import { Order, CargoType } from '@/types';
import { OrderCard } from '@/components/OrderCard';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { deleteOrder } from '@/lib/storage';

interface OrderListProps {
  orders: Order[];
  onOrderDeleted: () => void;
}

export function OrderList({ orders, onOrderDeleted }: OrderListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCargoType, setSelectedCargoType] = useState<CargoType | 'all'>(
    'all'
  );
  const [deleteConfirm, setDeleteConfirm] = useState<{
    orderId: string;
    recipientName: string;
  } | null>(null);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.recipientName
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        order.recipientCity.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCargoType =
        selectedCargoType === 'all' || order.cargoType === selectedCargoType;

      return matchesSearch && matchesCargoType;
    });
  }, [orders, searchQuery, selectedCargoType]);

  const handleDelete = useCallback(
    (orderId: string, recipientName: string) => {
      setDeleteConfirm({ orderId, recipientName });
    },
    []
  );

  const confirmDelete = useCallback(() => {
    if (deleteConfirm) {
      deleteOrder(deleteConfirm.orderId);
      setDeleteConfirm(null);
      onOrderDeleted();
    }
  }, [deleteConfirm, onOrderDeleted]);

  return (
    <>
      <div className="mb-6 space-y-4">
        <input
          type="text"
          placeholder="Поиск по имени получателя или городу..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Фильтр по типу груза:
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCargoType('all')}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                selectedCargoType === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Все
            </button>
            <button
              onClick={() => setSelectedCargoType('documents')}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                selectedCargoType === 'documents'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Документы
            </button>
            <button
              onClick={() => setSelectedCargoType('fragile')}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                selectedCargoType === 'fragile'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Хрупкое
            </button>
            <button
              onClick={() => setSelectedCargoType('standard')}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                selectedCargoType === 'standard'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Обычное
            </button>
          </div>
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="rounded-lg bg-gray-50 p-8 text-center">
          <p className="text-gray-600">
            {orders.length === 0
              ? 'Нет заявок. Создайте первую!'
              : 'Заявки не найдены'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onDelete={() => handleDelete(order.id, order.recipientName)}
            />
          ))}
        </div>
      )}

      <ConfirmDialog
        isOpen={deleteConfirm !== null}
        title="Удалить заявку?"
        message={`Вы уверены, что хотите удалить заявку для ${deleteConfirm?.recipientName}? Это действие нельзя будет отменить.`}
        confirmText="Удалить"
        cancelText="Отмена"
        isDangerous
        onConfirm={confirmDelete}
        onCancel={() => setDeleteConfirm(null)}
      />
    </>
  );
}
