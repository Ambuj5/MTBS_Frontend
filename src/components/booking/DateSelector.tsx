import React from 'react';
import { Box, Button, Typography, IconButton } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

interface DateSelectorProps {
  selectedDate: string | null;
  onDateSelect: (date: string) => void;
  availableDates?: string[]; // expected as yyyy-MM-dd (UTC)
  numberOfDays?: number;
}

function formatUtcDate(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}T00:00:00Z`;
}


function getUtcDayName(offset: number) {
  if (offset === 0) return 'Today';
  if (offset === 1) return 'Tomorrow';

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return days[new Date(Date.now() + offset * 86400000).getUTCDay()];
}

function getUtcMonthName(date: Date) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months[date.getUTCMonth()];
}

export const DateSelector: React.FC<DateSelectorProps> = ({
  selectedDate,
  onDateSelect,
  availableDates,
  numberOfDays = 7,
}) => {
  const [startIndex, setStartIndex] = React.useState(0);

  // UTC "today" at 00:00 UTC
  const now = new Date();
  const todayUtc = new Date(Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate()
  ));

  const dates = Array.from({ length: numberOfDays }, (_, i) => {
    const date = new Date(todayUtc);
    date.setUTCDate(todayUtc.getUTCDate() + i);

    const dateString = formatUtcDate(date);

    return {
      dateString,
      dayName: getUtcDayName(i),
      dayNumber: String(date.getUTCDate()),
      monthName: getUtcMonthName(date),
      isAvailable: availableDates
        ? availableDates.includes(dateString)
        : true,
    };
  });

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <IconButton
        onClick={() => setStartIndex(Math.max(0, startIndex - 1))}
      >
        <ChevronLeftIcon />
      </IconButton>

      {dates.slice(startIndex, startIndex + 7).map(d => (
        <Button
          key={d.dateString}
          onClick={() => d.isAvailable && onDateSelect(d.dateString)}
          disabled={!d.isAvailable}
          variant={selectedDate === d.dateString ? 'contained' : 'outlined'}
        >
          <Typography variant="caption">{d.dayName}</Typography>
          <Typography variant="h6">{d.dayNumber}</Typography>
        </Button>
      ))}

      <IconButton onClick={() => setStartIndex(startIndex + 1)}>
        <ChevronRightIcon />
      </IconButton>
    </Box>
  );
};
