import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Chip,
  Dialog,
  IconButton,
} from '@mui/material';

import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import StarIcon from '@mui/icons-material/Star';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import TheatersIcon from '@mui/icons-material/Theaters';
import CloseIcon from '@mui/icons-material/Close';

import { Movie } from '@/types/movie';

interface Props {
  movie: Movie;
  movies: Movie[];
  currentSlide: number;
  slideDuration: number;
  onSlideChange: (index: number) => void;
  selectedCity: { name: string; id: string } | null;
  onBookNow: (movieId: string) => void;
}

export const HeroMovieContent: React.FC<Props> = ({
  movie,
  movies,
  currentSlide,
  slideDuration,
  onSlideChange,
  selectedCity,
  onBookNow,
}) => {
  const [openTrailer, setOpenTrailer] = useState(false);

  const trailerSrc = movie.trailerUrl?.includes('watch?v=')
    ? movie.trailerUrl.replace('watch?v=', 'embed/')
    : movie.trailerUrl;

  return (
    <Container sx={{ position: 'relative', zIndex: 10, height: '100%' }}>
      <Grid container alignItems="center" sx={{ height: '100%' }}>
        <Grid item xs={12} md={7}>
          <Typography sx={{ color: '#e50914', fontWeight: 700 }}>
            {selectedCity
              ? `NOW SHOWING IN ${selectedCity.name.toUpperCase()}`
              : 'NOW SHOWING'}
          </Typography>

          <Typography variant="h1" sx={{ color: 'white', fontWeight: 800 }}>
            {movie.title}
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', my: 3 }}>
            <StarIcon sx={{ color: '#ffd700' }} />
            <Typography sx={{ color: '#ffd700' }}>
              {movie.imdbRating}/10
            </Typography>
            <Chip label={movie.rating} />
            <AccessTimeIcon />
            <Typography>{movie.duration} min</Typography>
            {movie.availableTheatresCount && (
              <>
                <TheatersIcon />
                <Typography>
                  {movie.availableTheatresCount} Theatres
                </Typography>
              </>
            )}
            <Chip label={movie.language} />
          </Box>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="contained"
              onClick={() => onBookNow(movie.id)}
              endIcon={<ConfirmationNumberIcon />}
            >
              Book Tickets
            </Button>

            <Button
              variant="outlined"
              startIcon={<PlayArrowIcon />}
              onClick={() => setOpenTrailer(true)}
              disabled={!movie.trailerUrl}
            >
              Trailer
            </Button>
          </Box>

          {/* Progress */}
          <Box sx={{ display: 'flex', gap: 1.5, mt: 6 }}>
            {movies.map((_, index) => (
              <Box
                key={index}
                onClick={() => onSlideChange(index)}
                sx={{
                  width: 48,
                  height: 4,
                  bgcolor: 'rgba(255,255,255,0.25)',
                  overflow: 'hidden',
                  cursor: 'pointer',
                }}
              >
                {index === currentSlide && (
                  <Box
                    sx={{
                      height: '100%',
                      bgcolor: '#e50914',
                      animation: `progress ${slideDuration}ms linear`,
                    }}
                  />
                )}
              </Box>
            ))}
          </Box>
        </Grid>
      </Grid>

      {/* Trailer Modal */}
      <Dialog
        open={openTrailer}
        onClose={() => setOpenTrailer(false)}
        maxWidth="md"
        fullWidth
      >
        <IconButton
          onClick={() => setOpenTrailer(false)}
          sx={{ position: 'absolute', top: 8, right: 8, zIndex: 1 }}
        >
          <CloseIcon />
        </IconButton>

        <Box sx={{ position: 'relative', paddingTop: '56.25%' }}>
          <Box
            component="iframe"
            src={trailerSrc}
            allow="autoplay; encrypted-media"
            allowFullScreen
            sx={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              border: 0,
            }}
          />
        </Box>
      </Dialog>

      <style>
        {`
          @keyframes progress {
            from { width: 0%; }
            to { width: 100%; }
          }
        `}
      </style>
    </Container>
  );
};
