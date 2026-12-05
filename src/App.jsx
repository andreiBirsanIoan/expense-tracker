import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import { useLocalStorage } from './hooks/useLocalStorage';
import {Alert,Snackbar} from "@mui/material"
import DashboardPage from './pages/DashboardPage';
import NotFoundPage from './pages/NotFoundPage';
import TransactionDetailPage from './pages/TransactionDetailPage';
import TransactionsPage from './pages/TransactionsPage';
import AppLayout from './components/NavBar';


function App() {
  const [transactions, setTransactions, storageError] = useLocalStorage("transactions", []);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  function addTransaction(data){
    const newTransaction={
      id:crypto.randomUUID(),
      ...data,
    };
    setTransactions((prev)=>[newTransaction,...prev]);
    setSnackbarMessage("Transaction saved");
  }
  function updateTransaction(id,data){
    setTransactions((prev)=>
      prev.map((t)=>(t.id===id?{...t,...data}:t))
    );
    setSnackbarMessage("Transaction saved");
  }
  function deleteTransaction(id) {
  setTransactions((prev) => prev.filter((t) => t.id !== id));
  setSnackbarMessage("Transaction deleted");
}
  return (
    <AppLayout>
      {storageError && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          Saved data was corrupted, started with an empty list.
        </Alert>
      )}
     <Routes>
      <Route path="/" element={<DashboardPage transactions={transactions} onAddTransaction={addTransaction} />} />
      <Route path="/transactions" element={<TransactionsPage transactions={transactions} onAddTransaction={addTransaction} onUpdateTransaction={updateTransaction} onDeleteTransaction={deleteTransaction} />} />
      <Route path="/transactions/:id" element={<TransactionDetailPage  transactions={transactions} onUpdateTransaction={updateTransaction} onDeleteTransaction={deleteTransaction} />} />
      <Route path="/*" element={<NotFoundPage/>} />
      </Routes>
      <Snackbar
        open={Boolean(snackbarMessage)}
        autoHideDuration={3000}
        onClose={(_, reason) => {
            if (reason === "clickaway") return;
            setSnackbarMessage("");
        }}
        message={snackbarMessage}
      />
    </AppLayout>
  )
}

export default App
