import { api } from '@/api';
import { API_ENDPOINTS } from '@/constants';
import type { City } from '@/types';

export const locationService = {
  getCities: async (): Promise<City[]> =>
    (await api.get<City[]>(API_ENDPOINTS.CITIES)).data || [],
};
