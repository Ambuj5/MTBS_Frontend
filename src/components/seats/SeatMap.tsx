import React, { useMemo } from "react";
import { Box, Typography, Tooltip, Paper } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import type { Seat, SeatRow, SeatCategory } from "@/types";
import { MAX_SEATS_PER_BOOKING } from "@/constants";
import { formatCurrency } from "@/utils";

interface SeatMapProps {
  rows: SeatRow[];
  selectedSeats: Seat[];
  onSeatToggle: (seat: Seat) => void;
  disabled?: boolean;
  maxSeats?: number;
  currentSessionId?: string;
}

const CATEGORY_COLORS = {
  PLATINUM: '#dc2626',
  GOLD: '#f59e0b',
  SILVER: '#6b7280',
};

export const SeatMap: React.FC<SeatMapProps> = ({
  rows,
  selectedSeats,
  onSeatToggle,
  disabled = false,
  maxSeats = MAX_SEATS_PER_BOOKING,
  currentSessionId,
}) => {
  const selectedSeatIds = useMemo(
    () => new Set(selectedSeats.map((s) => s.id)),
    [selectedSeats]
  );

  const isSeatClickable = (seat: Seat): boolean => {
    if (disabled) return false;
    if (seat.status === "Booked") return false;
    if (seat.status === "Locked" && seat.lockSessionId === currentSessionId) return true;
    if (seat.status === "Locked") return false;
    if (selectedSeatIds.has(seat.id)) return true;
    if (selectedSeats.length >= maxSeats) return false;
    return seat.status === "Available";
  };

  const getSeatState = (seat: Seat) => {
    const isSelected = selectedSeatIds.has(seat.id);
    const isLockedByMe = seat.status === "Locked" && seat.lockSessionId === currentSessionId;
    
    if (isSelected || isLockedByMe) return 'selected';
    if (seat.status === "Booked") return 'booked';
    if (seat.status === "Locked") return 'locked';
    return 'available';
  };

  const rowsByCategory = useMemo(() => {
    const categories: Record<SeatCategory, SeatRow[]> = {
      PLATINUM: [],
      GOLD: [],
      SILVER: [],
    };

    rows.forEach((row) => {
      const key = row.category?.toUpperCase();
      if (key === "PLATINUM" || key === "GOLD" || key === "SILVER") {
        categories[key].push(row);
      }
    });
    return categories;
  }, [rows]);

  return (
    <Box>
      {/* Screen */}
      <Box sx={{ mb: 8 }}>
        <Box
          sx={{
            height: 2,
            background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.3) 50%, transparent 100%)',
            borderRadius: 1,
            mb: 1,
          }}
        />
        <Typography
          variant="caption"
          sx={{
            display: "block",
            textAlign: "center",
            mt: 2,
            color: "rgba(255, 255, 255, 0.4)",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            fontSize: "0.7rem",
            fontWeight: 500,
          }}
        >
          Screen
        </Typography>
      </Box>

      {/* Seat Categories - Reversed order */}
      {(['SILVER', 'GOLD', 'PLATINUM'] as SeatCategory[]).map((category) => {
        const categoryRows = rowsByCategory[category];
        if (categoryRows.length === 0) return null;

        const color = CATEGORY_COLORS[category];
        const price = categoryRows[0]?.seats[0]?.price || 0;

        return (
          <Box key={category} sx={{ mb: 6 }}>
            {/* Category Header - Minimal */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                mb: 2.5,
                pb: 1.5,
                borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  color: 'rgba(255, 255, 255, 0.7)',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                }}
              >
                {category}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: 'rgba(255, 255, 255, 0.6)',
                  fontWeight: 500,
                  fontSize: '0.875rem',
                }}
              >
                {formatCurrency(price)}
              </Typography>
            </Box>

            {/* Seats Grid */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
              {categoryRows.map((row) => (
                <Box
                  key={row.rowLabel}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 1,
                  }}
                >
                  {/* Left Label */}
                  <Box
                    sx={{
                      minWidth: 28,
                      height: 28,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        fontWeight: 600,
                        color: 'rgba(255, 255, 255, 0.4)',
                        fontSize: '0.75rem',
                      }}
                    >
                      {row.rowLabel}
                    </Typography>
                  </Box>

                  {/* Seats */}
                  <Box sx={{ display: 'flex', gap: 1, flex: 1, justifyContent: 'center' }}>
                    {row.seats.map((seat, index) => {
                      const hasGapBefore = index > 0 && seat.number - row.seats[index - 1].number > 1;
                      const clickable = isSeatClickable(seat);
                      const state = getSeatState(seat);

                      return (
                        <React.Fragment key={seat.id}>
                          {hasGapBefore && <Box sx={{ width: 20 }} />}

                          <Tooltip
                            title={
                              state === 'locked'
                                ? 'Held by another user'
                                : state === 'booked'
                                ? 'Already booked'
                                : `${seat.row}${seat.number} • ${formatCurrency(seat.price)}`
                            }
                            arrow
                          >
                            <Box
                              component="button"
                              onClick={() => clickable && onSeatToggle(seat)}
                              disabled={!clickable}
                              sx={{
                                width: 28,
                                height: 28,
                                borderRadius: '4px',
                                border: '1.5px solid',
                                borderColor: state === 'selected' ? color : 
                                            state === 'booked' ? 'rgba(255, 255, 255, 0.15)' :
                                            state === 'locked' ? 'rgba(251, 146, 60, 0.5)' :
                                            color,
                                bgcolor: state === 'selected' ? color : 
                                        state === 'booked' ? 'rgba(255, 255, 255, 0.08)' :
                                        state === 'locked' ? 'rgba(251, 146, 60, 0.2)' :
                                        'transparent',
                                cursor: clickable ? 'pointer' : 'not-allowed',
                                opacity: state === 'booked' ? 0.4 : state === 'locked' ? 0.6 : 1,
                                position: 'relative',
                                transition: 'all 0.15s ease',
                                '&:hover:not(:disabled)': {
                                  transform: 'scale(1.1)',
                                },
                              }}
                            >
                              <Typography
                                variant="caption"
                                sx={{
                                  fontSize: '0.65rem',
                                  fontWeight: 600,
                                  color: state === 'selected' ? 'white' : 
                                         state === 'booked' ? 'rgba(255, 255, 255, 0.3)' :
                                         state === 'locked' ? '#fb923c' :
                                         color,
                                }}
                              >
                                {seat.number}
                              </Typography>

                              {state === 'selected' && (
                                <CheckCircleIcon
                                  sx={{
                                    position: 'absolute',
                                    top: -6,
                                    right: -6,
                                    fontSize: 14,
                                    color: '#22c55e',
                                    bgcolor: '#0a0a0a',
                                    borderRadius: '50%',
                                    padding: 0.25,
                                  }}
                                />
                              )}
                            </Box>
                          </Tooltip>
                        </React.Fragment>
                      );
                    })}
                  </Box>

                  {/* Right Label */}
                  <Box
                    sx={{
                      minWidth: 28,
                      height: 28,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        fontWeight: 600,
                        color: 'rgba(255, 255, 255, 0.4)',
                        fontSize: '0.75rem',
                      }}
                    >
                      {row.rowLabel}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        );
      })}

      {/* Legend */}
      <Paper
        elevation={0}
        sx={{
          display: 'flex',
          justifyContent: 'center',
          gap: 4,
          p: 2.5,
          mt: 6,
          bgcolor: 'rgba(255, 255, 255, 0.02)',
          borderRadius: 2,
          border: '1px solid rgba(255, 255, 255, 0.05)',
        }}
      >
        {[
          { label: 'Available', border: '#dc2626', filled: false },
          { label: 'Selected', border: '#dc2626', filled: true },
          { label: 'Sold', border: 'rgba(255, 255, 255, 0.15)', filled: true },
        ].map(({ label, border, filled }) => (
          <Box key={label} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 24,
                height: 24,
                borderRadius: '4px',
                backgroundColor: filled ? border : 'transparent',
                border: '1.5px solid',
                borderColor: border,
              }}
            />
            <Typography 
              variant="caption" 
              sx={{ 
                fontWeight: 500, 
                color: 'rgba(255, 255, 255, 0.6)',
                fontSize: '0.75rem',
              }}
            >
              {label}
            </Typography>
          </Box>
        ))}
      </Paper>
    </Box>
  );
};

export default SeatMap;


