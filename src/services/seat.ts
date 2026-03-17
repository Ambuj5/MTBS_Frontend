import { api } from '@/api';
import { API_ENDPOINTS } from '@/constants';

import type { ApiResponse } from '@/types/api';
import type {
  SeatLayout,
  SeatLockRequest,
  SeatUnlockRequest,
} from '@/types/seat';

interface LockSeatsResponseData {
  success: boolean;
  lockId: string;
  lockedSeats: string[];
  expiresAt: string;
  message?: string | null;
  unavailableSeats?: string[] | null;
}

export const seatService = { 
  getSeatLayout: async (showId: string): Promise<SeatLayout | null> => {
    const res = await api.get<SeatLayout>(API_ENDPOINTS.SEAT_LAYOUT(showId));
    return res.data ?? null;
  },
 
lockSeats: async (
  request: SeatLockRequest
): Promise<ApiResponse<{ lockId: string; lockedSeats: string[]; expiresAt: string }>> => {
  try {
    const res = await api.post<LockSeatsResponseData>(
      API_ENDPOINTS.LOCK_SEATS,
      request
    );
 
    const lockData = res.data;
    
    if (!lockData || !lockData.success) {
      return {
        success: false,
        data: null,
        error: { 
          code: 'LOCK_FAILED', 
          message: lockData?.message || 'Failed to lock seats' 
        },
      };
    }

    return {
      success: true,
      data: {
        lockId: lockData.lockId,
        lockedSeats: lockData.lockedSeats,
        expiresAt: lockData.expiresAt,
      },
      error: null,
    };
  } catch (error: any) {
    return {
      success: false,
      data: null,
      error: {
        code: 'REQUEST_FAILED',
        message: error?.response?.data?.error?.message || error?.message || 'Failed to lock seats',
      },
    };
  }
}, 
  unlockSeats: async (request: SeatUnlockRequest): Promise<void> => {
    const res = await api.post<ApiResponse<null>>(
      API_ENDPOINTS.UNLOCK_SEATS,
      request
    );

    if (!res.data) {
      throw new Error('Empty response from unlock seats API');
    }

    if (!res.data.success) {
      throw new Error(res.data.error?.message ?? 'Failed to unlock seats');
    }
  },
};