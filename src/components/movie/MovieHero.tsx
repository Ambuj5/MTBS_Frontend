import React, { useEffect, useRef, useState } from "react";
import { Box, Container, Typography, Chip, Button } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import type { Movie } from "@/types";

interface Props {
  movie: Movie;
  onPlayTrailer: () => void;
}

const MovieHero: React.FC<Props> = ({ movie, onPlayTrailer }) => {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrollY(window.scrollY);
      if (iframeRef.current) {
        iframeRef.current.style.opacity = window.scrollY > 80 ? "0" : "1";
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const parallaxOffset = Math.min(scrollY * 0.25, 80);

  return (
    <Box sx={{ position: "relative", height: 500, overflow: "hidden", bgcolor: "black" }}>
      {movie.trailerUrl ? (
        <iframe
          ref={iframeRef}
          src={`${movie.trailerUrl}?autoplay=1&mute=1&controls=0&loop=1`}
          allow="autoplay"
          style={{
            position: "absolute",
            inset: "-10%",
            width: "120%",
            height: "120%",
            border: "none",
            pointerEvents: "none",
            transition: "opacity 0.6s ease",
          }}
        />
      ) : (
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${movie.bannerUrl || movie.posterUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      )}

      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,.9), rgba(0,0,0,.3))",
        }}
      />

      <Container
        sx={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          alignItems: "flex-end",
          pb: 5,
          transform: `translateY(-${parallaxOffset}px)`,
        }}
      >
        <Box sx={{ display: "flex", gap: 4 }}>
          <Box component="img" src={movie.posterUrl} sx={{ width: 180, borderRadius: 2 }} />

          <Box>
            <Typography variant="h3" fontWeight={800}>
              {movie.title}
            </Typography>

            <Typography sx={{ mt: 2 }}>{movie.description}</Typography>

            <Box sx={{ mt: 2, display: "flex", gap: 1, flexWrap: "wrap" }}>
              <Chip label={movie.rating} />
              <Chip label={movie.language} />
              {movie.genre.map((g) => (
                <Chip key={g} label={g} variant="outlined" />
              ))}
            </Box>

            {movie.trailerUrl && (
              <Button
                sx={{ mt: 3 }}
                variant="contained"
                size="large"
                startIcon={<PlayArrowIcon />}
                onClick={onPlayTrailer}
              >
                Play Trailer
              </Button>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default MovieHero;
