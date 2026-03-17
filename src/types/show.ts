import { SeatCategory } from './seat';

export interface Show {
  id: string;                // maps to backend ShowId
  movieId: string;
  theatreId: string;

  showTime: string;
  endTime: string;

  screenNumber: number;
  screenType: string;        // ⭐ MUST ADD (backend sends this)

  priceCategories: PriceCategory[];

  availableSeats: number;
  totalSeats: number;

  status: ShowStatus;
}

export interface PriceCategory {
  category: SeatCategory;
  price: number;
}

export type ShowStatus =
  | 'Scheduled'
  | 'Running'
  | 'Completed'
  | 'Cancelled';
