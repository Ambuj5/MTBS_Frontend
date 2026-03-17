export type PaymentMethod = 'Card' | 'Upi' | 'NetBanking' | 'Wallet';

export interface PaymentRequest {
  bookingId: string;
  amount: number;
  paymentMethod: PaymentMethod;
  cardDetails?: CardDetails;
  upiId?: string;
}

export interface CardDetails {
  cardNumber: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
  cardHolderName: string;
}

export interface PaymentResponse {
  paymentId: string;
  status: PaymentStatus;
  transactionId: string;
  amount: number;
  timestamp: string;
}
export interface PaymentVerificationResult {
  bookingId: string;
  orderId: string;
  ticketId: string;
  ticketNumber: string;
  message: string;
}
export type PaymentStatus = 'Success' | 'Failed' | 'Pending' | 'Refunded';
