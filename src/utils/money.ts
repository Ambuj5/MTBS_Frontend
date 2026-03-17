import { FEES } from '@/constants';
import type { Seat, BookedSeat } from '@/types';

export const calculateBaseAmount = (seats: (Seat | BookedSeat)[]): number =>
  seats.reduce((t, s) => t + s.price, 0);

export const calculateTotalAmount = (seats: (Seat | BookedSeat)[]) => {
  const baseAmount = calculateBaseAmount(seats);
  const convenienceFee = Math.round((baseAmount * FEES.CONVENIENCE_FEE_PERCENTAGE) / 100);
  const taxes = Math.round((convenienceFee * FEES.GST_PERCENTAGE) / 100);
  const internetHandlingFee = FEES.INTERNET_HANDLING_FEE;

  return {
    baseAmount,
    convenienceFee,
    taxes,
    internetHandlingFee,
    totalAmount: baseAmount + convenienceFee + taxes + internetHandlingFee,
  };
};

export const formatCurrency = (amount: number): string =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(amount);
