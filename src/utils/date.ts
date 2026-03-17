import { parseISO } from 'date-fns';
import { DATE_FORMATS } from '@/constants';
import { formatInTimeZone } from 'date-fns-tz';

export const formatDate = (dateString: string): string => {
  try {
    return formatInTimeZone(
      dateString,
      'UTC',
      DATE_FORMATS.DISPLAY_DATE
    );
  } catch {
    return dateString;
  }
};

export const formatDateTime = (dateString: string): string => {
  try {
    return formatInTimeZone(
      dateString,
      'UTC',
      DATE_FORMATS.DISPLAY_DATETIME
    );
  } catch {
    return dateString;
  }
};


export const formatTime = (dateString: string): string => {
  try {
    return formatInTimeZone(
      dateString,
      'UTC',
      DATE_FORMATS.DISPLAY_TIME
    );
  } catch {
    return dateString;
  }
};

export const getRemainingSeconds = (expiryTime: string): number => {
  try {
    const diff = parseISO(expiryTime).getTime() - Date.now();
    return Math.max(0, Math.floor(diff / 1000));
  } catch {
    return 0;
  }
};
