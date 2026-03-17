export const API_ENDPOINTS = {
  // Location
  CITIES: "/locations/cities", 
 
  // Razorpay Payment endpoints 
  CREATE_ORDER: "/payments/create-order",
  VERIFY_PAYMENT: "/payments/verify", 

  // Movies
  MOVIES_BY_CITY: (cityId: string) => `/movies/by-city/${cityId}`,
  SEARCH_MOVIES_BY_CITY: (cityId: string, query: string) =>
    `/movies/by-city/${cityId}/search?q=${encodeURIComponent(query)}`,
  MOVIE_BY_ID: (id: string) => `/movies/${id}`,

  // Theatres
  THEATRES_BY_CITY: (cityId: string) => `/theatres?cityId=${cityId}`,
  THEATRE_BY_ID: (id: string, cityId: string) =>
    `/theatres/${id}?cityId=${cityId}`,
  THEATRES_BY_MOVIE: (movieId: string) => `/theatres/movie/${movieId}`,

  // Shows
  SHOW_BY_ID: (id: string) => `/shows/${id}`,

  // Seats
  SEAT_LAYOUT: (showId: string) => `/seats/show/${showId}`,
  LOCK_SEATS: "/seats/lock",
  UNLOCK_SEATS: "/seats/unlock",

  // Booking & Tickets
  BOOKINGS: "/bookings",
  BOOKING_BY_ID: (id: string) => `/bookings/${id}`,
  TICKETS: "/tickets",
  TICKET_BY_ID: (id: string) => `/tickets/${id}`,
  TICKET_BY_BOOKING: (bookingId: string) => `/tickets/booking/${bookingId}`,

  // QR
  VERIFY_QR: "/tickets/verify",
} as const;

export const LOCK_DURATION_MINUTES = 10;

export const SEAT_LOCK_CONFIG = {
  LOCK_DURATION_MINUTES: 10,
  WARNING_THRESHOLD_SECONDS: 120,
  POLLING_INTERVAL_MS: 30000,
} as const;

export const POLLING_INTERVAL = 5000;
 
export const MOVIE_RATINGS= {
  U: { label: "U", description: "Universal", color: "#22c55e" },
  UA: {
    label: "U/A",
    description: "Parental Guidance",
    color: "#f59e0b",
  },
  A: { label: "A", description: "Adults Only", color: "#ef4444" },
  S: {
    label: "S",
    description: "Special Audience",
    color: "#8b5cf6",
  },
} as const;
 
export const FEES = {
  CONVENIENCE_FEE_PERCENTAGE: 3,
  GST_PERCENTAGE: 18,
  INTERNET_HANDLING_FEE: 25,
} as const;
 
 
export const ROUTES = {
  HOME: "/",
  LOCATION_SELECT: "/select-location",

  MOVIES: "/movies",

  THEATRES: "/theatres",
  THEATRE_DETAILS: "/theatres/:theatreId",

  SHOWS: "/shows",
  SEAT_SELECTION: "/shows/:showId/seats",

  USER_DETAILS: "/booking/details/:lockId",
  PAYMENT: "/payment/:lockId",
  BOOKING_SUCCESS: "/booking-success/:bookingId",

  MY_TICKETS: "/my-tickets",
  TICKET_DETAILS: "/tickets/:ticketId",

  QR_VERIFICATION: "/verify",
} as const;
  
 
export const MAX_SEATS_PER_BOOKING = 10;
 
export const DATE_FORMATS = {
  DISPLAY_DATE: "EEE, dd MMM yyyy",
  DISPLAY_TIME: "hh:mm a",
  DISPLAY_DATETIME: "EEE, dd MMM yyyy, hh:mm a",
  API_DATE: "yyyy-MM-dd",
  API_DATETIME: "yyyy-MM-dd'T'HH:mm:ss",
} as const;

export const MOVIE_GENRES = [
  "Action",
  "Drama",
  "Thriller",
  "Family",
  "Romance",
  "Comedy",
  "Sci-Fi",
  "Adventure",
  "Animation",
] as const;