import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  Alert,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '@/store';
import { clearSeats, setSeatLock } from '@/store/booking';
import { CountdownTimer } from '@/components/common';
import { isValidEmail } from '@/utils';
import { useNotification } from '@/contexts';

export const UserDetailsPage: React.FC = () => {
  const { lockId } = useParams<{ lockId: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { showError } = useNotification();

  const { lockExpiresAt } = useSelector(
    (state: RootState) => state.booking
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!isValidEmail(email)) {
      newErrors.email = 'Invalid email format';
    }


    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      sessionStorage.setItem('userDetails', JSON.stringify({ name, email }));
      navigate(`/payment/${lockId}`);
    }
  };

const handleExpire = () => {
  showError('Seat reservation expired');
  sessionStorage.removeItem('userDetails');
  dispatch(clearSeats());
  dispatch(setSeatLock(null));
  navigate('/');
};

// Only show loading if absolutely no data
if (!lockId) {
  return null;
}
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#0a0a0a', py: 6 }}>
      <Container maxWidth="sm">
        {lockExpiresAt && (
          <Box sx={{ mb: 4 }}>
            <CountdownTimer expiresAt={lockExpiresAt} onExpire={handleExpire} compact />
          </Box>
        )}

        <Paper
          elevation={0}
          sx={{
            bgcolor: 'rgba(18, 18, 18, 0.8)',
            borderRadius: 3,
            border: '1px solid rgba(255, 255, 255, 0.08)',
            p: 4,
          }}
        >
          <Typography variant="h5" sx={{ color: 'white', fontWeight: 700, mb: 1 }}>
            Enter Your Details
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)', mb: 4 }}>
            We'll send your tickets to this email
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <TextField
              fullWidth
              label="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={!!errors.name}
              helperText={errors.name}
              InputProps={{
                startAdornment: <PersonIcon sx={{ mr: 1, color: 'rgba(255, 255, 255, 0.5)' }} />,
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  color: 'white',
                  '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.2)' },
                  '&:hover fieldset': { borderColor: 'rgba(255, 255, 255, 0.3)' },
                  '&.Mui-focused fieldset': { borderColor: '#dc2626' },
                },
                '& .MuiInputLabel-root': { color: 'rgba(255, 255, 255, 0.5)' },
              }}
            />

            <TextField
              fullWidth
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={!!errors.email}
              helperText={errors.email}
              InputProps={{
                startAdornment: <EmailIcon sx={{ mr: 1, color: 'rgba(255, 255, 255, 0.5)' }} />,
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  color: 'white',
                  '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.2)' },
                  '&:hover fieldset': { borderColor: 'rgba(255, 255, 255, 0.3)' },
                  '&.Mui-focused fieldset': { borderColor: '#dc2626' },
                },
                '& .MuiInputLabel-root': { color: 'rgba(255, 255, 255, 0.5)' },
              }}
            />

            <Alert
              severity="info"
              sx={{
                bgcolor: 'rgba(59, 130, 246, 0.1)',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                color: '#60a5fa',
                '& .MuiAlert-icon': { color: '#60a5fa' },
              }}
            >
              Your tickets will be sent to this email after successful payment
            </Alert>

            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={handleSubmit}
              endIcon={<ArrowForwardIcon />}
              sx={{
                py: 1.75,
                fontSize: '0.9375rem',
                fontWeight: 600,
                borderRadius: 1.5,
                bgcolor: '#dc2626',
                color: 'white',
                textTransform: 'none',
                '&:hover': { bgcolor: '#b91c1c' },
              }}
            >
              Continue to Payment
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};