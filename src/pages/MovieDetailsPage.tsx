import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Box, Container, Skeleton } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";

import { movieService, theatreService } from "@/services";
import type { Movie, Show, Theatre } from "@/types";
import {
  setMovie,
  setTheatre,
  setShow,
  setDate,
} from "@/store/booking/bookingSlice";
import { selectBooking } from "@/store/booking/bookingSelectors";
import { DateSelector } from "@/components/booking/DateSelector";

import MovieHero from "@/components/movie/MovieHero";
import MovieShows from "@/components/movie/MovieShows";
import TrailerDialog from "@/components/movie/TrailerDialog";

interface TheatreWithShows {
  theatre: Theatre;
  shows: Show[];
}

const MovieDetailsPage: React.FC = () => {
  const { movieId } = useParams<{ movieId: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { selectedCity, selectedDate } = useSelector(selectBooking);

  const [movie, setMovieData] = useState<Movie | null>(null);
  const [theatreGroups, setTheatreGroups] = useState<TheatreWithShows[]>([]);
  const [loading, setLoading] = useState(true);
  const [trailerOpen, setTrailerOpen] = useState(false);

  useEffect(() => {
    if (!selectedDate) {
      const now = new Date();

      const utcDateStr = `${now.getUTCFullYear()}-${String(
        now.getUTCMonth() + 1
      ).padStart(2, "0")}-${String(now.getUTCDate()).padStart(
        2,
        "0"
      )}T00:00:00Z`;

      dispatch(setDate(utcDateStr));
    }
  }, [selectedDate, dispatch]);

  useEffect(() => {
    if (!movieId) return;

    (async () => {
      setLoading(true);
      const data = await movieService.getMovieById(movieId);
      if (data) {
        setMovieData(data);
        dispatch(setMovie(data));
      }
      setLoading(false);
    })();
  }, [movieId, dispatch]);

  useEffect(() => {
    if (!movieId || !selectedCity || !selectedDate) {
      setTheatreGroups([]);
      return;
    }

    (async () => {
      try {
        const entries = await theatreService.getTheatresByMovie(
          movieId,
          selectedCity.id,
          selectedDate
        );

        if (!entries || !Array.isArray(entries)) {
          setTheatreGroups([]);
          return;
        }

        const grouped: Record<string, TheatreWithShows> = {};
        const now = new Date();

        entries.forEach((e: any) => {
          if (!e.theatre || !e.theatre.id) return;

          const showStartTime = new Date(
            e.showTime.endsWith("Z") || e.showTime.includes("+")
              ? e.showTime
              : `${e.showTime}+05:30`
          );

          if (showStartTime <= now) return;

          if (!grouped[e.theatre.id]) {
            grouped[e.theatre.id] = { theatre: e.theatre, shows: [] };
          }

          grouped[e.theatre.id].shows.push({
            id: e.showId,
            movieId: e.movieId,
            theatreId: e.theatre.id,
            showTime: e.showTime,
            endTime: e.endTime,
            screenNumber: e.screenNumber || 0,
            screenType: e.screenType || "2D",
            availableSeats: e.availableSeats || 0,
            totalSeats: e.totalSeats || 0,
            priceCategories: e.priceCategories ?? [],
            status: e.status || "Active",
          });
        });

        const result = Object.values(grouped)
          .map((group) => ({
            ...group,
            shows: group.shows.sort(
              (a, b) =>
                new Date(a.showTime).getTime() -
                new Date(b.showTime).getTime()
            ),
          }))
          .filter((group) => group.shows.length > 0);

        setTheatreGroups(result);
      } catch {
        setTheatreGroups([]);
      }
    })();
  }, [movieId, selectedCity, selectedDate]);

  if (loading) {
    return (
      <Container sx={{ mt: 4 }}>
        <Skeleton variant="rectangular" height={420} />
        <Skeleton height={40} sx={{ mt: 3 }} />
      </Container>
    );
  }

  if (!movie) return null;

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "background.default" }}>
      <MovieHero movie={movie} onPlayTrailer={() => setTrailerOpen(true)} />

      <Container sx={{ mt: 3 }}>
        <DateSelector
          selectedDate={selectedDate}
          onDateSelect={(date) => dispatch(setDate(date))}
          numberOfDays={7}
        />
      </Container>

      <MovieShows
        theatreGroups={theatreGroups}
        onSelectShow={(theatre, show) => {
          dispatch(setTheatre(theatre));
          dispatch(setShow(show));
          navigate(`/shows/${show.id}/seats`);
        }}
      />

      <TrailerDialog
        open={trailerOpen}
        trailerUrl={movie.trailerUrl}
        onClose={() => setTrailerOpen(false)}
      />
    </Box>
  );
};

export default MovieDetailsPage;
