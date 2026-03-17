// src/components/common/CountdownTimer.tsx
import React, { useState, useEffect } from 'react';
import { Box, Typography, LinearProgress } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

interface CountdownTimerProps {
  expiresAt: string;
  onExpire: () => void;
  compact?: boolean;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  expiresAt,
  onExpire,
  compact = false,
}) => {
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [totalTime, setTotalTime] = useState<number>(600); // 10 minutes in seconds

  useEffect(() => {
    const expiryTime = new Date(expiresAt).getTime();
    const now = Date.now();
    const total = Math.floor((expiryTime - now) / 1000);
    setTotalTime(total > 0 ? total : 600);
  }, [expiresAt]);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const expiryTime = new Date(expiresAt).getTime();
      const now = Date.now();
      const diff = Math.floor((expiryTime - now) / 1000);

      if (diff <= 0) {
        onExpire();
        return 0;
      }
      return diff;
    };

    setTimeLeft(calculateTimeLeft());

    const interval = setInterval(() => {
      const remaining = calculateTimeLeft();
      setTimeLeft(remaining);
    }, 1000);

    return () => clearInterval(interval);
  }, [expiresAt, onExpire]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = (timeLeft / totalTime) * 100;
  const isWarning = timeLeft < 120; // Last 2 minutes
  const isCritical = timeLeft < 60; // Last minute

  if (compact) {
    return (
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          px: 2,
          py: 1,
          borderRadius: 2,
          bgcolor: isCritical
            ? 'rgba(239, 68, 68, 0.1)'
            : isWarning
            ? 'rgba(251, 146, 60, 0.1)'
            : 'rgba(34, 197, 94, 0.1)',
          border: '1px solid',
          borderColor: isCritical
            ? 'rgba(239, 68, 68, 0.3)'
            : isWarning
            ? 'rgba(251, 146, 60, 0.3)'
            : 'rgba(34, 197, 94, 0.3)',
        }}
      >
        {isCritical ? (
          <WarningAmberIcon sx={{ fontSize: 20, color: '#ef4444' }} />
        ) : (
          <AccessTimeIcon sx={{ fontSize: 20, color: isWarning ? '#fb923c' : '#22c55e' }} />
        )}
        <Typography
          variant="body2"
          sx={{
            fontWeight: 700,
            color: isCritical ? '#ef4444' : isWarning ? '#fb923c' : '#22c55e',
            fontFamily: '"Space Mono", monospace',
          }}
        >
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        position: 'relative',
        p: 3,
        borderRadius: 3,
        background: isCritical
          ? 'linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(220, 38, 38, 0.05) 100%)'
          : isWarning
          ? 'linear-gradient(135deg, rgba(251, 146, 60, 0.1) 0%, rgba(249, 115, 22, 0.05) 100%)'
          : 'linear-gradient(135deg, rgba(34, 197, 94, 0.1) 0%, rgba(22, 163, 74, 0.05) 100%)',
        border: '1px solid',
        borderColor: isCritical
          ? 'rgba(239, 68, 68, 0.2)'
          : isWarning
          ? 'rgba(251, 146, 60, 0.2)'
          : 'rgba(34, 197, 94, 0.2)',
        backdropFilter: 'blur(10px)',
        overflow: 'hidden',
      }}
    >
      {/* Animated background pulse */}
      {isCritical && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at center, rgba(239, 68, 68, 0.2) 0%, transparent 70%)',
            animation: 'pulse 2s ease-in-out infinite',
            '@keyframes pulse': {
              '0%, 100%': { opacity: 0.3 },
              '50%': { opacity: 0.6 },
            },
          }}
        />
      )}

      <Box sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            {isCritical ? (
              <WarningAmberIcon
                sx={{
                  fontSize: 28,
                  color: '#ef4444',
                  animation: 'shake 0.5s ease-in-out infinite',
                  '@keyframes shake': {
                    '0%, 100%': { transform: 'rotate(0deg)' },
                    '25%': { transform: 'rotate(-5deg)' },
                    '75%': { transform: 'rotate(5deg)' },
                  },
                }}
              />
            ) : (
              <AccessTimeIcon
                sx={{
                  fontSize: 28,
                  color: isWarning ? '#fb923c' : '#22c55e',
                }}
              />
            )}
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: isCritical ? '#ef4444' : isWarning ? '#fb923c' : '#22c55e',
              }}
            >
              {isCritical ? 'Hurry Up!' : isWarning ? 'Almost Expired' : 'Time Remaining'}
            </Typography>
          </Box>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              fontFamily: '"Space Mono", monospace',
              color: isCritical ? '#ef4444' : isWarning ? '#fb923c' : '#22c55e',
              textShadow: isCritical
                ? '0 0 20px rgba(239, 68, 68, 0.5)'
                : isWarning
                ? '0 0 20px rgba(251, 146, 60, 0.5)'
                : '0 0 20px rgba(34, 197, 94, 0.5)',
            }}
          >
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </Typography>
        </Box>

        {/* Progress Bar */}
        <Box sx={{ position: 'relative' }}>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 8,
              borderRadius: 4,
              bgcolor: 'rgba(255, 255, 255, 0.1)',
              '& .MuiLinearProgress-bar': {
                borderRadius: 4,
                background: isCritical
                  ? 'linear-gradient(90deg, #ef4444 0%, #dc2626 100%)'
                  : isWarning
                  ? 'linear-gradient(90deg, #fb923c 0%, #f97316 100%)'
                  : 'linear-gradient(90deg, #22c55e 0%, #16a34a 100%)',
                boxShadow: isCritical
                  ? '0 0 10px rgba(239, 68, 68, 0.5)'
                  : isWarning
                  ? '0 0 10px rgba(251, 146, 60, 0.5)'
                  : '0 0 10px rgba(34, 197, 94, 0.5)',
              },
            }}
          />
        </Box>

        <Typography
          variant="caption"
          sx={{
            display: 'block',
            mt: 1.5,
            textAlign: 'center',
            color: isCritical ? '#ef4444' : isWarning ? '#fb923c' : 'rgba(255, 255, 255, 0.7)',
            fontWeight: 600,
          }}
        >
          {isCritical
            ? '⚠️ Complete your booking immediately!'
            : isWarning
            ? '⏰ Complete your booking soon'
            : '✓ Your seats are reserved'}
        </Typography>
      </Box>
    </Box>
  );
};

export default CountdownTimer;