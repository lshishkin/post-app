'use client';

import { FormData } from '@/types';
import { useState } from 'react';
import { confirmationSchema } from '@/lib/validation';
import { getCargoTypeLabel } from '@/lib/utils';
import { ZodError } from 'zod';

interface ConfirmationStepProps {
  data: FormData;
  onSubmit: () => void;
  onBack: () => void;
  isLoading?: boolean;
}

export function ConfirmationStep({
  data,
  onSubmit,
  onBack,
  isLoading = false,
}: ConfirmationStepProps) {
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    try {
      confirmationSchema.parse({ agreed });
      setError('');
      onSubmit();
    } catch (err) {
      if (err instanceof ZodError) {
        setError(err.issues[0]?.message || 'Ошибка');
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-lg bg-gray-50 p-6">
        <h3 className="mb-4 font-semibold text-gray-900">Проверьте данные</h3>

        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-600">Отправитель</p>
              <p className="font-medium text-gray-900">{data.senderName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Телефон</p>
              <p className="font-medium text-gray-900">{data.senderPhone}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Город отправления</p>
              <p className="font-medium text-gray-900">{data.senderCity}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Получатель</p>
              <p className="font-medium text-gray-900">{data.recipientName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Город назначения</p>
              <p className="font-medium text-gray-900">{data.recipientCity}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Тип груза</p>
              <p className="font-medium text-gray-900">
                {getCargoTypeLabel(data.cargoType)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Вес</p>
              <p className="font-medium text-gray-900">{data.weight} кг</p>
            </div>
          </div>
        </div>
      </div>

      <div>
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => {
              setAgreed(e.target.checked);
              if (error) setError('');
            }}
            className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="text-sm text-gray-700">
            Я согласен с условиями правил доставки и обработки персональных данных *
          </span>
        </label>
        {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onBack}
          disabled={isLoading}
          className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          Назад
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isLoading ? 'Отправка...' : 'Отправить'}
        </button>
      </div>
    </form>
  );
}
