import { Box, LinearProgress, Typography } from "@mui/material";
import { formatCurrency } from "../utils/format";

function CategoryProgress({ category, amount, percentage }) {
  return (
    <Box sx={{ mb: 2 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
        <Typography variant="body2">{category}</Typography>
        <Typography variant="body2">
          {formatCurrency(amount)} ({percentage}%)
        </Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={percentage}
        color="primary"
        aria-label={`${category}: ${percentage}% of spending`}
        sx={{ height: 8, borderRadius: 4 }}
      />
    </Box>
  );
}

export default CategoryProgress;