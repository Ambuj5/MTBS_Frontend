import { Box, Container, Typography, Chip } from "@mui/material";
import type { Show, Theatre } from "@/types";
import { formatTime } from "@/utils";

interface TheatreWithShows {
  theatre: Theatre;
  shows: Show[];
}

interface Props {
  theatreGroups: TheatreWithShows[];
  onSelectShow: (theatre: Theatre, show: Show) => void;
}

const MovieShows: React.FC<Props> = ({ theatreGroups, onSelectShow }) => {
  return (
    <Container sx={{ mt: 4, pb: 6 }}>
      {theatreGroups.length === 0 ? (
        <Typography color="text.secondary" textAlign="center" py={4}>
          No shows available for this movie
        </Typography>
      ) : (
        theatreGroups.map(({ theatre, shows }) => (
          <Box key={theatre.id} sx={{ mb: 4 }}>
            <Typography fontWeight={600}>{theatre.name}</Typography>

            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 1 }}>
              {shows.map((show) => (
                <Chip
                  key={show.id}
                  label={formatTime(show.showTime)}
                  clickable
                  variant="outlined"
                  onClick={() => onSelectShow(theatre, show)}
                />
              ))}
            </Box>
          </Box>
        ))
      )}
    </Container>
  );
};

export default MovieShows;
