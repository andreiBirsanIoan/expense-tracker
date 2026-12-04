import { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import TransactionForm from "../components/TransactionForm";

function TransactionsPage({ transactions, onAddTransaction }) {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4" component="h1">
          Transactions
        </Typography>
        <Button variant="contained" onClick={() => setDialogOpen(true)}>
          Add transaction
        </Button>
      </Box>

      <Typography>Total saved: {transactions.length}</Typography>

      {dialogOpen && (
        <TransactionForm
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
          onSave={onAddTransaction}
        />
      )}
    </Box>
  );
}

export default TransactionsPage;