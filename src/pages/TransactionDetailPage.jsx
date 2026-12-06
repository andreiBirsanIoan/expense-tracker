import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Box, Button, Card, CardContent, Typography } from "@mui/material";
import TransactionForm from "../components/TransactionForm";
import ConfirmDialog from "../components/ConfirmDialog";
import { formatCurrency } from "../utils/format";

function TransactionDetail({ transactions, onUpdateTransaction, onDeleteTransaction }){
    const { id } = useParams();
    const navigate = useNavigate();
    const [editOpen, setEditOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);

    const transaction = transactions.find((t) => t.id === id);

    if (!transaction) {
    return (
      <Box>
        <Typography variant="h4" component="h1" gutterBottom>
          Transaction not found
        </Typography>
        <Typography sx={{ mb: 2 }}>
          This transaction does not exist or was deleted.
        </Typography>
        <Button component={Link} to="/transactions">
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
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: "wrap" }}>
          <Button variant="contained" onClick={() => setEditOpen(true)}>
                Edit
          </Button>
          <Button variant="outlined" color="error" onClick={() => setDeleteOpen(true)}>
                Delete
          </Button>
          <Button component={Link} to="/transactions">
                Back to transactions
          </Button>
      </Stack>
      {editOpen && (
        <TransactionForm
          open={editOpen}
          onClose={() => setEditOpen(false)}
          onSave={(data) => onUpdateTransaction(transaction.id, data)}
          initialData={transaction}
        />
      )}

      <ConfirmDialog
        open={deleteOpen}
        title="Delete transaction"
        message="Are you sure you want to delete this transaction?"
        onCancel={() => setDeleteOpen(false)}
        onConfirm={() => {
          onDeleteTransaction(transaction.id);
          navigate("/transactions");
        }}
      />
    </Box>
  );
}
export default TransactionDetail;