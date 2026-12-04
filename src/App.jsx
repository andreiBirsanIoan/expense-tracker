import { useState } from 'react'
import { Button } from '@mui/material'
import { Routes, Route } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import NotFoundPage from './pages/NotFoundPage';
import TransactionDetailPage from './pages/TransactionDetailPage';
import TransactionsPage from './pages/TransactionsPage';
import AppLayout from './components/NavBar';

function App() {
  const [count, setCount] = useState(0)

  return (
    <AppLayout>
     <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/transactions" element={<TransactionsPage/>} />
      <Route path="/transactions/abc" element={<TransactionDetailPage/>} />
      <Route path="/orice" element={<NotFoundPage/>} />
      </Routes>
    <Button variant="contained">Test theme</Button> 
    </AppLayout>
  )
}

export default App
