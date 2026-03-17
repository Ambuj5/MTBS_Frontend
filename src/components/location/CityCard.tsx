import React from "react";
import { Card, CardMedia, Typography, Box } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import type { City } from "@/types";

interface CityCardProps {
  city: City;
  selected: boolean;
  onSelect: (city: City) => void;
}

const CARD_SIZE = 220;

export const CityCard: React.FC<CityCardProps> = ({
  city,
  selected,
  onSelect,
}) => {
  return (
    <Card
      onClick={() => onSelect(city)}
      sx={{
        height: CARD_SIZE,
        width: "100%",
        borderRadius: 3,
        overflow: "hidden",
        cursor: "pointer",
        position: "relative",
        transition: "all 0.35s ease",
        border: selected ? "2px solid" : "1px solid",
        borderColor: selected ? "primary.main" : "divider",

        boxShadow: selected
          ? "0 0 0 3px rgba(229,9,20,0.35), 0 18px 45px rgba(0,0,0,0.45)"
          : "0 10px 28px rgba(0,0,0,0.35)",

        "&:hover": {
          transform: "translateY(-6px) scale(1.015)",
          boxShadow: "0 20px 50px rgba(0,0,0,0.55)",
        },

        "&:hover img": {
          transform: "scale(1.08)",
        },
      }}
    >
      {/* Image */}
      <CardMedia
        component="img"
        image={city.imageUrl}
        alt={city.name}
        sx={{
          height: CARD_SIZE,
          width: "100%",
          objectFit: "cover",
          transition: "transform 0.6s ease",
          filter: "brightness(0.85)",
        }}
      />

      {/* Dark cinematic gradient */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.25), rgba(0,0,0,0.05))",
        }}
      />

      {/* Selected badge */}
      {selected && (
        <Box
          sx={{
            position: "absolute",
            top: 12,
            right: 12,
            width: 30,
            height: 30,
            borderRadius: "50%",
            backgroundColor: "primary.main",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 3,
            boxShadow: "0 6px 16px rgba(229,9,20,0.7)",
          }}
        >
          <CheckCircleIcon sx={{ fontSize: 18, color: "#fff" }} />
        </Box>
      )}

      {/* Bottom content */}
      <Box
        sx={{
          position: "absolute",
          bottom: 14,
          left: 14,
          right: 14,
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <LocationOnIcon
          sx={{
            fontSize: 18,
            color: "rgba(255,255,255,0.85)",
          }}
        />

        <Typography
          fontWeight={700}
          fontSize={18}
          color="white"
          noWrap
          sx={{
            textShadow: "0 3px 10px rgba(0,0,0,0.9)",
            letterSpacing: "0.3px",
          }}
        >
          {city.name}
        </Typography>
      </Box>
    </Card>
  );
};

export default CityCard;
