import { api } from "@/api";
import { API_ENDPOINTS } from "@/constants";
import type { ApiResponse } from "@/types";
import type { PaymentVerificationResult } from "@/types/payment";

/* =====================================================
   Razorpay Types
   ===================================================== */

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  order_id: string;
  name: string;
  description: string;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  theme: {
    color: string;
  };
  handler: (response: RazorpayResponse) => void;
  modal: {
    ondismiss: () => void;
  };
}

interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => {
      open: () => void;
    };
  }
}

/* =====================================================
   Razorpay Service
   ===================================================== */

export const razorpayService = {
  /* ---------- Load Razorpay Script ---------- */
  loadScript: (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const existingScript = document.getElementById("razorpay-sdk");
      if (existingScript) {
        waitForRazorpay(resolve);
        return;
      }

      const script = document.createElement("script");
      script.id = "razorpay-sdk";
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;

      script.onload = () => waitForRazorpay(resolve);
      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  },

 // Create Order
  createOrder: async (
    lockId: string,
    amount: number
  ): Promise<{ orderId: string; amount: number; currency: string }> => {
    const response = await api.post<{
      orderId: string;
      amount: number;
      currency: string;
    }>(API_ENDPOINTS.CREATE_ORDER, { lockId, amount });

    if (!response.data?.orderId) {
      throw new Error("Failed to create Razorpay order");
    }

    return response.data;
  },
 
  verifyPayment: async (
    bookingDetails: any,
    razorpayPaymentId: string,
    razorpayOrderId: string,
    razorpaySignature: string
  ): Promise<ApiResponse<PaymentVerificationResult>> => {
    return api.post<PaymentVerificationResult>(
      API_ENDPOINTS.VERIFY_PAYMENT,
      {
        bookingDetails,
        razorpayPaymentId,
        razorpayOrderId,
        razorpaySignature,
      }
    );
  },
};
 

function waitForRazorpay(resolve: (ready: boolean) => void) {
  let attempts = 0;

  const interval = setInterval(() => {
    attempts++;

    if (window.Razorpay) {
      clearInterval(interval);
      resolve(true);
    }

    if (attempts > 20) {
      clearInterval(interval);
      resolve(false);
    }
  }, 100);
}
