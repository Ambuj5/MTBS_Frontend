import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "@/theme";
import { NotificationProvider } from "@/contexts";
import { ErrorBoundary } from "@/components/common";
import { MainLayout } from "@/components/layout";
import {
  HomePage,
  LocationSelectPage,
  MoviesPage,
  SeatSelectionPage,
  PaymentPage,
  // MyTicketsPage,
  QRVerificationPage,
  UserDetailsPage,
  BookingSuccessPage
} from "@/pages";
import { ROUTES } from "@/constants";
import MovieDetailsPage from "@/pages/MovieDetailsPage"; 

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ErrorBoundary>
        <NotificationProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<MainLayout />}>
                {/* Home */}
                <Route path={ROUTES.HOME} element={<HomePage />} />

                {/* Location */}
                <Route
                  path={ROUTES.LOCATION_SELECT}
                  element={<LocationSelectPage />}
                />

                {/* Movies list */}
                <Route path={ROUTES.MOVIES} element={<MoviesPage />} />

                {/* Movie details → theatre + time */}
                <Route path="/movies/:movieId" element={<MovieDetailsPage />} />

                {/* Seat selection */}
                <Route
                  path="/shows/:showId/seats"
                  element={<SeatSelectionPage />}
                />
                {/* User Details  */}
                <Route
                  path="/booking/details/:lockId"
                  element={<UserDetailsPage  />}
                />
                {/* Payment */}
                <Route path="/payment/:lockId" element={<PaymentPage />} />
                <Route
                  path="/booking-success/:bookingId"
                  element={<BookingSuccessPage />}
                /> 

                {/* QR */}
                <Route
                  path={ROUTES.QR_VERIFICATION}
                  element={<QRVerificationPage />}
                />
              </Route>
            </Routes>
          </BrowserRouter>
        </NotificationProvider>
      </ErrorBoundary>
    </ThemeProvider>
  );
};

export default App;
