import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Divider,
  Alert,
  Chip,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RefreshIcon from "@mui/icons-material/Refresh";
import CancelIcon from "@mui/icons-material/Cancel";
import { useNotification } from "@/contexts";
import { QRScanner } from "@/components/qr";
import type { QRVerificationResponse } from "@/types";
import { formatDate, formatTime } from "@/utils";
import { ticketService } from "@/services";

export const QRVerificationPage: React.FC = () => {
  const { showSuccess, showError } = useNotification();
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<QRVerificationResponse | null>(null);

  const handleScan = async (ticketId: string, theatreId: string, verifiedBy: string) => {
    setIsProcessing(true);
    setResult(null);

    try {
      const response = await ticketService.verifyQR({
        ticketId,
        theatreId,
        verifiedBy,
        markAsUsed: true,
      });

      setResult(response);

      if (response.isValid) {
        showSuccess("✅ Valid Ticket - Entry Allowed");
      } else {
        showError(response.message || "Invalid ticket");
      }
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : "Verification failed";
      showError(errorMsg);
      setResult({
        isValid: false,
        message: errorMsg,
        validationErrors: ["Unable to verify ticket"]
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const formatSeats = (seats: any[]) => {
    if (!seats || seats.length === 0) return "N/A";
    return seats.map(s => `${s.row}${s.number}`).join(", ");
  };

  return (
    <Box sx={{ minHeight: "100vh", py: 6, backgroundColor: "background.default" }}>
      <Container maxWidth="sm">
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Ticket Verification
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Scan QR code or enter ticket ID manually
          </Typography>
        </Box>

        <Alert severity="info" sx={{ mb: 4 }}>
          <strong>Theatre Staff Mode</strong> - Verify tickets before allowing entry
        </Alert>

        {/* Verification Result */}
        {result && (
          <Paper
            elevation={3}
            sx={{
              p: 3,
              mb: 4,
              border: "2px solid",
              borderColor: result.isValid ? "success.main" : "error.main",
              backgroundColor: result.isValid 
                ? "rgba(46, 125, 50, 0.05)" 
                : "rgba(211, 47, 47, 0.05)"
            }}
          >
            {/* Success/Error Header */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
              {result.isValid ? (
                <>
                  <CheckCircleIcon sx={{ fontSize: 56, color: "success.main" }} />
                  <Box>
                    <Typography variant="h5" fontWeight={700} color="success.main">
                      ✅ Valid Ticket
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Entry Allowed
                    </Typography>
                  </Box>
                </>
              ) : (
                <>
                  <CancelIcon sx={{ fontSize: 56, color: "error.main" }} />
                  <Box>
                    <Typography variant="h5" fontWeight={700} color="error.main">
                      ❌ Invalid Ticket
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Entry Denied
                    </Typography>
                  </Box>
                </>
              )}
            </Box>

            {/* Error Messages */}
            {!result.isValid && result.validationErrors && result.validationErrors.length > 0 && (
              <Alert severity="error" sx={{ mb: 2 }}>
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                  Validation Errors:
                </Typography>
                <List dense>
                  {result.validationErrors.map((error, idx) => (
                    <ListItem key={idx} sx={{ py: 0 }}>
                      <ListItemText primary={`• ${error}`} />
                    </ListItem>
                  ))}
                </List>
              </Alert>
            )}

            {/* Ticket Details (if valid) */}
            {result.isValid && result.ticket && (
              <>
                <Divider sx={{ my: 2 }} />
                
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  {result.ticket.movie?.title || "Movie Title"}
                </Typography>

                <Box sx={{ mt: 2 }}>
                  {[
                    {
                      label: "Ticket Number",
                      value: result.ticket.ticketNumber
                    },
                    {
                      label: "Theatre",
                      value: result.ticket.theatre?.name || "N/A"
                    },
                    {
                      label: "Show Time",
                      value: result.ticket.show?.showTime 
                        ? `${formatDate(result.ticket.show.showTime)}, ${formatTime(result.ticket.show.showTime)}`
                        : "N/A"
                    },
                    {
                      label: "Seats",
                      value: formatSeats(result.ticket.seats)
                    },
                    {
                      label: "Total Guests",
                      value: `${result.ticket.seats?.length || 0} Person(s)`
                    },
                    {
                      label: "Status",
                      value: result.ticket.status || "Valid"
                    }
                  ].map(({ label, value }) => (
                    <Box
                      key={label}
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        mb: 1.5,
                        py: 0.5
                      }}
                    >
                      <Typography variant="body2" color="text.secondary">
                        {label}
                      </Typography>
                      <Typography variant="body2" fontWeight={500}>
                        {value}
                      </Typography>
                    </Box>
                  ))}
                </Box>

                <Chip
                  label={`Booking ID: ${result.ticket.bookingId}`}
                  size="small"
                  sx={{ mt: 2 }}
                  color="primary"
                  variant="outlined"
                />

                {result.verifiedAt && (
                  <Typography variant="caption" display="block" sx={{ mt: 2 }} color="text.secondary">
                    Verified at: {new Date(result.verifiedAt).toLocaleString()}
                  </Typography>
                )}
              </>
            )}

            {/* Scan Another Button */}
            <Button
              variant="outlined"
              fullWidth
              startIcon={<RefreshIcon />}
              onClick={() => setResult(null)}
              sx={{ mt: 3 }}
            >
              Verify Another Ticket
            </Button>
          </Paper>
        )}

        {/* QR Scanner */}
        {!result && (
          <QRScanner onScan={handleScan} isProcessing={isProcessing} />
        )}
      </Container>
    </Box>
  );
};

