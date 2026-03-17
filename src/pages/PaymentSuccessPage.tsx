import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Divider,
  keyframes,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import HomeIcon from "@mui/icons-material/Home";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import { QRCodeSVG } from "qrcode.react";
import { useEffect } from "react";
import { ticketService } from "@/services";
import type { Ticket } from "@/types";
import { Loading } from "@/components/common";  
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/store";

import { resetBooking } from "@/store/booking";

import {
  formatCurrency,
  formatDate,
  formatTime,
  formatSeatsDisplay,
} from "@/utils";
import { ROUTES } from "@/constants";

/* ---------- Animations (UNCHANGED) ---------- */
const confetti = keyframes`
  0% { transform: translateY(0) rotate(0deg); opacity: 1; }
  100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
`;

const checkmark = keyframes`
  0% { transform: scale(0); opacity: 0; }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); opacity: 1; }
`;

export const PaymentSuccessPage: React.FC = () => {
  const { bookingId } = useParams<{ bookingId: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
const [ticket, setTicket] = useState<Ticket | null>(null);
const [loading, setLoading] = useState(true);

  useEffect(() => {
  if (!bookingId) return;

  ticketService.getTicketByBooking(bookingId)
    .then((t) => setTicket(t))
    .finally(() => setLoading(false));
}, [bookingId]);


  const colors = ["#e50914", "#ffd700", "#22c55e", "#3b82f6", "#a855f7"];
if (loading || !ticket) {
  return <Loading fullScreen message="Fetching your ticket..." />;
}

  return (
    <Box sx={{ minHeight: "100vh", py: 6, position: "relative", overflow: "hidden" }}>
      {/* Confetti */}
      {colors.map((color, ci) =>
        Array.from({ length: 10 }).map((_, i) => (
          <Box
            key={`${ci}-${i}`}
            sx={{
              position: "fixed",
              top: -20,
              left: `${ci * 20 + i * 2}%`,
              width: 10,
              height: 10,
              backgroundColor: color,
              borderRadius: i % 2 === 0 ? "50%" : 0,
              animation: `${confetti} ${3 + Math.random() * 2}s ease-out forwards`,
              animationDelay: `${Math.random() * 0.5}s`,
              zIndex: 0,
            }}
          />
        ))
      )}

      <Container maxWidth="sm" sx={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Box
            sx={{
              width: 100,
              height: 100,
              borderRadius: "50%",
              backgroundColor: "rgba(34, 197, 94, 0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 3,
              animation: `${checkmark} 0.5s ease-out forwards`,
            }}
          >
            <CheckCircleIcon sx={{ fontSize: 60, color: "success.main" }} />
          </Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Booking Confirmed!
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Your tickets have been booked successfully
          </Typography>
        </Box>

        {/* Ticket */}
        <Paper sx={{ overflow: "hidden", position: "relative" }}>
          <Box
            sx={{
              p: 3,
              background:
                "linear-gradient(135deg, rgba(229, 9, 20, 0.2) 0%, rgba(0, 0, 0, 0) 100%)",
            }}
          >
            <Box sx={{ display: "flex", gap: 2 }}>
              {ticket.movie.posterUrl && (
                <Box
                  component="img"
                  src={ticket.movie.posterUrl}
                  alt={ticket.movie.title}
                  sx={{
                    width: 80,
                    height: 120,
                    borderRadius: 2,
                    objectFit: "cover",
                  }}
                />
              )}
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  {ticket.movie.title || "Movie"}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {ticket.movie.language} • {ticket.movie.rating}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  {ticket.theatre.name}
                </Typography>
              </Box>
            </Box>
          </Box>

          <Box sx={{ p: 3 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Date
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {formatDate(ticket.show.showTime)}
                </Typography>
              </Box>
              <Box textAlign="right">
                <Typography variant="caption" color="text.secondary">
                  Time
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  { formatTime(ticket.show.showTime)}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Screen
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  Screen {ticket.show.screenNumber || 1}
                </Typography>
              </Box>
              <Box textAlign="right">
                <Typography variant="caption" color="text.secondary">
                  Seats
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {formatSeatsDisplay(ticket.seats)}
                </Typography>
              </Box>
            </Box>

            <Divider sx={{ my: 2, borderStyle: "dashed" }} />

            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography variant="body2" color="text.secondary">
                Total
              </Typography>
              <Typography variant="subtitle1" fontWeight={700}>
                {formatCurrency(ticket.totalAmount)}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ p: 3, textAlign: "center" }}>
            <Typography variant="overline" color="text.secondary" mb={2}>
              Scan at Entrance
            </Typography>
            <Box sx={{ display: "inline-block", p: 2, backgroundColor: "white" }}>
<QRCodeSVG value={ticket.qrData} size={160} level="H" />
            </Box>
            <Typography variant="caption" color="text.secondary" display="block">
              Ticket ID: {ticket.id}
            </Typography>
          </Box>
        </Paper>

        {/* Actions */}
        <Box sx={{ mt: 4, display: "flex", gap: 2 }}>
          <Button
            variant="outlined"
            fullWidth
            startIcon={<HomeIcon />}
            onClick={() => {
              dispatch(resetBooking());
              navigate(ROUTES.HOME);
            }}
          >
            Home
          </Button>
          <Button
            variant="contained"
            fullWidth
            startIcon={<ConfirmationNumberIcon />}
            onClick={() => navigate(ROUTES.MY_TICKETS)}
          >
            My Tickets
          </Button>
        </Box>
      </Container>
    </Box>
  );
};
