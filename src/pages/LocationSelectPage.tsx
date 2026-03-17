import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Grid,
  Chip,
  Divider,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";

import CityCard from "@/components/location/CityCard";
import CityCardSkeleton from "@/components/location/CityCardSkeleton";
import CitySearchBar from "@/components/location/CitySearchBar";

import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "@/store";
import { selectBooking, setCity } from "@/store/booking";

import { useNotification } from "@/contexts";
import { useDebounce } from "@/hooks";
import type { City } from "@/types";
import { ROUTES } from "@/constants";
import { locationService } from "@/services";

export const LocationSelectPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const { selectedCity } = useSelector(selectBooking);
  const { showSuccess, showError } = useNotification();

  const [searchQuery, setSearchQuery] = useState("");
  const [cities, setCities] = useState<City[]>([]);
  const [allCities, setAllCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(true);

  const debouncedSearch = useDebounce(searchQuery, 300);

  /* Fetch cities */
  useEffect(() => {
    (async () => {
      try {
        const data = await locationService.getCities();
        setAllCities(data);
        setCities(data);
      } catch {
        showError("Failed to load cities");
      } finally {
        setLoading(false);
      }
    })();
  }, [showError]);

  /* Search filter */
  useEffect(() => {
    if (!debouncedSearch) {
      setCities(allCities);
      return;
    }

    const q = debouncedSearch.toLowerCase();
    setCities(
      allCities.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.state.toLowerCase().includes(q)
      )
    );
  }, [debouncedSearch, allCities]);

  const handleCitySelect = (city: City) => {
    dispatch(setCity(city));
    showSuccess(`Location set to ${city.name}`);
    navigate(ROUTES.MOVIES);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        py: { xs: 5, md: 7 },
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.02) 0%, transparent 40%)",
      }}
    >
      <Container maxWidth="lg">
        {/* ===== Header ===== */}
        <Box sx={{ textAlign: "center", mb: 7 }}>
          <Box
            sx={{
              width: 84,
              height: 84,
              borderRadius: "50%",
              background:
                "linear-gradient(135deg, rgba(229,9,20,0.25), rgba(229,9,20,0.05))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 3,
              boxShadow: "0 12px 30px rgba(229,9,20,0.15)",
            }}
          >
            <LocationOnIcon sx={{ fontSize: 42, color: "primary.main" }} />
          </Box>

          <Typography
            variant="h3"
            fontWeight={800}
            sx={{ letterSpacing: "-0.75px", mb: 1 }}
          >
            Choose Your City
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 460, mx: "auto" }}
          >
            Discover movies, theatres, and showtimes curated for your location
          </Typography>
        </Box>

        {/* ===== Search ===== */}
        <Box sx={{ mb: 6 }}>
          <CitySearchBar value={searchQuery} onChange={setSearchQuery} />
        </Box>

        {/* ===== Popular Cities ===== */}
        {!loading && !searchQuery && allCities.length > 0 && (
          <Box sx={{ mb: 7 }}>
            <Typography
              variant="overline"
              color="text.secondary"
              sx={{ mb: 2, display: "block", letterSpacing: 1 }}
            >
              Popular Locations
            </Typography>

            <Box sx={{ display: "flex", gap: 1.2, flexWrap: "wrap" }}>
              {allCities.slice(0, 4).map((city) => (
                <Chip
                  key={city.id}
                  label={city.name}
                  onClick={() => handleCitySelect(city)}
                  sx={{
                    px: 1.5,
                    fontWeight: 500,
                    backdropFilter: "blur(4px)",
                    backgroundColor:
                      selectedCity?.id === city.id
                        ? "rgba(229,9,20,0.18)"
                        : "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    "&:hover": {
                      backgroundColor: "rgba(229,9,20,0.22)",
                    },
                  }}
                />
              ))}
            </Box>
          </Box>
        )}

        <Divider sx={{ mb: 6, opacity: 0.08 }} />

        {/* ===== Cities Grid ===== */}
        <Grid container spacing={3}>
          {loading
            ? Array.from({ length: 8 }).map((_, index) => (
                <Grid item xs={6} sm={4} md={3} key={index}>
                  <CityCardSkeleton />
                </Grid>
              ))
            : cities.map((city) => (
                <Grid item xs={6} sm={4} md={3} key={city.id}>
                  <CityCard
                    city={city}
                    selected={selectedCity?.id === city.id}
                    onSelect={handleCitySelect}
                  />
                </Grid>
              ))}
        </Grid>

        {/* ===== Empty State ===== */}
        {!loading && cities.length === 0 && (
          <Box sx={{ textAlign: "center", py: 10 }}>
            <Typography
              variant="h6"
              fontWeight={600}
              color="text.secondary"
              gutterBottom
            >
              No cities found
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Try searching with a different name or state
            </Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default LocationSelectPage;
