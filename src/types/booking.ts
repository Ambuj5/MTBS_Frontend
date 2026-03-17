export interface Booking {
  id: string;
  orderId: string;
  showId: string;
  theatreId: string;
  movieId: string;
  seats: BookedSeat[];
  totalAmount: number;
  convenienceFee: number;
  taxes: number;
  status: BookingStatus;
  createdAt: string;
}

export interface BookedSeat {
  seatId: string;
  row: string;
  number: number;
  category: string;
  price: number;
}

export type BookingStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Cancelled'
  | 'Expired'
  | 'PaymentFailed';
