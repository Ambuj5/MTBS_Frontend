 export interface SeatLock {
  lockId: string;
  lockedSeats: string[];
  expiresAt: string;
}
 
export interface SeatExtendLockRequest {
  lockId: string;
  sessionId: string;
  additionalMinutes: number;
}
