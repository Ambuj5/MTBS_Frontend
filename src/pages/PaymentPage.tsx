import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Grid,
  Divider,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
} from "@mui/material";
import PaymentIcon from "@mui/icons-material/Payment";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store";
import { clearSeats, setSeatLock } from "@/store/booking";

import { useNotification } from "@/contexts";
import { Loading, CountdownTimer } from "@/components/common";
import { formatCurrency } from "@/utils";
import { razorpayService } from "@/services/razorpay";
import { seatService } from "@/services/seat";

export const PaymentPage: React.FC = () => {
  const { lockId } = useParams<{ lockId: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { showSuccess, showError } = useNotification();

  const {
    selectedMovie,
    selectedTheatre,
    selectedShow,
    selectedSeats,
    lockExpiresAt,
  } = useSelector((state: RootState) => state.booking);

  const [processing, setProcessing] = useState(false);
  const [razorpayKey, setRazorpayKey] = useState("");
  const [userDetails, setUserDetails] = useState<{
    name: string;
    email: string;
    phone: string;
  } | null>(null);
  const [retryDialog, setRetryDialog] = useState(false);
  const [paymentError, setPaymentError] = useState<string>("");

  useEffect(() => {
    const details = sessionStorage.getItem("userDetails");
    if (details) {
      setUserDetails(JSON.parse(details));
    } else {
      navigate(`/booking/details/${lockId}`);
    }
  }, [lockId, navigate]);

  useEffect(() => {
    window.addEventListener("blur", () => {
      console.log("blur popup opened");
    });
  }, []);

  useEffect(() => {
    const initRazorpay = async () => { 

      const loaded = await razorpayService.loadScript(); 

      if (!loaded) {
        showError("Failed to load Razorpay SDK");
        return;
      }

      const key = import.meta.env.VITE_RAZORPAY_KEY_ID;
      if (!key) {
        throw new Error("RAZORPAY_KEY_ID is not configured");
      } 
      setRazorpayKey(key);
    };

    initRazorpay();
  }, []);

  const sessionId = sessionStorage.getItem("seatSessionId");
  const baseAmount = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);
  const convenienceFee = baseAmount * 0.03;
  const taxes = convenienceFee * 0.18;
  const totalAmount = baseAmount + convenienceFee + taxes;

  const handleExpire = async () => {
    showError("Seat reservation expired");
    try {
      if (lockId && sessionId) {
        await seatService.unlockSeats({ lockId, sessionId });
      }
    } catch {}
    dispatch(clearSeats());
    dispatch(setSeatLock(null));
    navigate("/");
  };

  const processPayment = async () => {
    console.log("[PAY] processPayment clicked");

    if (processing || !userDetails || !lockId) {
      console.warn("[PAY] blocked", { processing, userDetails, lockId });
      return;
    }

    if (!window.Razorpay) {
      showError("Razorpay SDK not loaded");
      return;
    }

    setProcessing(true);
    setPaymentError("");

    try {
      console.log("[PAY] creating order...");
      const orderData = await razorpayService.createOrder(lockId, totalAmount);
      console.log("[PAY] order created:", orderData);

      const options = {
        key: razorpayKey,
        amount: orderData.amount,
        currency: orderData.currency,
        order_id: orderData.orderId,
        name: "CineBook",
        description: `${selectedMovie?.title} - ${selectedSeats.length} seat(s)`,
        prefill: {
          name: userDetails.name,
          email: userDetails.email,
          contact: userDetails.phone,
        },
        theme: { color: "#dc2626" },
        modal: {
          ondismiss: () => {
            console.log("[RZP] popup dismissed");
            setProcessing(false);
            setRetryDialog(true);
          },
        },
      };

      console.log("[RZP] creating Razorpay instance", options);

      const razorpay = new window.Razorpay({
        ...options,
        handler: async (response: any) => {
          console.log("[RZP] handler called:", response);

          await verifyPayment(response);
        },
      });

      console.log("[RZP] opening popup...");
      razorpay.open();
      console.log("[RZP] popup open() called");
    } catch (e) {
      console.error("[PAY] failed", e);
      setPaymentError("Failed to initiate payment");
      setRetryDialog(true);
      setProcessing(false);
    }
  };

  const verifyPayment = async (response: any) => {
    if (
      !userDetails ||
      !selectedShow ||
      !selectedTheatre ||
      !selectedMovie ||
      !lockId
    ) {
      return;
    }

    try {
      const result = await razorpayService.verifyPayment(
        {
          showId: selectedShow.id,
          theatreId: selectedTheatre.id,
          movieId: selectedMovie.id,
          seatIds: selectedSeats.map((s) => s.id),
          seatLockId: lockId,
          userEmail: userDetails.email,
          userName: userDetails.name,
          userPhone: userDetails.phone,
        },
        response.razorpay_payment_id,
        response.razorpay_order_id,
        response.razorpay_signature
      );

      if (!result.success || !result.data) {
        throw new Error(result.error?.message || "Payment verification failed");
      }

      const payment = result.data;

      showSuccess(payment.message);

      dispatch(clearSeats());
      dispatch(setSeatLock(null));
      sessionStorage.removeItem("userDetails");
      navigate(`/booking-success/${payment.bookingId}`);
    } catch (error: any) {
      setPaymentError(error?.message || "Payment verification failed");
      setRetryDialog(true);
    } finally {
      setProcessing(false);
    }
  };

  const handleRetry = () => {
    setRetryDialog(false);
    setPaymentError("");
    processPayment();
  };

  const handleCancel = async () => {
    try {
      if (lockId && sessionId) {
        await seatService.unlockSeats({
          lockId,
          sessionId,
        });
      }
    } catch (e) {
      console.warn("Failed to unlock seats", e);
    } finally {
      dispatch(clearSeats());
      dispatch(setSeatLock(null));
      setRetryDialog(false);
      navigate("/");
    }
  };

  if (!selectedShow || selectedSeats.length === 0 || !userDetails) {
    return <Loading fullScreen message="Loading payment details..." />;
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#0a0a0a", py: 4 }}>
      <Container maxWidth="md">
        {lockExpiresAt && (
          <Box sx={{ mb: 3 }}>
            <CountdownTimer
              expiresAt={lockExpiresAt}
              onExpire={handleExpire}
              compact
            />
          </Box>
        )}

        <Grid container spacing={3}>
          <Grid item xs={12} md={7}>
            <Paper
              elevation={0}
              sx={{
                bgcolor: "rgba(18, 18, 18, 0.8)",
                borderRadius: 2,
                border: "1px solid rgba(255, 255, 255, 0.08)",
                p: 3,
              }}
            >
              <Typography
                variant="h6"
                sx={{ color: "white", mb: 3, fontWeight: 600 }}
              >
                Payment via Razorpay
              </Typography>

              <Alert
                severity="info"
                sx={{
                  bgcolor: "rgba(59, 130, 246, 0.1)",
                  border: "1px solid rgba(59, 130, 246, 0.3)",
                  color: "#60a5fa",
                  "& .MuiAlert-icon": { color: "#60a5fa" },
                  mb: 3,
                }}
              >
                You will be redirected to Razorpay's secure payment gateway
              </Alert>

              <Box
                sx={{
                  p: 3,
                  borderRadius: 2,
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  bgcolor: "rgba(255, 255, 255, 0.02)",
                }}
              >
                <Typography
                  variant="caption"
                  sx={{ color: "rgba(255, 255, 255, 0.5)" }}
                >
                  Booking for
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ color: "white", fontWeight: 600, mb: 1 }}
                >
                  {userDetails.name}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "rgba(255, 255, 255, 0.7)" }}
                >
                  {userDetails.email}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "rgba(255, 255, 255, 0.7)" }}
                >
                  {userDetails.phone}
                </Typography>
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} md={5}>
            <Paper
              elevation={0}
              sx={{
                bgcolor: "rgba(18, 18, 18, 0.8)",
                borderRadius: 2,
                border: "1px solid rgba(255, 255, 255, 0.08)",
                p: 3,
                position: "sticky",
                top: 20,
              }}
            >
              <Typography
                variant="h6"
                sx={{ color: "white", mb: 2, fontWeight: 600 }}
              >
                Booking Summary
              </Typography>

              <Box sx={{ mb: 2 }}>
                <Typography
                  variant="body2"
                  sx={{ color: "rgba(255, 255, 255, 0.7)", mb: 0.5 }}
                >
                  {selectedMovie?.title}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: "rgba(255, 255, 255, 0.5)" }}
                >
                  {selectedTheatre?.name}
                </Typography>
              </Box>

              <Divider
                sx={{ my: 2, borderColor: "rgba(255, 255, 255, 0.08)" }}
              />

              <Box sx={{ mb: 2 }}>
                <Typography
                  variant="caption"
                  sx={{ color: "rgba(255, 255, 255, 0.5)" }}
                >
                  Seats
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1 }}>
                  {selectedSeats.map((seat) => (
                    <Box
                      key={seat.id}
                      sx={{
                        px: 1.5,
                        py: 0.5,
                        bgcolor: "rgba(255, 255, 255, 0.08)",
                        borderRadius: 1,
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        color: "white",
                        fontFamily: "monospace",
                      }}
                    >
                      {seat.row}
                      {seat.number}
                    </Box>
                  ))}
                </Box>
              </Box>

              <Divider
                sx={{ my: 2, borderColor: "rgba(255, 255, 255, 0.08)" }}
              />

              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography
                    variant="body2"
                    sx={{ color: "rgba(255, 255, 255, 0.5)" }}
                  >
                    Tickets ({selectedSeats.length})
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "white", fontWeight: 500 }}
                  >
                    {formatCurrency(baseAmount)}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography
                    variant="body2"
                    sx={{ color: "rgba(255, 255, 255, 0.5)" }}
                  >
                    Convenience Fee
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "white", fontWeight: 500 }}
                  >
                    {formatCurrency(convenienceFee)}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography
                    variant="body2"
                    sx={{ color: "rgba(255, 255, 255, 0.5)" }}
                  >
                    GST
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "white", fontWeight: 500 }}
                  >
                    {formatCurrency(taxes)}
                  </Typography>
                </Box>

                <Divider
                  sx={{ my: 1, borderColor: "rgba(255, 255, 255, 0.08)" }}
                />

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ color: "white", fontWeight: 600 }}
                  >
                    Total
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{ color: "white", fontWeight: 700 }}
                  >
                    {formatCurrency(totalAmount)}
                  </Typography>
                </Box>
              </Box>

              <Button
                fullWidth
                variant="contained"
                size="large"
                onClick={processPayment}
                disabled={processing}
                startIcon={
                  processing ? <CircularProgress size={20} /> : <PaymentIcon />
                }
                sx={{
                  mt: 3,
                  py: 1.75,
                  bgcolor: "#dc2626",
                  color: "white",
                  fontWeight: 600,
                  fontSize: "0.9375rem",
                  textTransform: "none",
                  borderRadius: 1.5,
                  "&:hover": { bgcolor: "#b91c1c" },
                  "&:disabled": {
                    bgcolor: "rgba(255, 255, 255, 0.05)",
                    color: "rgba(255, 255, 255, 0.3)",
                  },
                }}
              >
                {processing
                  ? "Processing..."
                  : `Pay ${formatCurrency(totalAmount)}`}
              </Button>
            </Paper>
          </Grid>
        </Grid>

        {/* Retry Dialog */}
        <Dialog
          open={retryDialog}
          onClose={() => setRetryDialog(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              bgcolor: "rgba(18, 18, 18, 0.98)",
              borderRadius: 3,
              border: "1px solid rgba(255, 255, 255, 0.08)",
            },
          }}
        >
          <DialogTitle sx={{ textAlign: "center", pt: 4 }}>
            <Box
              sx={{
                width: 60,
                height: 60,
                borderRadius: "50%",
                bgcolor: "rgba(239, 68, 68, 0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
              }}
            >
              <ErrorOutlineIcon sx={{ fontSize: 32, color: "#ef4444" }} />
            </Box>
            <Typography
              component="span"
              variant="h6"
              sx={{ color: "white", fontWeight: 600 }}
            >
              Payment Failed
            </Typography>
          </DialogTitle>

          <DialogContent>
            <Typography
              variant="body2"
              sx={{
                color: "rgba(255, 255, 255, 0.7)",
                textAlign: "center",
                mb: 2,
              }}
            >
              {paymentError || "Something went wrong with your payment"}
            </Typography>
            <Alert severity="info" sx={{ mt: 2 }}>
              Your seats are still reserved. You can retry the payment.
            </Alert>
          </DialogContent>

          <DialogActions sx={{ p: 3, pt: 0, gap: 2 }}>
            <Button
              fullWidth
              variant="outlined"
              onClick={handleCancel}
              sx={{
                color: "white",
                borderColor: "rgba(255, 255, 255, 0.2)",
              }}
            >
              Cancel Booking
            </Button>
            <Button
              fullWidth
              variant="contained"
              onClick={handleRetry}
              sx={{
                bgcolor: "#dc2626",
                "&:hover": { bgcolor: "#b91c1c" },
              }}
            >
              Retry Payment
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};
