// import { api } from '@/api';
// import { API_ENDPOINTS } from '@/constants';
// import type { PaymentRequest, PaymentResponse } from '@/types';

// export const paymentService = {
//   processPayment: async (request: PaymentRequest): Promise<PaymentResponse> => {
//     const res = await api.post<PaymentResponse>(API_ENDPOINTS.PROCESS_PAYMENT, request);
//     if (!res.data) throw new Error('Payment failed');
//     return res.data;
//   },
// };
