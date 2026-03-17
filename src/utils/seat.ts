import type { SeatCategory } from '@/types';

export const formatSeatLabel = (row: string, number: number): string =>
  `${row}-${number}`;

export const formatSeatsDisplay = (seats: { row: string; number: number }[]): string =>
  [...seats]
    .sort((a, b) => a.row !== b.row ? a.row.localeCompare(b.row) : a.number - b.number)
    .map(s => `${s.row}-${s.number}`)
    .join(', ');

export const getSeatCategoryColor = (category: SeatCategory): string => ({
  PLATINUM: '#9333ea',
  GOLD: '#f59e0b',
  SILVER: '#6b7280',
}[category]);
