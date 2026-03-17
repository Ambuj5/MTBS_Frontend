import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Skeleton,
  Button,
  Divider,
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import type { Theatre, Show } from '@/types';
import { formatTime } from '@/utils';

interface TheatreCardProps {
  theatre?: Theatre;
  shows?: Show[];
  loading?: boolean;
  onShowSelect?: (show: Show) => void;
}

export const TheatreCard: React.FC<TheatreCardProps> = ({
  theatre,
  shows = [],
  loading = false,
  onShowSelect,
}) => {
  if (loading) {
    return (
      <Card>
        <CardContent>
          <Skeleton width="60%" height={28} />
          <Skeleton width="80%" height={20} />
        </CardContent>
      </Card>
    );
  }

  if (!theatre) return null;

  const isShowAvailable = (show: Show) =>
    new Date(show.showTime) > new Date() && show.availableSeats > 0;

  return (
    <Card>
      <CardContent>
        <Typography variant="h6">{theatre.name}</Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <LocationOnIcon fontSize="small" />
          <Typography variant="body2">{theatre.address}</Typography>
        </Box>

        {shows.length > 0 && (
          <>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {shows.map(show => (
                <Button
                  key={show.id}
                  disabled={!isShowAvailable(show)}
                  onClick={() => onShowSelect?.(show)}
                >
                  {formatTime(show.showTime)}
                </Button>
              ))}
            </Box>
          </>
        )}
      </CardContent>
    </Card>
  );
};
