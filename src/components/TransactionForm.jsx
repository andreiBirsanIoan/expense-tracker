import { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  TextField,
  Stack
} from "@mui/material";
import { CATEGORIES_BY_TYPE } from "../constants/expenseCategories";
import { validateTransaction } from "../utils/validation";

function TransactionForm({ open, onClose, onSave, initialData = null }){
    const today = new Date().toLocaleDateString("sv-SE"); 

    const [type, setType] = useState(initialData?.type ?? "expense");
    const [amount, setAmount] = useState(initialData ? String(initialData.amount) : "");
    const [category, setCategory] = useState(initialData?.category ?? "");
    const [date, setDate] = useState(initialData?.date ?? today);
    const [description, setDescription] = useState(initialData?.description ?? "");
    const [errors, setErrors] = useState({});

function handleSubmit(e){
    e.preventDefault();
    
    const result=validateTransaction({
        type,
        amount,
        category,
        date,
        description,
    });

    if(!result.isValid){
        setErrors(result.errors);
        return;
    }

    onSave({
        type,
        amount:result.amountValue,
        category,
        date,
        description:description.trim(),
    });
    onClose();
}

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>{initialData ? "Edit transaction" : "Add transaction"}</DialogTitle>

      <DialogContent component="form" id="transaction-form" onSubmit={handleSubmit} noValidate>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            select
            autoFocus
            fullWidth
            margin="dense"
            label="Type"
            value={type}
            onChange={(event) => {
              setType(event.target.value);
              setCategory("");
            }}
            error={Boolean(errors.type)}
            helperText={errors.type}
          >
            <MenuItem value="expense">Expense</MenuItem>
            <MenuItem value="income">Income</MenuItem>
          </TextField>

          <TextField
            fullWidth
            label="Amount (lei)"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            error={Boolean(errors.amount)}
            helperText={errors.amount}
            slotProps={{ htmlInput: { inputMode: "decimal" } }}
          />

          <TextField
            select
            fullWidth
            label="Category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            error={Boolean(errors.category)}
            helperText={errors.category}
          >
            {CATEGORIES_BY_TYPE[type].map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            fullWidth
            type="date"
            label="Date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            error={Boolean(errors.date)}
            helperText={errors.date}
            slotProps={{ inputLabel: { shrink: true } }}
          />

          <TextField
            fullWidth
            label="Description (optional)"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            error={Boolean(errors.description)}
            helperText={errors.description}
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button type="submit" form="transaction-form" variant="contained" onClick={handleSubmit}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default TransactionForm;