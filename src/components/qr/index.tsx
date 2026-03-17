import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import {
  Box,
  Typography,
  Paper,
  Button,
  TextField,
  CircularProgress,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText
} from '@mui/material';
import QrCodeScannerIcon from '@mui/icons-material/QrCodeScanner';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import KeyboardIcon from '@mui/icons-material/Keyboard';
import { RootState } from '@/store';
import { theatreService } from '@/services';
import type { Theatre } from '@/types';

interface QRScannerProps {
  onScan: (ticketId: string, theatreId: string, verifiedBy: string) => void;
  isProcessing?: boolean;
}

export const QRScanner: React.FC<QRScannerProps> = ({ onScan, isProcessing = false }) => {
  const [mode, setMode] = useState<'camera' | 'manual'>('manual');
  const [ticketId, setTicketId] = useState('');
  const [theatreId, setTheatreId] = useState('');
  const [verifiedBy, setVerifiedBy] = useState('');
  const [cameraError, setCameraError] = useState<string | null>(null);
  
  // Theatre fetching state
  const [theatres, setTheatres] = useState<Theatre[]>([]);
  const [isLoadingTheatres, setIsLoadingTheatres] = useState(false);
  const [theatreError, setTheatreError] = useState<string | null>(null);

  // Get selected city from Redux
  const selectedCity = useSelector((state: RootState) => state.booking.selectedCity);

  // Fetch theatres when component mounts or city changes
  useEffect(() => {
    const fetchTheatres = async () => {
      if (!selectedCity?.id) {
        setTheatreError('No city selected. Please select a city first.');
        return;
      }

      setIsLoadingTheatres(true);
      setTheatreError(null);

      try {
        const data = await theatreService.getTheatresByCity(selectedCity.id);
        setTheatres(data);
        
        if (data.length === 0) {
          setTheatreError(`No theatres found in ${selectedCity.name}`);
        }
      } catch (error) {
        console.error('Error fetching theatres:', error);
        setTheatreError('Failed to load theatres. Please try again.');
        setTheatres([]);
      } finally {
        setIsLoadingTheatres(false);
      }
    };

    fetchTheatres();
  }, [selectedCity?.id]);

  const handleManualSubmit = () => {
    if (ticketId.trim() && theatreId && verifiedBy.trim()) {
      onScan(ticketId.trim(), theatreId, verifiedBy.trim());
    }
  };

  const isFormValid = ticketId.trim() && theatreId && verifiedBy.trim();

  return (
    <Paper sx={{ p: 3, maxWidth: 500, mx: 'auto', backgroundColor: 'background.paper' }}>
      {/* City Info Alert */}
      {selectedCity && (
        <Alert severity="info" sx={{ mb: 3 }}>
          <Typography variant="body2">
            <strong>Selected City:</strong> {selectedCity.name}
          </Typography>
        </Alert>
      )}

      {/* No City Selected Warning */}
      {!selectedCity && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          Please select a city first to load theatres
        </Alert>
      )}

      {/* Mode Toggle */}
      <Box sx={{ 
        display: 'flex', 
        gap: 1, 
        mb: 3, 
        p: 0.5, 
        backgroundColor: 'rgba(255, 255, 255, 0.03)', 
        borderRadius: 2 
      }}>
        <Button
          variant={mode === 'camera' ? 'contained' : 'text'}
          startIcon={<CameraAltIcon />}
          onClick={() => {
            setMode('camera');
            setCameraError('Camera scanning will be available soon');
          }}
          sx={{ flex: 1 }}
          size="small"
        >
          Camera
        </Button>
        <Button
          variant={mode === 'manual' ? 'contained' : 'text'}
          startIcon={<KeyboardIcon />}
          onClick={() => {
            setMode('manual');
            setCameraError(null);
          }}
          sx={{ flex: 1 }}
          size="small"
        >
          Manual
        </Button>
      </Box>

      {/* Camera Error */}
      {mode === 'camera' && cameraError && (
        <Alert severity="info" sx={{ mb: 2 }}>
          {cameraError}
        </Alert>
      )}

      {/* Manual Entry Form */}
      {mode === 'manual' && (
        <Box>
          {/* Visual Header */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              py: 3,
              mb: 3,
              borderRadius: 2,
              backgroundColor: 'rgba(255, 255, 255, 0.02)',
              border: '2px dashed rgba(255, 255, 255, 0.1)',
            }}
          >
            <QrCodeScannerIcon
              sx={{
                fontSize: 64,
                color: 'text.secondary',
                opacity: 0.5,
                mb: 1,
              }}
            />
            <Typography variant="body2" color="text.secondary">
              Enter ticket details manually
            </Typography>
          </Box>

          {/* Ticket ID Input */}
          <TextField
            fullWidth
            label="Ticket ID"
            placeholder="Enter ticket ID from QR code"
            value={ticketId}
            onChange={(e) => setTicketId(e.target.value.trim())}
            disabled={isProcessing}
            sx={{ mb: 2 }}
            helperText="Enter the ticket ID visible on the ticket"
          />

          {/* Theatre Selection */}
          <FormControl 
            fullWidth 
            sx={{ mb: 2 }}
            error={!!theatreError}
            disabled={isLoadingTheatres || !selectedCity}
          >
            <InputLabel>Theatre</InputLabel>
            <Select
              value={theatreId}
              onChange={(e) => setTheatreId(e.target.value)}
              disabled={isProcessing || isLoadingTheatres || !selectedCity || theatres.length === 0}
              label="Theatre"
              startAdornment={
                isLoadingTheatres ? (
                  <CircularProgress size={20} sx={{ mr: 1 }} />
                ) : null
              }
            >
              {theatres.length === 0 && !isLoadingTheatres && (
                <MenuItem disabled value="">
                  <em>No theatres available</em>
                </MenuItem>
              )}
              {theatres.map((theatre) => (
                <MenuItem key={theatre.id} value={theatre.id}>
                  {theatre.name}
                  {theatre.address && (
                    <Typography 
                      variant="caption" 
                      color="text.secondary" 
                      sx={{ ml: 1 }}
                    >
                      • {theatre.address}
                    </Typography>
                  )}
                </MenuItem>
              ))}
            </Select>
            {theatreError && (
              <FormHelperText error>{theatreError}</FormHelperText>
            )}
            {!theatreError && (
              <FormHelperText>
                {isLoadingTheatres 
                  ? 'Loading theatres...' 
                  : `${theatres.length} theatre(s) available`}
              </FormHelperText>
            )}
          </FormControl>

          {/* Staff Name Input */}
          <TextField
            fullWidth
            label="Verified By (Staff Name)"
            placeholder="Enter your name"
            value={verifiedBy}
            onChange={(e) => setVerifiedBy(e.target.value)}
            disabled={isProcessing}
            sx={{ mb: 3 }}
            helperText="Staff member performing verification"
          />

          {/* Submit Button */}
          <Button
            variant="contained"
            fullWidth
            onClick={handleManualSubmit}
            disabled={!isFormValid || isProcessing || isLoadingTheatres}
            startIcon={isProcessing ? <CircularProgress size={20} /> : null}
          >
            {isProcessing ? 'Verifying...' : 'Verify Ticket'}
          </Button>
        </Box>
      )}
    </Paper>
  );
};