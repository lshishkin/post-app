'use client';

import { FormData } from '@/types';
import { useState } from 'react';
import { senderSchema } from '@/lib/validation';
import { ZodError } from 'zod';

interface SenderStepProps {
  data: FormData;
  onDataChange: (data: Partial<FormData>) => void;
  onNext: () => void;
}

export function SenderStep({ data, onDataChange, onNext }: SenderStepProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      senderSchema.parse({
        senderName: data.senderName,
        senderPhone: data.senderPhone,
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
        <label htmlFor="senderName" className="block text-sm font-medium text-gray-700">
          Имя отправителя *
        </label>
        <input
          id="senderName"
          type="text"
          value={data.senderName}
          onChange={(e) => {
            onDataChange({ senderName: e.target.value });
            if (errors.senderName) setErrors({ ...errors, senderName: '' });
          }}
          className={`mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.senderName ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Введите ваше имя"
        />
        {errors.senderName && (
          <p className="mt-1 text-sm text-red-500">{errors.senderName}</p>
        )}
      </div>

      <div>
        <label htmlFor="senderPhone" className="block text-sm font-medium text-gray-700">
          Телефон *
        </label>
        <input
          id="senderPhone"
          type="tel"
          value={data.senderPhone}
          onChange={(e) => {
            onDataChange({ senderPhone: e.target.value });
            if (errors.senderPhone) setErrors({ ...errors, senderPhone: '' });
          }}
          className={`mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.senderPhone ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="+7 (XXX) XXX-XXXX"
        />
        {errors.senderPhone && (
          <p className="mt-1 text-sm text-red-500">{errors.senderPhone}</p>
        )}
      </div>

      <div>
        <label htmlFor="senderCity" className="block text-sm font-medium text-gray-700">
          Город отправления *
        </label>
        <input
          id="senderCity"
          type="text"
          value={data.senderCity}
          onChange={(e) => {
            onDataChange({ senderCity: e.target.value });
            if (errors.senderCity) setErrors({ ...errors, senderCity: '' });
          }}
          className={`mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.senderCity ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Введите город"
        />
        {errors.senderCity && (
          <p className="mt-1 text-sm text-red-500">{errors.senderCity}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700"
      >
        Далее
      </button>
    </form>
  );
}
