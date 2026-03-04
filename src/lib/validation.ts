import { z } from 'zod';

const phoneRegex = /^[\d\s\-\+\(\)]+$/;

export const senderSchema = z.object({
  senderName: z
    .string()
    .min(2, 'Имя должно содержать минимум 2 символа')
    .max(50, 'Имя не должно превышать 50 символов'),
  senderPhone: z
    .string()
    .regex(phoneRegex, 'Некорректный формат телефона')
    .min(10, 'Телефон должен содержать минимум 10 символов'),
  senderCity: z
    .string()
    .min(2, 'Город должен содержать минимум 2 символа')
    .max(50, 'Город не должен превышать 50 символов'),
});

export const recipientSchema = z
  .object({
    recipientName: z
      .string()
      .min(2, 'Имя должно содержать минимум 2 символа')
      .max(50, 'Имя не должно превышать 50 символов'),
    recipientCity: z
      .string()
      .min(2, 'Город должен содержать минимум 2 символа')
      .max(50, 'Город не должен превышать 50 символов'),
    cargoType: z.enum(['documents', 'fragile', 'standard']),
    weight: z
      .number()
      .min(0.1, 'Вес должен быть минимум 0.1 кг')
      .max(30, 'Вес не должен превышать 30 кг'),
    senderCity: z.string(),
  })
  .refine(
    (data) => data.recipientCity !== data.senderCity,
    {
      message: 'Город назначения не может совпадать с городом отправления',
      path: ['recipientCity'],
    }
  );

export const confirmationSchema = z.object({
  agreed: z.boolean().refine((val) => val, {
    message: 'Необходимо согласиться с условиями',
  }),
});
