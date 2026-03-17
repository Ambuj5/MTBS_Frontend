import React from "react";
import {
  Box,
  Typography,
  Chip,
  Button,
  Paper,
  Tooltip,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import TheatersIcon from "@mui/icons-material/Theaters";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";

interface MovieHoverCardProps {
  movie: {
    id: string;
    title: string;
    posterUrl: string;
    language: string;
    duration: number;
    bannerUrl?:string;
    rating: string;
    imdbRating: number;
    releaseDate: string;
    availableTheatresCount?: number;
    description?: string;
  };
  onBookNow: (movieId: string) => void;
}

export const MovieHoverCard: React.FC<MovieHoverCardProps> = ({
  movie,
  onBookNow,
}) => {
  return (
    <Paper
      elevation={24}
      sx={{
        position: "absolute",
        top: "50%",
        left: "105%",
        transform: "translateY(-50%)",
        width: 340,
        bgcolor: "rgba(20, 20, 20, 0.98)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(229, 9, 20, 0.3)",
        borderRadius: 2,
        p: 2.5,
        zIndex: 1000,
        opacity: 0,
        pointerEvents: "none",
        transition: "all 0.3s ease",
        ".movie-card:hover &": {
          opacity: 1,
          pointerEvents: "all",
          left: "102%",
        },
      }}
    >
      {/* Title */}
      <Typography
        variant="h6"
        sx={{
          color: "white",
          fontWeight: 800,
          mb: 1,
          fontSize: "1.15rem",
          lineHeight: 1.3,
        }}
      >
        {movie.title}
      </Typography>
 
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1.5 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <StarIcon sx={{ fontSize: 18, color: "#ffd700" }} />
          <Typography sx={{ color: "#ffd700", fontWeight: 700 }}>
            {movie.imdbRating.toFixed(1)}
          </Typography>
        </Box>

        <Chip
          label={movie.rating}
          size="small"
          sx={{
            bgcolor: "rgba(229, 9, 20, 0.2)",
            color: "#e50914",
            fontWeight: 600,
            border: "1px solid rgba(229, 9, 20, 0.4)",
            height: 22,
          }}
        />
      </Box>
 
      <Typography
        variant="body2"
        sx={{
          color: "rgba(255,255,255,0.8)",
          mb: 2,
          lineHeight: 1.5,
          display: "-webkit-box",
          WebkitLineClamp: 3,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {movie.description ||
          "Click to explore showtimes, theatres, and book tickets for this movie."}
      </Typography>
 
      <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
        <Chip
          icon={<AccessTimeIcon />}
          label={`${movie.duration} min`}
          size="small"
          sx={{
            bgcolor: "rgba(255,255,255,0.08)",
            color: "white",
          }}
        />

        <Chip
          label={movie.language}
          size="small"
          sx={{
            bgcolor: "rgba(255,255,255,0.08)",
            color: "white",
          }}
        />

        <Chip
          icon={<CalendarTodayIcon />}
          label={new Date(movie.releaseDate).getFullYear()}
          size="small"
          sx={{
            bgcolor: "rgba(255,255,255,0.08)",
            color: "white",
          }}
        />
      </Box>
 
      {movie.availableTheatresCount !== undefined && (
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 2 }}>
          <TheatersIcon sx={{ fontSize: 16, color: "rgba(255,255,255,0.6)" }} />
          <Typography
            variant="caption"
            sx={{ color: "rgba(255,255,255,0.8)", fontWeight: 500 }}
          >
            {movie.availableTheatresCount}{" "}
            {movie.availableTheatresCount === 1
              ? "Theatre"
              : "Theatres"}{" "}
            available
          </Typography>
        </Box>
      )}
 
      <Box sx={{ display: "flex", gap: 1 }}>
        <Tooltip title="Book tickets for this movie" arrow>
          <Button
            fullWidth
            variant="contained"
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              onBookNow(movie.id);
            }}
            sx={{
              py: 1,
              bgcolor: "#e50914",
              fontWeight: 600,
              fontSize: "0.85rem",
              "&:hover": {
                bgcolor: "#b20710",
              },
            }}
            startIcon={<ConfirmationNumberIcon sx={{ fontSize: 18 }} />}
          >
            Book
          </Button>
        </Tooltip>

        <Tooltip title="Watch trailer" arrow>
          <Button
            variant="outlined"
            size="small"
            onClick={(e) => e.stopPropagation()}
            sx={{
              py: 1,
              px: 2,
              borderColor: "rgba(255,255,255,0.3)",
              color: "white",
              minWidth: "auto",
              "&:hover": {
                borderColor: "white",
                bgcolor: "rgba(255,255,255,0.1)",
              },
            }}
          >
            <PlayArrowIcon sx={{ fontSize: 18 }} />
          </Button>
        </Tooltip>
      </Box>
    </Paper>
  );
};

export default MovieHoverCard;
