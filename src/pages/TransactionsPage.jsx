import { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import FilterBar from "../components/FilterBar";
import { filterTransactions,getAvailableMonths } from "../utils/calculations";
import EmptyState from "../components/EmptyState";
import TransactionForm from "../components/TransactionForm";
import TransactionTable from "../components/TransactionTable";
import ConfirmDialog from "../components/ConfirmDialog";
function TransactionsPage({ transactions, onAddTransaction, onUpdateTransaction, onDeleteTransaction }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [filters, setFilters] = useState({ month: "", type: "", category: "", search: "" });
  const filtered = filterTransactions(transactions, filters);
  const months = getAvailableMonths(transactions);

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
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 2, mb: 3 }}>
        <Typography variant="h4" component="h1">
          Transactions
        </Typography>
        {transactions.length > 0 && (
          <Button variant="contained" onClick={handleOpenAdd}>
            Add transaction
          </Button>
        )}
      </Box>
      {transactions.length === 0 ? (
  <EmptyState
    message="You have no transactions yet."
    actionLabel="Add transaction"
    onAction={handleOpenAdd}
  />
) : (
  <>
    <FilterBar filters={filters} onChange={setFilters} months={months} />
    {filtered.length === 0 ? (
      <EmptyState message="Nothing found." />
    ) : (
      <TransactionTable
        transactions={filtered}
        onEdit={handleOpenEdit}
        onDelete={(id) => setDeletingId(id)}
      />
    )}
  </>
)}
     

        <TransactionForm
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
          onSave={handleSave}
          initialData={editingTransaction}
          
        />
       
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