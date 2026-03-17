import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Paper,
  CircularProgress,
  Alert,
  Button,
  Divider,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import { ticketService } from "@/services/ticket";
import { formatDate, formatTime } from "@/utils";

import type { Ticket } from "@/types/ticket";

export const BookingSuccessPage: React.FC = () => {
  const { bookingId } = useParams<{ bookingId: string }>();
  const navigate = useNavigate();

  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!bookingId) {
      setError("Invalid booking reference");
      setLoading(false);
      return;
    }

    const loadTicket = async () => {
      try {
        const ticketData = await ticketService.getTicketByBooking(bookingId);
        if (!ticketData) {
          throw new Error("Ticket not found");
        }

        setTicket(ticketData);
      } catch (err: any) {
        setError(err?.message || "Failed to load ticket");
      } finally {
        setLoading(false);
      }
    };

    loadTicket();
  }, [bookingId]);

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "80vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error || !ticket) {
    return (
      <Container maxWidth="sm" sx={{ mt: 6 }}>
        <Alert severity="error">{error || "Unable to load ticket"}</Alert>
        <Button
          sx={{ mt: 3 }}
          variant="contained"
          onClick={() => navigate("/")}
        >
          Go Home
        </Button>
      </Container>
    );
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#0a0a0a", py: 6 }}>
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            bgcolor: "rgba(18,18,18,0.9)",
            borderRadius: 3,
            border: "1px solid rgba(255,255,255,0.08)",
            p: 4,
          }}
        >
          {/* Header */}
          <Box sx={{ textAlign: "center", mb: 3 }}>
            <CheckCircleIcon sx={{ fontSize: 64, color: "#22c55e", mb: 1 }} />
            <Typography variant="h5" sx={{ color: "white", fontWeight: 700 }}>
              Booking Confirmed!
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "rgba(255,255,255,0.6)", mt: 1 }}
            >
              Your ticket has been successfully generated
            </Typography>
          </Box>

          <Divider sx={{ my: 3, borderColor: "rgba(255,255,255,0.08)" }} />

          {/* Ticket + QR Layout */}
          <Box
            sx={{
              display: "flex",
              gap: 3,
              alignItems: "flex-start",
              flexDirection: { xs: "column", sm: "row" },
            }}
          >
            {/* Left: Ticket Details */}
            <Box sx={{ flex: 1 }}>
              <Box sx={{ mb: 2 }}>
                <Typography
                  variant="caption"
                  sx={{ color: "rgba(255,255,255,0.5)" }}
                >
                  Ticket Number
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ color: "white", fontWeight: 600 }}
                >
                  {ticket.ticketNumber}
                </Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography
                  variant="caption"
                  sx={{ color: "rgba(255,255,255,0.5)" }}
                >
                  Theatre
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ color: "white", fontWeight: 600 }}
                >
                  {ticket.theatre?.name ?? "—"}
                </Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography
                  variant="caption"
                  sx={{ color: "rgba(255,255,255,0.5)" }}
                >
                  Show Time
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ color: "white", fontWeight: 600 }}
                >
                  {ticket.show?.showTime
                    ? `${formatDate(ticket.show.showTime)} • ${formatTime(
                        ticket.show.showTime
                      )}`
                    : "—"}
                </Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography
                  variant="caption"
                  sx={{ color: "rgba(255,255,255,0.5)" }}
                >
                  Seats
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ color: "white", fontWeight: 600 }}
                >
                  {Array.isArray(ticket.seats)
                    ? ticket.seats
                        .map((s: any) => `${s?.row ?? ""}${s?.number ?? ""}`)
                        .filter(Boolean)
                        .join(", ")
                    : "—"}
                </Typography>
              </Box>
            </Box>

            {/* Right: QR Code */}
            {ticket.qrCode && (
              <Box
                sx={{
                  textAlign: "center",
                  minWidth: 180,
                }}
              >
                <Typography
                  variant="caption"
                  sx={{ color: "rgba(255,255,255,0.5)" }}
                >
                  Scan at entrance
                </Typography>
                <Box sx={{ mt: 1 }}>
                  <img
                    src={ticket.qrCode}
                    alt="Ticket QR Code"
                    width={160}
                    style={{ borderRadius: 8 }}
                  />
                </Box>
              </Box>
            )}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};
