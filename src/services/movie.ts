import { api } from "@/api";
import { API_ENDPOINTS } from "@/constants";
import type { Movie } from "@/types";
 

export interface PaginatedMoviesResponse {
  movies: Movie[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}
 

export const movieService = {
  getMoviesByCity: async (cityId: string): Promise<Movie[]> => {
    const res = await api.get<Movie[]>(
      API_ENDPOINTS.MOVIES_BY_CITY(cityId)
    );

    return res.data ?? [];
  },

  searchMoviesByCity: async (
    cityId: string,
    query: string
  ): Promise<Movie[]> => {
    const res = await api.get<Movie[]>(
      API_ENDPOINTS.SEARCH_MOVIES_BY_CITY(cityId, query)
    );

    return res.data ?? [];
  },

  getMovieById: async (id: string): Promise<Movie | null> => {
    const res = await api.get<Movie>(
      API_ENDPOINTS.MOVIE_BY_ID(id)
    );

    return res.data ?? null;
  },

  getNowShowingMoviesPaginated: async (
    cityId: string,
    page: number,
    pageSize = 4,
    filters?: {
      search?: string;
      genre?: string;
      language?: string;
    }
  ): Promise<PaginatedMoviesResponse> => {
    page = Number.isFinite(page) && page > 0 ? page : 1;
    pageSize = pageSize > 0 ? pageSize : 4;
    const params = new URLSearchParams({
      page: page.toString(),
      pageSize: pageSize.toString(),
    });

    if (filters?.search) params.append("search", filters.search);
    if (filters?.genre) params.append("genre", filters.genre);
    if (filters?.language) params.append("language", filters.language);

    const res = await api.get<PaginatedMoviesResponse>(
      `/movies/by-city/${cityId}/paginated?${params.toString()}`
    );

    if (!res.data) {
      throw new Error("Pagination data missing from API response");
    }

    return res.data;
  },
};
