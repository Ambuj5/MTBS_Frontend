import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";
import { ROUTES } from "@/constants";
import { Movie } from "@/types";

import { HeroCarousel } from "@/components/home/HeroCarousel";
import { TopRatedMovies } from "@/components/home/TopRatedMovies";
import { NowShowingMovies } from "@/components/home/NowShowingMovies";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { Loading } from "@/components/common";

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const selectedCity = useSelector(
    (state: RootState) => state.booking.selectedCity
  );

  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  /* ---------------- Redirect if City Not Selected ---------------- */
  useEffect(() => {
    if (!selectedCity) {
      navigate(ROUTES.LOCATION_SELECT, { replace: true });
    }
  }, [selectedCity, navigate]);

  /* ---------------- Fetch Movies (Only After City Exists) ---------------- */
  useEffect(() => {
    if (!selectedCity?.id) return;

    const fetchMovies = async () => {
      try {
        setLoading(true);

        const baseUrl = import.meta.env.VITE_API_BASE_URL;
        const endpoint = `${baseUrl}/Movies/by-city/${selectedCity.id}`;

        const response = await fetch(endpoint);
        if (!response.ok) throw new Error(`Status ${response.status}`);

        const contentType = response.headers.get("content-type");
        if (!contentType?.includes("application/json")) {
          throw new Error("Invalid content type");
        }

        const result = await response.json();
        setMovies(result?.success ? result.data ?? [] : []);
      } catch (error) {
        console.error("Error fetching movies:", error);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [selectedCity?.id]);

  /* ---------------- Prevent UI Flicker During Redirect ---------------- */
  if (!selectedCity) {
    return null;
  }

  const handleBookNow = (movieId: string) => {
    navigate(`${ROUTES.MOVIES}/${movieId}`);
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#000" }}>
      {loading && movies.length === 0 && (
        <Box sx={{ textAlign: "center", py: 6, color: "#fff" }}>
          <Typography variant="h6">
            <Loading />
          </Typography>
        </Box>
      )}

      {movies.length > 0 && (
        <>
          <HeroCarousel
            movies={movies}
            selectedCity={selectedCity}
            onBookNow={handleBookNow}
          />

          <TopRatedMovies
            movies={movies}
            selectedCity={selectedCity}
            onBookNow={handleBookNow}
          />

          <NowShowingMovies selectedCity={selectedCity} />
        </>
      )}

      <FeaturesSection />
    </Box>
  );
};

export default HomePage;
