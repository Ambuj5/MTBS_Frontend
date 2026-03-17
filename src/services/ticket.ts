import { api } from "@/api";
import { API_ENDPOINTS } from "@/constants";
import type {
  Ticket,
  QRVerificationRequest,
  QRVerificationResponse,
} from "@/types";

export const ticketService = {
  getTicketById: async (ticketId: string): Promise<Ticket | null> =>
    (await api.get<Ticket>(API_ENDPOINTS.TICKET_BY_ID(ticketId))).data || null,

  getTicketByBooking: async (bookingId: string): Promise<Ticket | null> =>
    (await api.get<Ticket>(API_ENDPOINTS.TICKET_BY_BOOKING(bookingId))).data ||
    null,

  getUserTickets: async (): Promise<Ticket[]> => {
    const res = await api.get<{ success: boolean; data: Ticket[] }>(
      API_ENDPOINTS.TICKETS
    );

    return res.data?.data ?? [];
  },

  verifyQR: async (
    request: QRVerificationRequest
  ): Promise<QRVerificationResponse> => {
    try {
      const response = await api.post<QRVerificationResponse>(
        API_ENDPOINTS.VERIFY_QR,
        request
      );
      return (
        response.data || {
          isValid: false,
          message: "Verification failed",
          validationErrors: ["Unknown error occurred"],
        }
      );
    } catch (error) {
      return {
        isValid: false,
        message: "Verification request failed",
        validationErrors: ["Unable to connect to server"],
      };
    }
  },
};