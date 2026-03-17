import React, { useEffect, useRef, useState } from 'react';
import { Box, Container, Typography, Grid, Skeleton } from '@mui/material';
import { MovieCard } from '@/components/booking';
import { movieService } from '@/services';

interface Movie {
  id: string;
  title: string;
  posterUrl: string;
  language: string;
  duration: number;
  rating: string;
  imdbRating: number;
  releaseDate: string;
  availableTheatresCount?: number;
}

interface NowShowingMoviesProps {
  selectedCity: { name: string; id: string };
}

const PAGE_SIZE = 4;

const convertToMovieCardFormat = (movie: Movie) => ({
  ...movie,
  description: '',
  genre: [],
  director: '',
  cast: [],
  status: 'NowShowing' as const,
  bannerUrl: null,
  trailerUrl: null,
  isActive: true,
});

export const NowShowingMovies: React.FC<NowShowingMoviesProps> = ({
  selectedCity,
}) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [loading, setLoading] = useState(false);

  const observerRef = useRef<HTMLDivElement | null>(null);

  // 🔁 Reset when city changes
  useEffect(() => {
    setMovies([]);
    setPage(1);
    setHasNextPage(true);
  }, [selectedCity.id]);
 
  useEffect(() => {
    if (!selectedCity?.id || !hasNextPage) return;

    const fetchPage = async () => {
      setLoading(true);

      console.log('[NowShowing] Fetching page:', page);

      const res = await movieService.getNowShowingMoviesPaginated(
        selectedCity.id,
        page,
        PAGE_SIZE
      );

      setMovies((prev) => {
        const map = new Map(prev.map((m) => [m.id, m]));
        res.movies.forEach((m) => map.set(m.id, m));
        return Array.from(map.values());
      });

      setHasNextPage(res.hasNextPage);
      setLoading(false);
    };

    fetchPage();
  }, [page, selectedCity.id, hasNextPage]);
 
  useEffect(() => {
    if (!observerRef.current || loading || !hasNextPage) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPage((p) => p + 1);
        }
      },
      { rootMargin: '200px' }
    );

    observer.observe(observerRef.current);
    return () => observer.disconnect();
  }, [loading, hasNextPage]);

  if (movies.length === 0 && loading) {
    return (
      <Box sx={{ py: 10 }}>
        <Container maxWidth="lg">
          <Grid container spacing={3}>
            {Array.from({ length: PAGE_SIZE }).map((_, i) => (
              <Grid item xs={6} sm={4} md={3} key={i}>
                <Skeleton variant="rectangular" height={360} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    );
  }

  if (movies.length === 0) return null;

  return (
    <Box
      sx={{
        py: 10,
        background: 'linear-gradient(180deg, #0f0000 0%, #1a0000 100%)',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ mb: 6 }}>
          <Typography variant="h2" sx={{ fontWeight: 800, color: 'white' }}>
            Now Showing
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.5)', mt: 2 }}>
            {movies.length} movies playing in {selectedCity.name}
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {movies.map((movie) => (
            <Grid item xs={6} sm={4} md={3} key={movie.id}>
              <MovieCard movie={convertToMovieCardFormat(movie)} />
            </Grid>
          ))}

          {loading &&
            Array.from({ length: PAGE_SIZE }).map((_, i) => (
              <Grid item xs={6} sm={4} md={3} key={`sk-${i}`}>
                <Skeleton variant="rectangular" height={360} />
              </Grid>
            ))}
        </Grid>
 
        <Box ref={observerRef} sx={{ height: 1 }} />
      </Container>
    </Box>
  );
};

export default NowShowingMovies;