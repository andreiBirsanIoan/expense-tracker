import{
    TableContainer,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    Paper,
    IconButton,
    Stack,
    Typography, 
    Link as MuiLink
} from '@mui/material';
import{ Edit , Delete } from '@mui/icons-material';
import { Link as RouterLink} from 'react-router-dom';
import { formatCurrency } from '../utils/format';
function TransactionTable({transactions,onEdit,onDelete}){
    return(
    <TableContainer component={Paper} sx={{overflowX:"auto"}}>
        <Table aria-label="Transactions">
            <TableHead>
                <TableRow>
                    <TableCell>Date</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell>Category</TableCell>
                    <TableCell>Type</TableCell>
                    <TableCell align="right">Amount</TableCell>
                    <TableCell align="right">Actions</TableCell>
                </TableRow>
                </TableHead>
                <TableBody>
                    {transactions.map((t)=>(
                            <TableRow key={t.id} hover>
                                <TableCell>{t.date}</TableCell>
                                <TableCell>
                                    <MuiLink component={RouterLink} to={`/transactions/${t.id}`} underline="hover">
                                        {t.description || "No description"}
                                    </MuiLink>
                                </TableCell>
                                <TableCell>{t.category}</TableCell>
                                <TableCell>{t.type==="income"?"Income":"Expense"}</TableCell>
                                <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                                    <Typography component="span" sx={{color:t.type==="income"?"success.main":"error.main"}}>
                                        {t.type==="income" ? "+" : "-"} {formatCurrency(t.amount)}
                                    </Typography>
                                </TableCell>
                                <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                                    <Stack direction="row" sx={{ justifyContent: "flex-end" }}>
                                        <IconButton aria-label="Edit transaction" onClick={()=>onEdit(t)}>
                                            <Edit />
                                        </IconButton>
                                        <IconButton color="error" aria-label="Delete transaction" onClick={()=>onDelete(t.id)}>
                                            <Delete />
                                        </IconButton>
                                    </Stack>
                                </TableCell>
                            </TableRow>
                    )
                    )}
                </TableBody>
        </Table>
    </TableContainer>
    );
}
export default TransactionTable;