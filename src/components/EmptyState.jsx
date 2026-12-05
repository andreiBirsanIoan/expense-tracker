import { Box, Button, Typography } from "@mui/material";

function EmptyState({ message, actionLabel, onAction }) {
  return (
    <Box sx={{ textAlign: "center", py: 6 }}>
      <Typography sx={{ mb: actionLabel ? 2 : 0 }}>{message}</Typography>
      {actionLabel && (
        <Button variant="contained" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </Box>
  );
}

export default EmptyState;