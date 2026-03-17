import React, { useState, useEffect, useCallback, useRef } from "react"; 
import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Paper,
  IconButton,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/store";

import { addSeat, removeSeat, clearSeats, setSeatLock } from "@/store/booking";
import { selectTotalAmount } from "@/store/booking/bookingSelectors";

import { useNotification } from "@/contexts";
import { SeatMap, BookingSummary } from "@/components/seats";
import { Loading } from "@/components/common";
import { MAX_SEATS_PER_BOOKING } from "@/constants";
import { formatCurrency } from "@/utils";
import type { SeatRow, Seat } from "@/types";

import { seatService } from "@/services/seat";

const POLLING_INTERVAL = 5000;
const isAuthenticated = true;

export const SeatSelectionPage: React.FC = () => {
  const { showId } = useParams<{ showId: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { showSuccess, showError, showWarning } = useNotification();

  const {
    selectedMovie,
    selectedTheatre,
    selectedShow,
    selectedSeats,
    seatLock,
    lockExpiresAt,
  } = useSelector((state: RootState) => state.booking);

  const pricingTotal = useSelector(selectTotalAmount);

  const [seatLayout, setSeatLayout] = useState<SeatRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [locking, setLocking] = useState(false);

  const sessionIdRef = useRef<string>(
    sessionStorage.getItem("seatLockSession") || crypto.randomUUID()
  );

  useEffect(() => {
    sessionStorage.setItem("seatLockSession", sessionIdRef.current);
  }, []);

  const loadSeats = useCallback(async () => {
    if (!showId) return;

    try {
      const layout = await seatService.getSeatLayout(showId);
      if (!layout) {
        showError("Failed to load seat layout");
        return;
      }
      setSeatLayout(layout.rows);
    } catch {
      showError("Unable to load seats");
    }
  }, [showId, showError]);

  useEffect(() => {
    setLoading(true);
    loadSeats().finally(() => setLoading(false));
  }, [loadSeats]);

  useEffect(() => {
    if (!showId) return;

    const interval = setInterval(() => {
      loadSeats();
    }, POLLING_INTERVAL);

    return () => clearInterval(interval);
  }, [showId, loadSeats]);

  const handleSeatToggle = useCallback(
    async (seat: Seat) => {
      if (!isAuthenticated) {
        showWarning("Please sign in to select seats");
        return;
      }

      if (seatLock) {
        showWarning(
          "Seats are reserved. Please complete payment or wait for the timer to expire."
        );
        return;
      }

      const isCurrentlySelected = selectedSeats.some((s) => s.id === seat.id);

      if (isCurrentlySelected) {
        dispatch(removeSeat(seat.id));
      } else {
        if (selectedSeats.length >= MAX_SEATS_PER_BOOKING) {
          showWarning(`Maximum ${MAX_SEATS_PER_BOOKING} seats allowed`);
          return;
        }
        dispatch(addSeat(seat));
      }
    },
    [dispatch, selectedSeats, seatLock, showWarning]
  );

const handleProceed = async () => {
  if (selectedSeats.length === 0) {
    showError("Please select at least one seat");
    return;
  }

  if (seatLock) {
    navigate(`/booking/details/${seatLock.lockId}`);
    return;
  }

  setLocking(true);
  try {
    const res = await seatService.lockSeats({
      showId: showId!,
      seatIds: selectedSeats.map((s) => s.id),
      sessionId: sessionIdRef.current,
    });

    console.log('=== LOCK RESPONSE ===', res);

    if (!res || !res.success || !res.data) {
      throw new Error(res?.error?.message || "Failed to lock seats");
    }

    dispatch(setSeatLock(res.data));
    showSuccess("Seats reserved successfully");
    navigate(`/booking/details/${res.data.lockId}`);
  } catch (error: unknown) {
    console.error("Lock error:", error);
    showError(error instanceof Error ? error.message : "Unable to reserve seats");
    await loadSeats();
    dispatch(clearSeats());
  } finally {
    setLocking(false);
  }
};

  if (loading) {
    return <Loading fullScreen message="Loading seat layout..." />;
  }

  const formatTimeRemaining = (expiresAt: string) => {
    const now = new Date().getTime();
    const expires = new Date(expiresAt).getTime();
    const diff = Math.max(0, Math.floor((expires - now) / 1000));
    const mins = Math.floor(diff / 60);
    const secs = diff % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#0a0a0a",
        pb: 6,
      }}
    >
      {/* Header */}
      <Box
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          bgcolor: "rgba(10, 10, 10, 0.95)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              py: 2.5,
              gap: 3,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <IconButton
                onClick={() => navigate(-1)}
                sx={{
                  color: "rgba(255, 255, 255, 0.7)",
                  "&:hover": {
                    bgcolor: "rgba(255, 255, 255, 0.05)",
                    color: "white",
                  },
                }}
              >
                <ArrowBackIcon />
              </IconButton>

              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    color: "white",
                    fontSize: "1.125rem",
                  }}
                >
                  {selectedMovie?.title || "Select Your Seats"}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "rgba(255, 255, 255, 0.5)",
                    fontSize: "0.875rem",
                  }}
                >
                  {selectedTheatre?.name || "Theatre"} • Screen{" "}
                  {selectedShow?.screenNumber || ""}
                </Typography>
              </Box>
            </Box>

            {lockExpiresAt && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  px: 2.5,
                  py: 1.5,
                  bgcolor: "rgba(220, 38, 38, 0.1)",
                  border: "1px solid rgba(220, 38, 38, 0.3)",
                  borderRadius: 1.5,
                }}
              >
                <AccessTimeIcon sx={{ fontSize: 20, color: "#dc2626" }} />
                <Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: "monospace",
                      fontWeight: 700,
                      color: "#dc2626",
                      lineHeight: 1,
                    }}
                  >
                    {formatTimeRemaining(lockExpiresAt)}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "rgba(220, 38, 38, 0.8)",
                      fontSize: "0.65rem",
                    }}
                  >
                    Time remaining
                  </Typography>
                </Box>
              </Box>
            )}
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Grid container spacing={3}>
          {/* Seat Map */}
          <Grid item xs={12} md={8}>
            <Paper
              elevation={0}
              sx={{
                bgcolor: "rgba(18, 18, 18, 0.8)",
                borderRadius: 2,
                border: "1px solid rgba(255, 255, 255, 0.08)",
                p: 4,
              }}
            >
              <SeatMap
                rows={seatLayout}
                selectedSeats={selectedSeats}
                onSeatToggle={handleSeatToggle}
                disabled={!!seatLock}
                currentSessionId={sessionIdRef.current}
              />
            </Paper>
          </Grid>

          {/* Booking Summary */}
          <Grid item xs={12} md={4}>
            <Box sx={{ position: "sticky", top: 100 }}>
              <Paper
                elevation={0}
                sx={{
                  bgcolor: "rgba(18, 18, 18, 0.8)",
                  borderRadius: 2,
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  p: 3,
                  mb: 2,
                }}
              >
                <BookingSummary
                  movie={selectedMovie}
                  theatre={selectedTheatre}
                  show={selectedShow}
                  selectedSeats={selectedSeats}
                />
              </Paper>

              <Button
                variant="contained"
                fullWidth
                size="large"
                onClick={handleProceed}
                disabled={selectedSeats.length === 0 || locking}
                sx={{
                  py: 1.75,
                  fontSize: "0.9375rem",
                  fontWeight: 600,
                  borderRadius: 1.5,
                  bgcolor:
                    selectedSeats.length > 0
                      ? "#dc2626"
                      : "rgba(255, 255, 255, 0.05)",
                  color:
                    selectedSeats.length > 0
                      ? "white"
                      : "rgba(255, 255, 255, 0.3)",
                  textTransform: "none",
                  boxShadow: "none",
                  "&:hover": {
                    bgcolor:
                      selectedSeats.length > 0
                        ? "#b91c1c"
                        : "rgba(255, 255, 255, 0.05)",
                    boxShadow: "none",
                  },
                  "&:disabled": {
                    bgcolor: "rgba(255, 255, 255, 0.05)",
                    color: "rgba(255, 255, 255, 0.3)",
                  },
                }}
              >
                {locking
                  ? "Reserving Seats..."
                  : selectedSeats.length === 0
                  ? "Select Seats to Continue"
                  : seatLock
                  ? `Continue to Payment`
                  : `Continue — ${formatCurrency(pricingTotal)}`}
              </Button>

              {selectedSeats.length > 0 && !seatLock && (
                <Typography
                  variant="caption"
                  sx={{
                    display: "block",
                    textAlign: "center",
                    color: "rgba(255, 255, 255, 0.4)",
                    mt: 1.5,
                    fontSize: "0.75rem",
                  }}
                >
                  Seats will be held for 10 minutes
                </Typography>
              )}

              {seatLock && (
                <Box
                  sx={{
                    mt: 2,
                    p: 1.5,
                    bgcolor: "rgba(34, 197, 94, 0.1)",
                    border: "1px solid rgba(34, 197, 94, 0.3)",
                    borderRadius: 1.5,
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      display: "block",
                      textAlign: "center",
                      color: "#22c55e",
                      fontWeight: 600,
                      fontSize: "0.75rem",
                    }}
                  >
                    ✓ Seats reserved
                  </Typography>
                </Box>
              )}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default SeatSelectionPage;