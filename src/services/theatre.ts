import { api } from "@/api";
import { API_ENDPOINTS } from "@/constants";
import type { Theatre } from "@/types";

export const theatreService = {
  // ✅ City → Theatres
  getTheatresByCity: async (cityId: string): Promise<Theatre[]> =>
    (await api.get<Theatre[]>(API_ENDPOINTS.THEATRES_BY_CITY(cityId))).data ||
    [],

  // ✅ Theatre details
  getTheatreById: async (
    theatreId: string,
    cityId: string
  ): Promise<Theatre | null> =>
    (await api.get<Theatre>(API_ENDPOINTS.THEATRE_BY_ID(theatreId, cityId)))
      .data || null,
 
getTheatresByMovie: async (
  movieId: string,
  cityId: string,
  date?: string    
): Promise<any[]> => {
  try {
    const params = new URLSearchParams();
    params.append("cityId", cityId);

if (date) {
  // date is already a UTC date (YYYY-MM-DD)
  params.append("date", date);
}

    const response = await api.get<any>(
      `${API_ENDPOINTS.THEATRES_BY_MOVIE(movieId)}?${params.toString()}`
    );

    const data = response.data?.data || response.data;
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Error fetching theatres by movie:", error);
    return [];
  }
}   


};
