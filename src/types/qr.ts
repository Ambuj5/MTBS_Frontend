import { Ticket } from "./ticket";

export interface QRVerificationRequest {
  qrData?: string;        // For QR scanning
  ticketId?: string;      // For manual entry
  theatreId: string;
  verifiedBy: string;
  markAsUsed?: boolean;   // Default true
}

export interface QRVerificationResponse {
  isValid: boolean;
  message: string;
  ticket?: Ticket;
  verifiedAt?: string;
  validationErrors?: string[];
}

