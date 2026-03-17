export type SeatStatus = 'Available' | 'Locked' | 'Booked' | 'Unavailable';
export type SeatCategory = 'PLATINUM' | 'GOLD' | 'SILVER';

export interface Seat {
  id: string;
  row: string;
  number: number;
  category: SeatCategory;
  status: SeatStatus;
  price: number;
  isLocked?: boolean;
  lockedUntil?: string | null;
  lockSessionId?: string | null; // NEW: Track who locked the seat
  bookingId?: string | null;
}

export interface SeatRow {
  rowLabel: string;
  category: SeatCategory;
  seats: Seat[];
}

export interface SeatLayout {
  showId: string;
  screenInfo: {
    screenNumber: number;
    screenType: string;
    totalSeats: number;
    availableSeats: number;
  };
  rows: SeatRow[];
  priceCategories: Array<{
    category: string;
    price: number;
  }>;
}

export interface SeatLockRequest {
  showId: string;
  seatIds: string[];
  sessionId: string;
}

export interface SeatLockData {
  lockId: string;
  lockedSeats: string[];
  expiresAt: string;
}

export interface SeatUnlockRequest {
  lockId: string;
  sessionId: string;
}