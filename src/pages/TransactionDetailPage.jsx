import {Link, useParams} from "react-router";
import { Box, Button, Card, CardContent, Typography } from "@mui/material";
import { formatCurrency } from "../utils/format";
function TransactionDetail({ transactions }){
    const{id}=useParams();
    const transaction=transactions.find((t)=>t.id===id);

    if (!transaction) {
    return (
      <Box>
        <Typography variant="h4" component="h1" gutterBottom>
          Transaction not found
        </Typography>
        <Typography sx={{ mb: 2 }}>
          This transaction does not exist or was deleted.
        </Typography>
        <Button variant="contained" component={Link} to="/transactions">
          Back to transactions
        </Button>
      </Box>
    );
}
    const isIncome = transaction.type === "income";
  const rows = [
    ["Date", transaction.date],
    ["Type", isIncome ? "Income" : "Expense"],
    ["Category", transaction.category],
    ["Description", transaction.description || "No description"],
  ];

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Transaction details
      </Typography>

      <Card sx={{ maxWidth: 520, mb: 3 }}>
        <CardContent>
          <Typography
            variant="h5"
            component="p"
            sx={{ color: isIncome ? "success.main" : "error.main", fontWeight: 600, mb: 2 }}
          >
            {isIncome ? "+ " : "− "}
            {formatCurrency(transaction.amount)}
          </Typography>

          {rows.map(([label, value]) => (
            <Box key={label} sx={{ display: "flex", gap: 2, mb: 1 }}>
              <Typography color="text.secondary" sx={{ width: 110 }}>
                {label}
              </Typography>
              <Typography>{value}</Typography>
            </Box>
          ))}
        </CardContent>
      </Card>

      <Button component={Link} to="/transactions">
        Back to transactions
      </Button>
    </Box>
  );
}
export default TransactionDetail;