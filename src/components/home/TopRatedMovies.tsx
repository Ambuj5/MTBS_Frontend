import React from 'react';
import { Box, Container, Typography, Card, CardMedia } from '@mui/material';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import StarIcon from '@mui/icons-material/Star';
import { MovieHoverCard } from './MovieHoverCard';
import type { Movie } from '@/types';


interface TopRatedMoviesProps {
  movies: Movie[];
  selectedCity: { name: string; id: string } | null;
  onBookNow: (movieId: string) => void;
}

const slideLeft = {
  '@keyframes slideLeft': {
    '0%': { transform: 'translateX(0)' },
    '100%': { transform: 'translateX(-50%)' },
  },
};

const slideRight = {
  '@keyframes slideRight': {
    '0%': { transform: 'translateX(-50%)' },
    '100%': { transform: 'translateX(0)' },
  },
};

export const TopRatedMovies: React.FC<TopRatedMoviesProps> = ({ movies, selectedCity, onBookNow }) => {
  const topRatedMovies = [...movies].sort((a, b) => b.imdbRating - a.imdbRating).slice(0, 8);
  
  if (topRatedMovies.length === 0) return null;

  const firstRow = topRatedMovies.slice(0, Math.ceil(topRatedMovies.length / 2));
  const secondRow = topRatedMovies.slice(Math.ceil(topRatedMovies.length / 2));

  return (
    <Box
      sx={{
        py: 10,
        background: 'linear-gradient(180deg, #000 0%, #0f0000 100%)',
        position: 'relative',
      }}
    >
      <Container maxWidth="lg"> 
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 6 }}>
          <Box
            sx={{
              p: 1.5,
              borderRadius: 2,
              bgcolor: 'rgba(255, 193, 7, 0.1)',
              border: '1px solid rgba(255, 193, 7, 0.3)',
            }}
          >
            <WhatshotIcon sx={{ fontSize: 32, color: '#ffc107' }} />
          </Box>
          <Box>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                color: 'white',
                fontSize: { xs: '2rem', md: '2.5rem' },
              }}
            >
              Top Rated Movies
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: 'rgba(255,255,255,0.5)',
                fontWeight: 400,
              }}
            >
              Highest rated films {selectedCity ? `in ${selectedCity.name}` : 'available'}
            </Typography>
          </Box>
        </Box>
 
        <Box sx={{ overflow: 'hidden', mb: 4 }}>
          <Box
            sx={{
              display: 'flex',
              gap: 3,
              width: 'max-content',
              animation: 'slideLeft 35s linear infinite',
              ...slideLeft,
              '&:hover': { animationPlayState: 'paused' },
            }}
          >
            {[...firstRow, ...firstRow].map((movie, index) => (
              <Box
                key={`${movie.id}-row1-${index}`}
                className="movie-card"
                sx={{
                  width: 260,
                  position: 'relative',
                  cursor: 'pointer',
                  '&:hover .movie-overlay': { opacity: 1 },
                  '&:hover img': { transform: 'scale(1.05)' },
                }}
                onClick={() => onBookNow(movie.id)}
              >
                <Card
                  sx={{
                    bgcolor: 'transparent',
                    boxShadow: 'none',
                    overflow: 'hidden',
                    borderRadius: 2,
                  }}
                >
                  <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                    <CardMedia
                      component="img"
                      height="350"
                      image={movie.posterUrl}
                      alt={movie.title}
                      sx={{
                        width: '100%',
                        objectFit: 'cover',
                        aspectRatio: '2 / 3',
                        transition: 'transform 0.3s ease',
                      }}
                    />
                    <Box
                      className="movie-overlay"
                      sx={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 50%)',
                        opacity: 0,
                        transition: 'opacity 0.3s ease',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                        p: 2,
                      }}
                    >
                      <Box sx={{ display: 'flex', gap: 0.5, mb: 1 }}>
                        <StarIcon sx={{ fontSize: 18, color: '#ffd700' }} />
                        <Typography variant="body2" sx={{ color: '#ffd700', fontWeight: 700 }}>
                          {movie.imdbRating.toFixed(1)}
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ color: 'white', fontWeight: 600 }}>
                        {movie.title}
                      </Typography>
                    </Box>
                  </Box>
                </Card>

                {/* Hover Card */}
                <MovieHoverCard movie={movie} onBookNow={onBookNow} />
              </Box>
            ))}
          </Box>
        </Box>
 
        <Box sx={{ overflow: 'hidden' }}>
          <Box
            sx={{
              display: 'flex',
              gap: 3,
              width: 'max-content',
              animation: 'slideRight 35s linear infinite',
              ...slideRight,
              '&:hover': { animationPlayState: 'paused' },
            }}
          >
            {[...secondRow, ...secondRow].map((movie, index) => (
              <Box
                key={`${movie.id}-row2-${index}`}
                className="movie-card"
                sx={{
                  width: 260,
                  position: 'relative',
                  cursor: 'pointer',
                  '&:hover .movie-overlay': { opacity: 1 },
                  '&:hover img': { transform: 'scale(1.05)' },
                }}
                onClick={() => onBookNow(movie.id)}
              >
                <Card
                  sx={{
                    bgcolor: 'transparent',
                    boxShadow: 'none',
                    overflow: 'hidden',
                    borderRadius: 2,
                  }}
                >
                  <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                    <CardMedia
                      component="img"
                      height="350"
                      image={movie.posterUrl}
                      alt={movie.title}
                      sx={{
                        width: '100%',
                        objectFit: 'cover',
                        aspectRatio: '2 / 3',
                        transition: 'transform 0.3s ease',
                      }}
                    />
                    <Box
                      className="movie-overlay"
                      sx={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 50%)',
                        opacity: 0,
                        transition: 'opacity 0.3s ease',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                        p: 2,
                      }}
                    >
                      <Box sx={{ display: 'flex', gap: 0.5, mb: 1 }}>
                        <StarIcon sx={{ fontSize: 18, color: '#ffd700' }} />
                        <Typography variant="body2" sx={{ color: '#ffd700', fontWeight: 700 }}>
                          {movie.imdbRating.toFixed(1)}
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ color: 'white', fontWeight: 600 }}>
                        {movie.title}
                      </Typography>
                    </Box>
                  </Box>
                </Card>
 
                <MovieHoverCard movie={movie} onBookNow={onBookNow} />
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default TopRatedMovies;
