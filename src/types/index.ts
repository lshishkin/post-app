export type CargoType = 'documents' | 'fragile' | 'standard';

export interface FormData {
  // Step 1 - Sender
  senderName: string;
  senderPhone: string;
  senderCity: string;
  
  // Step 2 - Recipient and parcel
  recipientName: string;
  recipientCity: string;
  cargoType: CargoType;
  weight: number;
}

export interface Order extends FormData {
  id: string;
  createdAt: Date;
  status: 'pending' | 'completed' | 'cancelled';
}
