import { Link } from "react-router-dom";
import { Box, Button, Typography } from "@mui/material";

function NotFound() {
  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Page not found
      </Typography>
      <Typography sx={{ mb: 2 }}>The page you are looking for does not exist.</Typography>
      <Button variant="contained" component={Link} to="/">
        Back to dashboard
      </Button>
    </Box>
  );
}

export default NotFound;