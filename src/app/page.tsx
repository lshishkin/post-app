'use client';

import { useState } from 'react';
import { FormData } from '@/types';
import { SenderStep } from '@/components/SenderStep';
import { RecipientStep } from '@/components/RecipientStep';
import { ConfirmationStep } from '@/components/ConfirmationStep';
import { Stepper } from '@/components/Stepper';
import { saveOrder } from '@/lib/storage';
import { useRouter } from 'next/navigation';

const INITIAL_DATA: FormData = {
  senderName: '',
  senderPhone: '',
  senderCity: '',
  recipientName: '',
  recipientCity: '',
  cargoType: 'standard',
  weight: 1,
};

export default function Home() {
  const [formData, setFormData] = useState<FormData>(INITIAL_DATA);
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleDataChange = (data: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      saveOrder(formData);
      // Small delay for UX
      await new Promise((resolve) => setTimeout(resolve, 500));
      router.push('/orders');
    } finally {
      setIsSubmitting(false);
    }
  };

  const stepLabels = ['Отправитель', 'Получатель', 'Подтверждение'];

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-lg bg-white p-6 shadow-sm sm:p-8">
          <h1 className="mb-8 text-3xl font-bold text-gray-900">
            Оформление доставки
          </h1>

          <Stepper currentStep={step} totalSteps={3} stepLabels={stepLabels} />

          {step === 1 && (
            <SenderStep
              data={formData}
              onDataChange={handleDataChange}
              onNext={() => setStep(2)}
            />
          )}

          {step === 2 && (
            <RecipientStep
              data={formData}
              onDataChange={handleDataChange}
              onNext={() => setStep(3)}
              onBack={() => setStep(1)}
            />
          )}

          {step === 3 && (
            <ConfirmationStep
              data={formData}
              onSubmit={handleSubmit}
              onBack={() => setStep(2)}
              isLoading={isSubmitting}
            />
          )}
        </div>
      </div>
    </main>
  );
}
