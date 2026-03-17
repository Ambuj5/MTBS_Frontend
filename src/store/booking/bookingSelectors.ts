import type { RootState } from '@/store';
import type { Seat } from '@/types';

export const selectBooking = (state: RootState) => state.booking;

export const selectTotalAmount = (state: RootState): number =>
  state.booking.selectedSeats.reduce(
    (sum: number, seat: Seat) => sum + seat.price,
    0
  );

export const selectCanProceedToSeats = (state: RootState): boolean =>
  Boolean(
    state.booking.selectedCity &&
      state.booking.selectedMovie &&
      state.booking.selectedTheatre &&
      state.booking.selectedShow
  );

export const selectCanProceedToPayment = (state: RootState): boolean =>
  Boolean(
    selectCanProceedToSeats(state) &&
      state.booking.selectedSeats.length > 0 &&
      state.booking.seatLock
  );
