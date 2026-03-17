import React from 'react';
import { Box } from '@mui/material';
import { Movie } from '@/types/movie';

interface Props {
  movies: Movie[];
  currentSlide: number;
  direction: 'next' | 'prev';
}

export const HeroBackgroundCarousel: React.FC<Props> = ({
  movies,
  currentSlide,
  direction,
}) => {
  return (
    <>
      {movies.map((movie, index) => (
        <Box
          key={movie.id}
          sx={{
            position: 'absolute',
            inset: 0,
            opacity: index === currentSlide ? 1 : 0,
            transition: 'opacity 1s ease',
          }}
        >
          {/* Blurred fill */}
          <Box
            component="img"
            src={movie.bannerUrl}
            alt=""
            aria-hidden
            sx={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'blur(40px) brightness(0.6)',
              transform: 'scale(1.2)',
            }}
          />

          {/* Main banner */}
          <Box
            component="img"
            src={movie.bannerUrl}
            alt={movie.title}
            sx={{
              position: 'relative',
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              transform:
                index === currentSlide
                  ? 'scale(1.04)'
                  : direction === 'next'
                  ? 'translateX(3%)'
                  : 'translateX(-3%)',
              transition: 'transform 1.2s ease',
            }}
          />

          {/* Gradient overlay */}
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.2) 70%, rgba(0,0,0,0.9) 100%)',
            }}
          />
        </Box>
      ))}
    </>
  );
};
