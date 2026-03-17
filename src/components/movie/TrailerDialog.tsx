import { Dialog, Box } from "@mui/material";

interface Props {
  open: boolean;
  trailerUrl?: string;
  onClose: () => void;
}

const TrailerDialog: React.FC<Props> = ({ open, trailerUrl, onClose }) => {
  return (
    <Dialog fullScreen open={open} onClose={onClose}>
      <Box sx={{ height: "100%", bgcolor: "black" }}>
        {trailerUrl && (
          <iframe
            width="100%"
            height="100%"
            src={`${trailerUrl}?autoplay=1`}
            allow="autoplay; fullscreen"
            style={{ border: "none" }}
          />
        )}
      </Box>
    </Dialog>
  );
};

export default TrailerDialog;
