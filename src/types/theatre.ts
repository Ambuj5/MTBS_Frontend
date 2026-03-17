export interface Theatre {
  id: string;
  name: string;
  areaId: string;
  cityId: string;
  address: string;
  facilities: string[];
  totalScreens: number;
  imageUrl?: string;
  rating?: number;
}
