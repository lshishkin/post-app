'use client';

import { FormData, CargoType } from '@/types';
import { useState } from 'react';
import { recipientSchema } from '@/lib/validation';
import { ZodError } from 'zod';

interface RecipientStepProps {
  data: FormData;
  onDataChange: (data: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function RecipientStep({
  data,
  onDataChange,
  onNext,
  onBack,
}: RecipientStepProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    try {
      recipientSchema.parse({
        recipientName: data.recipientName,
        recipientCity: data.recipientCity,
        cargoType: data.cargoType,
        weight: data.weight,
        senderCity: data.senderCity,
      });
      setErrors({});
      onNext();
    } catch (error) {
      if (error instanceof ZodError) {
        const errorMap: Record<string, string> = {};
        error.issues.forEach((err) => {
          const key = err.path[0];
          if (key) {
            errorMap[String(key)] = err.message;
          }
        });
        setErrors(errorMap);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="recipientName" className="block text-sm font-medium text-gray-700">
          Имя получателя *
        </label>
        <input
          id="recipientName"
          type="text"
          value={data.recipientName}
          onChange={(e) => {
            onDataChange({ recipientName: e.target.value });
            if (errors.recipientName) setErrors({ ...errors, recipientName: '' });
          }}
          className={`mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.recipientName ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Введите имя получателя"
        />
        {errors.recipientName && (
          <p className="mt-1 text-sm text-red-500">{errors.recipientName}</p>
        )}
      </div>

      <div>
        <label htmlFor="recipientCity" className="block text-sm font-medium text-gray-700">
          Город назначения *
        </label>
        <input
          id="recipientCity"
          type="text"
          value={data.recipientCity}
          onChange={(e) => {
            onDataChange({ recipientCity: e.target.value });
            if (errors.recipientCity) setErrors({ ...errors, recipientCity: '' });
          }}
          className={`mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.recipientCity ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Введите город"
        />
        {errors.recipientCity && (
          <p className="mt-1 text-sm text-red-500">{errors.recipientCity}</p>
        )}
      </div>

      <div>
        <label htmlFor="cargoType" className="block text-sm font-medium text-gray-700">
          Тип груза *
        </label>
        <select
          id="cargoType"
          value={data.cargoType}
          onChange={(e) => onDataChange({ cargoType: e.target.value as CargoType })}
          className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="documents">Документы</option>
          <option value="fragile">Хрупкое</option>
          <option value="standard">Обычное</option>
        </select>
      </div>

      <div>
        <label htmlFor="weight" className="block text-sm font-medium text-gray-700">
          Вес, кг *
        </label>
        <input
          id="weight"
          type="number"
          step="0.1"
          min="0.1"
          max="30"
          value={data.weight}
          onChange={(e) => {
            onDataChange({ weight: parseFloat(e.target.value) || 0 });
            if (errors.weight) setErrors({ ...errors, weight: '' });
          }}
          className={`mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.weight ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="0.0"
        />
        {errors.weight && (
          <p className="mt-1 text-sm text-red-500">{errors.weight}</p>
        )}
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onBack}
          className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 font-medium text-gray-700 hover:bg-gray-50"
        >
          Назад
        </button>
        <button
          type="submit"
          className="flex-1 rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700"
        >
          Далее
        </button>
      </div>
    </form>
  );
}
