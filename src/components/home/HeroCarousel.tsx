import React, { useEffect, useRef, useState } from 'react';
import { Box, IconButton } from '@mui/material';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';

import { HeroBackgroundCarousel } from './HeroBackgroundCarousel';
import { HeroMovieContent } from './HeroMovieContent';
import { Movie } from '@/types';



interface HeroCarouselProps {
  movies: Movie[];
  selectedCity: { name: string; id: string } | null;
  onBookNow: (movieId: string) => void;
}

const SLIDE_DURATION = 7000;

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  movies,
  selectedCity,
  onBookNow,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const pausedRef = useRef(false);

  /* ---------------- AUTO SLIDE (FIXED) ---------------- */

  const startAutoSlide = () => {
    stopAutoSlide();

    intervalRef.current = setInterval(() => {
      if (pausedRef.current) return;

      setDirection('next');
      setCurrentSlide((prev) =>
        prev + 1 >= movies.length ? 0 : prev + 1
      );
    }, SLIDE_DURATION);
  };

  const stopAutoSlide = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    if (!movies.length) return;

    startAutoSlide();
    return stopAutoSlide;
  }, [movies.length]);

  /* ---------------- MANUAL CONTROLS ---------------- */

  const goNext = () => {
    setDirection('next');
    setCurrentSlide((prev) =>
      prev + 1 >= movies.length ? 0 : prev + 1
    );
    startAutoSlide(); // reset timer after manual action
  };

  const goPrev = () => {
    setDirection('prev');
    setCurrentSlide((prev) =>
      prev - 1 < 0 ? movies.length - 1 : prev - 1
    );
    startAutoSlide(); // reset timer after manual action
  };

  if (!movies[currentSlide]) return null;

  return (
    <Box
      className="hero"
      onMouseEnter={() => (pausedRef.current = true)}
      onMouseLeave={() => (pausedRef.current = false)}
      sx={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
      }}
    >
      <HeroBackgroundCarousel
        movies={movies}
        currentSlide={currentSlide}
        direction={direction}
      />

      {/* ----------- LEFT SLIDE BUTTON ----------- */}
      <IconButton
        onClick={goPrev}
        aria-label="Previous slide"
        sx={sliderButtonStyle('left')}
      >
        <ChevronLeftRoundedIcon sx={{ fontSize: 42 }} />
      </IconButton>

      {/* ----------- RIGHT SLIDE BUTTON ----------- */}
      <IconButton
        onClick={goNext}
        aria-label="Next slide"
        sx={sliderButtonStyle('right')}
      >
        <ChevronRightRoundedIcon sx={{ fontSize: 42 }} />
      </IconButton>

      <HeroMovieContent
        movie={movies[currentSlide]}
        movies={movies}
        currentSlide={currentSlide}
        slideDuration={SLIDE_DURATION}
        onSlideChange={setCurrentSlide}
        selectedCity={selectedCity}
        onBookNow={onBookNow}
      />
    </Box>
  );
};

/* ---------------- SLIDER BUTTON UI (UPGRADED) ---------------- */

const sliderButtonStyle = (side: 'left' | 'right') => ({
  position: 'absolute',
  top: '50%',
  [side]: 32,
  transform: 'translateY(-50%)',
  zIndex: 20,

  width: 64,
  height: 64,
  borderRadius: '50%',

  color: 'white',

  boxShadow: '0 12px 40px rgba(229,9,20,0.45)',
  border: '1px solid none',
  backdropFilter: 'blur(12px)',

  opacity: 0,
  transition: 'all 0.35s ease',

  '.hero:hover &': {
    opacity: 1,
  },

  '&:hover': {
    transform: 'translateY(-50%) scale(1.12)',
    boxShadow: '0 18px 60px rgba(229,9,20,0.75)',
  },

  '&:active': {
    transform: 'translateY(-50%) scale(0.95)',
  },
});

export default HeroCarousel;