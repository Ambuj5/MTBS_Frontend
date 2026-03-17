import { api } from '@/api';
import { API_ENDPOINTS } from '@/constants';
import type { Show } from '@/types';

export const showService = {
  getShows: async (params?: Record<string, string>): Promise<Show[]> => {
    const res = await api.get<Show[]>("/shows", { params });
    return res.data ?? [];
  },

  getShowById: async (showId: string): Promise<Show | null> =>
    (await api.get<Show>(API_ENDPOINTS.SHOW_BY_ID(showId))).data || null,
};
