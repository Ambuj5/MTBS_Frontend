import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  Skeleton,
  Stack,
} from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import StarIcon from '@mui/icons-material/Star';
import TheatersIcon from '@mui/icons-material/Theaters';
import { formatDuration } from '@/utils';
import { MOVIE_RATINGS } from '@/constants';

// Type matching your API's MovieListItemDTO
interface MovieListItem {
  id: string;
  title: string;
  posterUrl: string;
  language: string;
  duration: number;
  rating: string; // e.g., "UA", "A", "U"
  imdbRating: number;
  releaseDate: string;
  status: 'NowShowing' | 'ComingSoon' | 'Ended';
  availableTheatresCount?: number;
  hasShowsToday?: boolean;
  nextShowTime?: string | null;
}

// Full Movie type (for detail page)
interface Movie extends MovieListItem {
  description: string;
  genre: string[];
  director: string;
  cast: Array<{ name: string; role: string; imageUrl?: string }>;
  bannerUrl?: string;
  trailerUrl?: string;
}

interface MovieCardProps {
  movie?: MovieListItem | Movie;
  loading?: boolean;
  variant?: 'default' | 'compact' | 'featured';
  onClick?: (movie: MovieListItem | Movie) => void;
}

// Type guard to check if movie has genre
function hasGenre(movie: MovieListItem | Movie): movie is Movie {
  return 'genre' in movie && Array.isArray((movie as Movie).genre);
}

export const MovieCard: React.FC<MovieCardProps> = ({
  movie,
  loading = false,
  variant = 'default',
  onClick,
}) => {
  const navigate = useNavigate();

  if (loading) {
    return (
      <Card sx={{ height: '100%' }}>
        <Skeleton 
          variant="rectangular" 
          sx={{ 
            height: variant === 'compact' ? 200 : variant === 'featured' ? 400 : 300 
          }} 
        />
        <CardContent>
          <Skeleton width="80%" height={28} />
          <Skeleton width="60%" height={20} sx={{ mt: 1 }} />
          <Skeleton width="40%" height={20} sx={{ mt: 1 }} />
        </CardContent>
      </Card>
    );
  }

  if (!movie) return null;

  const rating = MOVIE_RATINGS[movie.rating as keyof typeof MOVIE_RATINGS];
  const heightMap = {
    compact: 200,
    featured: 400,
    default: 300,
  };

  return (
    <Card
      onClick={() => (onClick ? onClick(movie) : navigate(`/movies/${movie.id}`))}
      sx={{
        height: '100%',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4,
        },
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          image={movie.posterUrl || '/placeholder.jpg'}
          alt={movie.title}
          sx={{
            height: heightMap[variant],
            objectFit: 'cover',
          }}
        />

        {/* Rating Badge */}
        {rating && (
          <Chip
            label={rating.label}
            size="small"
            sx={{
              position: 'absolute',
              top: 12,
              left: 12,
              backgroundColor: rating.color,
              color: 'white',
              fontWeight: 600,
            }}
          />
        )}

        {/* IMDB Rating */}
        {movie.imdbRating > 0 && (
          <Box
            sx={{
              position: 'absolute',
              top: 12,
              right: 12,
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              color: 'white',
              px: 1,
              py: 0.5,
              borderRadius: 1,
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
            }}
          >
            <StarIcon sx={{ fontSize: 16, color: '#FFD700' }} />
            <Typography variant="caption" fontWeight={600}>
              {movie.imdbRating.toFixed(1)}
            </Typography>
          </Box>
        )}
      </Box>

      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Typography variant="h6" fontWeight={600} noWrap>
          {movie.title}
        </Typography>

        {/* Genre (only for full Movie type) */}
        {variant !== 'compact' && hasGenre(movie) && movie.genre.length > 0 && (
          <Typography variant="body2" color="text.secondary" noWrap sx={{ mt: 0.5 }}>
            {movie.genre.slice(0, 2).join(' • ')}
          </Typography>
        )}

        <Stack spacing={1} sx={{ mt: 'auto', pt: 1 }}>
          {/* Theatre Count & Show Status */}
          {variant !== 'compact' && movie.availableTheatresCount !== undefined && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <TheatersIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="caption" color="text.secondary">
                {movie.availableTheatresCount} theatre{movie.availableTheatresCount !== 1 ? 's' : ''}
              </Typography>
              {movie.hasShowsToday && (
                <Chip
                  label="Shows Today"
                  size="small"
                  color="success"
                  sx={{ height: 20, fontSize: '0.7rem' }}
                />
              )}
            </Box>
          )}

          {/* Language & Duration */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
            <Chip label={movie.language} size="small" variant="outlined" />
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <AccessTimeIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
              <Typography variant="caption" color="text.secondary">
                {formatDuration(movie.duration)}
              </Typography>
            </Box>
          </Box>

          {/* Next Show Time */}
          {variant !== 'compact' && movie.nextShowTime && (
            <Typography variant="caption" color="primary" fontWeight={500}>
              Next show: {new Date(movie.nextShowTime).toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
                hour12: true,
              })}
            </Typography>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
};