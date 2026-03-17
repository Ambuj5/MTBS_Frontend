import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import type {
  Movie,
  Theatre,
  Show,
  Seat,
  City, 
  Booking,
} from "@/types";

import type { SeatLock } from "@/types/seatLock";

/* =========================
   STATE TYPE
   ========================= */
export interface BookingState {
  selectedCity: City | null; 
  selectedMovie: Movie | null;
  selectedTheatre: Theatre | null;
  selectedShow: Show | null;
  selectedDate: string | null;
  selectedSeats: Seat[];
  seatLock: SeatLock | null;
  lockExpiresAt: string | null;
  currentBooking: Booking | null;
  isLoading: boolean;
  error: string | null;
}

/* =========================
   INITIAL STATE
   ========================= */
const savedCityRaw = localStorage.getItem("selectedCity");
const savedCity: City | null = savedCityRaw ? JSON.parse(savedCityRaw) : null;

const initialState: BookingState = {
  selectedCity: savedCity, 
  selectedMovie: null,
  selectedTheatre: null,
  selectedShow: null,
  selectedDate: null,
  selectedSeats: [],
  seatLock: null,
  lockExpiresAt: null,
  currentBooking: null,
  isLoading: false,
  error: null,
};

/* =========================
   SLICE
   ========================= */
const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setCity: (state, action: PayloadAction<City | null>) => {
      state.selectedCity = action.payload; 

      if (action.payload) {
        localStorage.setItem("selectedCity", JSON.stringify(action.payload));
      } else {
        localStorage.removeItem("selectedCity");
      }
    },
 

    setMovie: (state, action: PayloadAction<Movie | null>) => {
      state.selectedMovie = action.payload;
      state.selectedTheatre = null;
      state.selectedShow = null;
      state.selectedSeats = [];
      state.seatLock = null;
      state.lockExpiresAt = null;
    },

    setTheatre: (state, action: PayloadAction<Theatre | null>) => {
      state.selectedTheatre = action.payload;
      state.selectedShow = null;
      state.selectedSeats = [];
      state.seatLock = null;
      state.lockExpiresAt = null;
    },

    setShow: (state, action: PayloadAction<Show | null>) => {
      state.selectedShow = action.payload;
      state.selectedSeats = [];
      state.seatLock = null;
      state.lockExpiresAt = null;
    },

    setDate: (state, action: PayloadAction<string | null>) => {
      state.selectedDate = action.payload;
    },

    addSeat: (state, action: PayloadAction<Seat>) => {
      if (!state.selectedSeats.find(s => s.id === action.payload.id)) {
        state.selectedSeats.push(action.payload);
      }
    },

    removeSeat: (state, action: PayloadAction<string>) => {
      state.selectedSeats = state.selectedSeats.filter(
        s => s.id !== action.payload
      );
    },

    clearSeats: (state) => {
      state.selectedSeats = [];
      state.seatLock = null;
      state.lockExpiresAt = null;
    },

    /* ✅ FIXED */
    setSeatLock: (state, action: PayloadAction<SeatLock | null>) => {
      state.seatLock = action.payload;
      state.lockExpiresAt = action.payload?.expiresAt ?? null;
    },

    setBooking: (state, action: PayloadAction<Booking | null>) => {
      state.currentBooking = action.payload;
    },

    resetBooking: (state) => {
      state.selectedShow = null;
      state.selectedSeats = [];
      state.seatLock = null;
      state.lockExpiresAt = null;
      state.currentBooking = null;
    },

    resetAll: () => {
      localStorage.removeItem("selectedCity");
      return initialState;
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setCity, 
  setMovie,
  setTheatre,
  setShow,
  setDate,
  addSeat,
  removeSeat,
  clearSeats,
  setSeatLock,
  setBooking,
  resetBooking,
  resetAll,
  setLoading,
  setError,
} = bookingSlice.actions;

export default bookingSlice.reducer;
