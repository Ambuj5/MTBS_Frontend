import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  TextField,
  Grid,
  Chip,
  InputAdornment,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  SelectChangeEvent,
  Skeleton,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import MovieIcon from "@mui/icons-material/Movie";

import { movieService } from "@/services";
import { useSelector, useDispatch } from "react-redux";
import type { AppDispatch } from "@/store";
import { selectBooking } from "@/store/booking/bookingSelectors";
import { setMovie, resetBooking } from "@/store/booking/bookingSlice";

import { useDebounce } from "@/hooks";
import { MovieCard } from "@/components/booking";
import { EmptyState } from "@/components/common";
import type { Movie } from "@/types";
import { ROUTES } from "@/constants";

const genres = ["All", "Action", "Drama", "Comedy", "Thriller", "Sci-Fi"];
const languages = ["All", "English", "Hindi", "Tamil", "Telugu"];
const PAGE_SIZE = 8;

export const MoviesPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { selectedCity } = useSelector(selectBooking);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedLanguage, setSelectedLanguage] = useState("All");

  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [loading, setLoading] = useState(false);

  const observerRef = useRef<HTMLDivElement | null>(null);
  const isFetchingRef = useRef(false);

  const debouncedSearch = useDebounce(searchQuery, 300);

  useEffect(() => {
    if (selectedCity) {
      dispatch(resetBooking());
    }
  }, [selectedCity, dispatch]);

  useEffect(() => {
    setMovies([]);
    setPage(1);
    setHasNextPage(true);
    isFetchingRef.current = false;
  }, [selectedCity?.id, debouncedSearch, selectedGenre, selectedLanguage]);

  /* ---------------- Fetch ONLY when page changes ---------------- */
  useEffect(() => {
    if (!selectedCity || !hasNextPage || isFetchingRef.current) return;

    const fetchPage = async () => {
      isFetchingRef.current = true;
      setLoading(true);

      try {
        const res = await movieService.getNowShowingMoviesPaginated(
          selectedCity.id,
          page,
          PAGE_SIZE,
          {
            search: debouncedSearch || undefined,
            genre: selectedGenre !== "All" ? selectedGenre : undefined,
            language: selectedLanguage !== "All" ? selectedLanguage : undefined,
          }
        );

        setMovies((prev) =>
          page === 1 ? res.movies : [...prev, ...res.movies]
        );

        setHasNextPage(page < res.totalPages);

      } catch (err) {
        console.error("Failed to fetch movies", err);
        setHasNextPage(false);
      } finally {
        isFetchingRef.current = false;
        setLoading(false);
      }
    };

    fetchPage();
  }, [
    page,
    selectedCity,
    debouncedSearch,
    selectedGenre,
    selectedLanguage,
    hasNextPage,
  ]);

  /* ---------------- Intersection Observer (ONLY increments page) ---------------- */
  useEffect(() => {
    if (!observerRef.current || !hasNextPage) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isFetchingRef.current) {
          setPage((prev) => prev + 1);
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(observerRef.current);
    return () => observer.disconnect();
  }, [hasNextPage]);

  const handleMovieClick = (movie: Movie) => {
    dispatch(setMovie(movie));
    navigate(`/movies/${movie.id}`);
  };

  if (!selectedCity) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <EmptyState
          icon={<MovieIcon />}
          title="Select a City First"
          description="Please select your city to see movies available near you."
          action={{
            label: "Select City",
            onClick: () => navigate(ROUTES.LOCATION_SELECT),
          }}
        />
      </Container>
    );
  }

  return (
    <Box sx={{ minHeight: "100vh", py: 4 }}>
      <Container maxWidth="lg">
        <Typography variant="h3" fontWeight={700} gutterBottom>
          Movies
        </Typography>

        {/* Filters */}
        <Box sx={{ display: "flex", gap: 2, mb: 4, flexWrap: "wrap" }}>
          <TextField
            placeholder="Search movies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
          />

          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Genre</InputLabel>
            <Select
              value={selectedGenre}
              label="Genre"
              onChange={(e: SelectChangeEvent) =>
                setSelectedGenre(e.target.value)
              }
            >
              {genres.map((g) => (
                <MenuItem key={g} value={g}>
                  {g}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Language</InputLabel>
            <Select
              value={selectedLanguage}
              label="Language"
              onChange={(e: SelectChangeEvent) =>
                setSelectedLanguage(e.target.value)
              }
            >
              {languages.map((l) => (
                <MenuItem key={l} value={l}>
                  {l}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {(selectedGenre !== "All" || selectedLanguage !== "All") && (
            <>
              {selectedGenre !== "All" && (
                <Chip
                  label={selectedGenre}
                  onDelete={() => setSelectedGenre("All")}
                />
              )}
              {selectedLanguage !== "All" && (
                <Chip
                  label={selectedLanguage}
                  onDelete={() => setSelectedLanguage("All")}
                />
              )}
            </>
          )}
        </Box>

        {/* Movies Grid */}
        {movies.length === 0 && !loading ? (
          <EmptyState title="No Movies Found" />
        ) : (
          <Grid container spacing={3}>
            {movies.map((movie) => (
              <Grid item xs={6} sm={4} md={3} key={movie.id}>
                <MovieCard
                  movie={movie}
                  onClick={() => handleMovieClick(movie)}
                />
              </Grid>
            ))}

            {loading &&
              Array.from({ length: PAGE_SIZE }).map((_, i) => (
                <Grid item xs={6} sm={4} md={3} key={`sk-${i}`}>
                  <Skeleton
                    variant="rectangular"
                    height={360}
                    sx={{ borderRadius: 2 }}
                  />
                </Grid>
              ))}
          </Grid>
        )}

        {hasNextPage && <Box ref={observerRef} sx={{ height: 1, mt: 4 }} />}
      </Container>
    </Box>
  );
};

export default MoviesPage;