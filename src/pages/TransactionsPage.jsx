import { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import TransactionForm from "../components/TransactionForm";
import TransactionTable from "../components/TransactionTable";
import ConfirmDialog from "../components/ConfirmDialog";
function TransactionsPage({ transactions, onAddTransaction, onUpdateTransaction, onDeleteTransaction }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  function handleOpenAdd() {
  setEditingTransaction(null);
  setDialogOpen(true);
}

function handleOpenEdit(transaction) {
  setEditingTransaction(transaction);
  setDialogOpen(true);
}

function handleSave(data) {
  if (editingTransaction) {
    onUpdateTransaction(editingTransaction.id, data);
  } else {
    onAddTransaction(data);
  }
}
  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4" component="h1">
          Transactions
        </Typography>
        <Button variant="contained" onClick={handleOpenAdd}>
          Add transaction
        </Button>
      </Box>

      <TransactionTable
        transactions={transactions}
        onEdit={handleOpenEdit}
        onDelete={(id) => setDeletingId(id)}
      />

      {dialogOpen && (
        <TransactionForm
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
          onSave={handleSave}
          initialData={editingTransaction}
          
        />
       
      )}
      <ConfirmDialog
        open={Boolean(deletingId)}
        title="Delete transaction"
        message="Are you sure you want to delete this transaction?"
        onCancel={() => setDeletingId(null)}
        onConfirm={() => {
          onDeleteTransaction(deletingId);
          setDeletingId(null);
        }}
      />
    </Box>
    
  );
}

export default TransactionsPage;