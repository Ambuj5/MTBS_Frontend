export interface Ticket {
  id: string;
  bookingId: string;
  ticketNumber: string;
  showId: string;
  totalAmount: number;
  qrData: string;
  seats: {
    row: string;
    number: number;
  }[];

  qrCode?: string;

  movie: {
    title: string;
    posterUrl?: string;
    language?: string;
    rating?: string;
  };

  // ✅ THEATRE INFO
  theatre: {
    name: string;
  };

  // ✅ SHOW INFO
  show: {
    showTime: string;
    screenNumber?: number;
  };

  // ✅ STATUS
  status?: 'Valid' | 'Used' | 'Expired' | 'Cancelled';

  createdAt: string;
}


export type TicketStatus = "Valid" | "Used" | "Expired" | "Cancelled";

export interface TicketMovieInfo {
  id: string;
  title: string;
  posterUrl: string;
  duration: number;
  language: string;
  rating: string;
}

export interface TicketTheatreInfo {
  id: string;
  name: string;
  address: string;
  city: string;
}

export interface TicketShowInfo {
  id: string;
  showTime: string;
  screenNumber: number;
  screenType: string;
}
export interface TicketResponse {
  ticketId: string;
  ticketNumber: string;
  bookingId: string;
  orderId: string;
  qrCode: string;
  movie: TicketMovieInfo;
  theatre: TicketTheatreInfo;
  show: TicketShowInfo;
  seats: {
    seatId: string;
    row: string;
    number: number;
    category: string;
    price: number;
  }[];
  totalAmount: number;
  status: TicketStatus;
  issuedAt: string;
  validUntil: string;
}

