import React from 'react';
import { Box, Typography, keyframes } from '@mui/material';

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

interface LoadingProps {
  message?: string;
  fullScreen?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export const Loading: React.FC<LoadingProps> = ({
  message = 'Loading...',
  fullScreen = false,
  size = 'medium',
}) => {
  const sizes = { small: 32, medium: 48, large: 64 };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
        minHeight: fullScreen ? '100vh' : 200,
        ...(fullScreen && {
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          backgroundColor: 'rgba(10, 10, 15, 0.9)',
          backdropFilter: 'blur(8px)',
        }),
      }}
    >
      <Box sx={{ position: 'relative', width: sizes[size], height: sizes[size] }}>
        <Box
          sx={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            border: '3px solid transparent',
            borderTopColor: 'primary.main',
            animation: `${rotate} 1s linear infinite`,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: '15%',
            left: '15%',
            width: '70%',
            height: '70%',
            borderRadius: '50%',
            border: '3px solid transparent',
            borderTopColor: 'secondary.main',
            animation: `${rotate} 0.8s linear infinite reverse`,
          }}
        />
      </Box>
      {message && (
        <Typography
          variant="body2"
          sx={{ color: 'text.secondary', animation: `${pulse} 1.5s ease-in-out infinite` }}
        >
          {message}
        </Typography>
      )}
    </Box>
  );
};
