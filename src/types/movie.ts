// export interface Movie {
//   id: string;
//   title: string;
//   description: string;
//   duration: number;
//   genre: string[];
//   language: string;
//   releaseDate: string;
//   rating: string;
//   posterUrl: string;
//   bannerUrl?: string;
//   trailerUrl?: string;
//   cast: CastMember[];
//   director: string;
//   imdbRating?: number;
// }

// export interface CastMember {
//   name: string;
//   role: string;
//   imageUrl?: string;
// }

export interface Movie {
  id: string;
  title: string;
  description: string;
  duration: number;
  genre: string[];
  language: string;
  releaseDate: string;
  rating: string;
  posterUrl: string;
  bannerUrl?: string;
  trailerUrl?: string;
  cast: CastMember[];
  director: string;

  /** FIX: Not optional */
  imdbRating: number;

  /** Required for MovieCard + backend MoviesController */
  status: "NowShowing" | "ComingSoon" | "Ended";

  /** Optional show-related metadata from backend */
  availableTheatresCount?: number;
  hasShowsToday?: boolean;
  nextShowTime?: string | null;
}

export interface CastMember {
  name: string;
  role: string;
  imageUrl?: string;
}
