import React from 'react';
import { Box, Typography, Divider, Chip } from '@mui/material'; 
import type { Movie, Theatre, Show, Seat } from '@/types';
import { formatCurrency, formatDate, formatTime } from '@/utils';

interface BookingSummaryProps {
  movie?: Movie | null;
  theatre?: Theatre | null;
  show?: Show | null;
  selectedSeats: Seat[];
}

export const BookingSummary: React.FC<BookingSummaryProps> = ({
  movie,
  theatre,
  show,
  selectedSeats,
}) => {
  const baseAmount = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);
  const convenienceFee = baseAmount * 0.03;
  const taxes = convenienceFee * 0.18;
  const totalAmount = baseAmount + convenienceFee + taxes;
  
  return (
    <Box>
      {/* Header */}
      <Typography
        variant="h6"
        sx={{
          fontWeight: 600,
          color: 'white',
          mb: 3,
          fontSize: '1rem',
        }}
      >
        Booking Summary
      </Typography>

      {/* Movie Info */}
      {movie && (
        <Box sx={{ mb: 3 }}>
          <Typography 
            variant="caption" 
            sx={{ 
              color: 'rgba(255, 255, 255, 0.4)', 
              fontSize: '0.7rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              mb: 0.75,
              display: 'block',
            }}
          >
            Film
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 600, color: 'white', mb: 1 }}>
            {movie.title}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Chip
              label={movie.language}
              size="small"
              sx={{
                bgcolor: 'rgba(255, 255, 255, 0.08)',
                color: 'rgba(255, 255, 255, 0.7)',
                fontSize: '0.7rem',
                height: 22,
                fontWeight: 500,
              }}
            />
            <Chip
              label={movie.rating}
              size="small"
              sx={{
                bgcolor: 'rgba(220, 38, 38, 0.15)',
                color: '#dc2626',
                fontSize: '0.7rem',
                height: 22,
                fontWeight: 500,
                border: '1px solid rgba(220, 38, 38, 0.3)',
              }}
            />
          </Box>
        </Box>
      )}

      {/* Show Details */}
      <Box sx={{ mb: 3 }}>
        {theatre && (
          <Box sx={{ mb: 2 }}>
            <Typography 
              variant="caption" 
              sx={{ 
                color: 'rgba(255, 255, 255, 0.4)', 
                fontSize: '0.7rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                mb: 0.75,
                display: 'block',
              }}
            >
              Cinema
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.875rem' }}>
              {theatre.name}
            </Typography>
          </Box>
        )}

{show?.showTime && (
  <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
    <Box>
      <Typography
        variant="caption"
        sx={{
          color: 'rgba(255, 255, 255, 0.4)',
          fontSize: '0.7rem',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          mb: 0.75,
          display: 'block',
        }}
      >
        Date
      </Typography>
      <Typography
        variant="body2"
        sx={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.875rem' }}
      >
        {formatDate(show.showTime)}
      </Typography>
    </Box>

    <Box>
      <Typography
        variant="caption"
        sx={{
          color: 'rgba(255, 255, 255, 0.4)',
          fontSize: '0.7rem',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          mb: 0.75,
          display: 'block',
        }}
      >
        Time
      </Typography>
      <Typography
        variant="body2"
        sx={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.875rem' }}
      >
        {formatTime(show.showTime)}
      </Typography>
    </Box>
  </Box>
)}

      </Box>

      <Divider sx={{ mb: 3, borderColor: 'rgba(255, 255, 255, 0.08)' }} />

      {/* Selected Seats */}
      <Box sx={{ mb: 3 }}>
        <Typography 
          variant="caption" 
          sx={{ 
            color: 'rgba(255, 255, 255, 0.4)', 
            fontSize: '0.7rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            mb: 1.5,
            display: 'block',
          }}
        >
          Seats ({selectedSeats.length})
        </Typography>

        {selectedSeats.length > 0 ? (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
            {selectedSeats.map((seat) => (
              <Chip
                key={seat.id}
                label={`${seat.row}${seat.number}`}
                size="small"
                sx={{
                  bgcolor: 'rgba(255, 255, 255, 0.08)',
                  color: 'white',
                  fontWeight: 600,
                  fontFamily: 'monospace',
                  fontSize: '0.75rem',
                  height: 26,
                }}
              />
            ))}
          </Box>
        ) : (
          <Typography
            variant="body2"
            sx={{
              color: 'rgba(255, 255, 255, 0.4)',
              fontStyle: 'italic',
              fontSize: '0.875rem',
              py: 1,
            }}
          >
            No seats selected
          </Typography>
        )}
      </Box>

      {selectedSeats.length > 0 && (
        <>
          <Divider sx={{ mb: 3, borderColor: 'rgba(255, 255, 255, 0.08)' }} />

          {/* Price Breakdown */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.875rem' }}>
                Tickets ({selectedSeats.length})
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: 'white', fontSize: '0.875rem' }}>
                {formatCurrency(baseAmount)}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.875rem' }}>
                Convenience Fee
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: 'white', fontSize: '0.875rem' }}>
                {formatCurrency(convenienceFee)}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.875rem' }}>
                GST
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500, color: 'white', fontSize: '0.875rem' }}>
                {formatCurrency(taxes)}
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ mb: 3, borderColor: 'rgba(255, 255, 255, 0.08)' }} />

          {/* Total */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: 'white', fontSize: '1rem' }}>
              Total
            </Typography>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: 'white',
                fontSize: '1.25rem',
              }}
            >
              {formatCurrency(totalAmount)}
            </Typography>
          </Box>
        </>
      )}
    </Box>
  );
};

export default BookingSummary;
