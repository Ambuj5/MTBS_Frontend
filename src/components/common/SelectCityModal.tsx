import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";

interface SelectCityModalProps {
  open: boolean;
  onClose: () => void;
  onSelectCity: () => void;
}

export const SelectCityModal: React.FC<SelectCityModalProps> = ({
  open,
  onClose,
  onSelectCity,
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
    >
      <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <LocationOnIcon color="primary" />
        Select Your City
      </DialogTitle>

      <DialogContent>
        <Box sx={{ mt: 1 }}>
          <Typography variant="body1">
            Please select your city to see available movies, theatres, and show timings.
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={onSelectCity}
        >
          Select City
        </Button>
      </DialogActions>
    </Dialog>
  );
};
