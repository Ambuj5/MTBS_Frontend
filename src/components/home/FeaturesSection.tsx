import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, alpha } from '@mui/material';
import MovieIcon from '@mui/icons-material/Movie';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import LocalActivityIcon from '@mui/icons-material/LocalActivity';
import SecurityIcon from '@mui/icons-material/Security';

const features = [
  {
    icon: <MovieIcon sx={{ fontSize: 40 }} />,
    title: 'Latest Movies',
    description: 'Browse blockbusters and new releases',
    color: '#e50914',
  },
  {
    icon: <ConfirmationNumberIcon sx={{ fontSize: 40 }} />,
    title: 'Easy Booking',
    description: 'Book tickets in seconds',
    color: '#ff6b6b',
  },
  {
    icon: <LocalActivityIcon sx={{ fontSize: 40 }} />,
    title: 'Digital Tickets',
    description: 'Instant e-tickets with QR codes',
    color: '#ee5a6f',
  },
  {
    icon: <SecurityIcon sx={{ fontSize: 40 }} />,
    title: 'Secure Payment',
    description: 'Safe and encrypted transactions',
    color: '#c9184a',
  },
];

export const FeaturesSection: React.FC = () => {
  return (
    <Box
      sx={{
        py: 12,
        bgcolor: '#000',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '150%',
          height: '100%',
          background: 'radial-gradient(ellipse at center, rgba(229, 9, 20, 0.05) 0%, transparent 70%)',
          pointerEvents: 'none',
        },
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          sx={{
            fontWeight: 800,
            mb: 2,
            textAlign: 'center',
            color: 'white',
            fontSize: { xs: '2.5rem', md: '3rem' },
          }}
        >
          Why Choose CineBook?
        </Typography>
        <Typography
          variant="h6"
          sx={{
            color: 'rgba(255,255,255,0.5)',
            textAlign: 'center',
            mb: 8,
            fontWeight: 400,
          }}
        >
          Your ultimate movie booking companion
        </Typography>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  height: '100%',
                  bgcolor: 'rgba(10, 10, 10, 0.8)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(229, 9, 20, 0.1)',
                  borderRadius: 3,
                  transition: 'all 0.4s ease',
                  position: 'relative',
                  overflow: 'hidden',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 4,
                    bgcolor: feature.color,
                    transform: 'scaleX(0)',
                    transformOrigin: 'left',
                    transition: 'transform 0.4s ease',
                  },
                  '&:hover': {
                    transform: 'translateY(-12px)',
                    bgcolor: 'rgba(20, 20, 20, 0.9)',
                    border: `1px solid ${alpha(feature.color, 0.4)}`,
                    boxShadow: `0 20px 60px ${alpha(feature.color, 0.3)}`,
                    '&::before': {
                      transform: 'scaleX(1)',
                    },
                  },
                }}
              >
                <CardContent sx={{ textAlign: 'center', py: 5, px: 3 }}>
                  <Box
                    sx={{
                      display: 'inline-flex',
                      p: 2.5,
                      borderRadius: 3,
                      bgcolor: alpha(feature.color, 0.1),
                      color: feature.color,
                      mb: 3,
                      transition: 'all 0.3s ease',
                      border: `1px solid ${alpha(feature.color, 0.2)}`,
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 700,
                      mb: 1.5,
                      color: 'white',
                    }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'rgba(255,255,255,0.6)',
                      lineHeight: 1.7,
                      fontWeight: 400,
                    }}
                  >
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default FeaturesSection;