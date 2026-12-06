import { useState } from "react";
import { Box, Button, MenuItem, Stack, TextField, Typography } from "@mui/material";
import { monthLabel } from "../utils/format";
import SummaryCard from "../components/SummaryCard";
import CategoryProgress from "../components/CategoryProgress";
import TransactionForm from "../components/TransactionForm";
import {
  filterTransactions,
  calculateSummary,
  calculateCategoryTotals,
  getAvailableMonths,
} from "../utils/calculations";



function Dashboard({ transactions, onAddTransaction }) {
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toLocaleDateString("sv-SE").slice(0, 7),
  );
  const [dialogOpen, setDialogOpen] = useState(false);
  const months = getAvailableMonths(transactions);
  const monthTransactions = filterTransactions(transactions, { month: selectedMonth });
  const summary = calculateSummary(monthTransactions);
  const categories = calculateCategoryTotals(monthTransactions);

  const addButton = (
    <Button variant="contained" onClick={() => setDialogOpen(true)}>
      Add transaction
    </Button>
  );

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Dashboard
      </Typography>

      {transactions.length === 0 ? (
        <Box sx={{ textAlign: "center", py: 6 }}>
          <Typography sx={{ mb: 2 }}>
            You have no transactions yet. Add your first one to see your monthly summary.
          </Typography>
          {addButton}
        </Box>
      ) : (
        <>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap:"wrap",
              gap: 2,
              mb: 3,
            }}
          >
            <TextField
              select
              size="small"
              label="Month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              sx={{ minWidth: 200 }}
            >
              {months.map((m) => (
                <MenuItem key={m} value={m}>
                  {monthLabel(m)}
                </MenuItem>
              ))}
            </TextField>
            <Button variant="contained" onClick={() => setDialogOpen(true)}>
              Add transaction
            </Button>
          </Box>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 4 }}>
            <SummaryCard title="Balance" amount={summary.balance} kind="balance" />
            <SummaryCard title="Income" amount={summary.income} kind="income" />
            <SummaryCard title="Spending" amount={summary.expense} kind="expense" />
          </Stack>

          <Typography variant="h5" component="h2" gutterBottom>
            Spending by category
          </Typography>

          {categories.length === 0 ? (
            <Typography>No spending recorded for this month.</Typography>
          ) : (
            categories.map((c) => (
              <CategoryProgress
                key={c.category}
                category={c.category}
                amount={c.amount}
                percentage={c.percentage}
              />
            ))
          )}
        </>
      )}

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

export default Dashboard;