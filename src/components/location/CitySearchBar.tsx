import React from "react";
import {
  Box,
  TextField,
  InputAdornment,
  Paper,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

interface CitySearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const CitySearchBar: React.FC<CitySearchBarProps> = ({
  value,
  onChange,
}) => {
  return (
    <Box sx={{ maxWidth: 520, mx: "auto", mb: 7 }}>
      <Paper
        elevation={0}
        sx={{
          px: 1,
          py: 0.5,
          borderRadius: 3,
          backdropFilter: "blur(8px)",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))",
          border: "1px solid rgba(255,255,255,0.08)",
          transition: "all 0.25s ease",
          "&:focus-within": {
            borderColor: "primary.main",
            boxShadow: "0 0 0 1px rgba(229,9,20,0.4)",
          },
        }}
      >
        <TextField
          fullWidth
          variant="standard"
          placeholder="Search city or state"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          InputProps={{
            disableUnderline: true,
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon
                  sx={{
                    color: "text.secondary",
                    fontSize: 22,
                  }}
                />
              </InputAdornment>
            ),
            sx: {
              px: 2,
              py: 1.5,
              fontSize: "1rem",
              fontWeight: 500,
              letterSpacing: "0.3px",
            },
          }}
        />
      </Paper>
    </Box>
  );
};

export default CitySearchBar;
