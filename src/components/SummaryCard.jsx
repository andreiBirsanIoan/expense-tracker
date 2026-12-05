import { Card, CardContent, Typography } from "@mui/material";
import { formatCurrency } from "../utils/format";

const COLORS = { income: "success.main", expense: "error.main", balance: "text.primary" };
const SIGNS = { income: "+ ", expense: "− ", balance: "" };

function SummaryCard({ title, amount, kind }) {
  return (
    <Card sx={{ flex: 1 }}>
      <CardContent>
        <Typography variant="subtitle2" color="text.secondary">
          {title}
        </Typography>
        <Typography variant="h5" component="p" sx={{ color: COLORS[kind], fontWeight: 600 }}>
          {SIGNS[kind]}{formatCurrency(amount)}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default SummaryCard;