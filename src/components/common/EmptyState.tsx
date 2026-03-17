import React from 'react';
import { Box, Typography, Button, SvgIconProps } from '@mui/material';
import SearchOffIcon from '@mui/icons-material/SearchOff';

interface EmptyStateProps {
  icon?: React.ReactElement<SvgIconProps>;
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
}) => (
  <Box sx={{ textAlign: 'center', py: 8 }}>
    <Box sx={{ mb: 2 }}>
      {icon ? icon : <SearchOffIcon sx={{ fontSize: 48, opacity: 0.5 }} />}
    </Box>
    <Typography variant="h6" fontWeight={600}>
      {title}
    </Typography>
    {description && (
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        {description}
      </Typography>
    )}
    {action && (
      <Button variant="outlined" sx={{ mt: 3 }} onClick={action.onClick}>
        {action.label}
      </Button>
    )}
  </Box>
);
