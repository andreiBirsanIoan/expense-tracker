import{
    Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  DialogContentText,
  Button
} from '@mui/material';
function ConfirmDialog({open,title,message,onCancel,onConfirm}){
    return(
        <Dialog open={open} onClose={onCancel}>
            <DialogTitle>{title}</DialogTitle>
            <DialogContent>
                <DialogContentText>{message}</DialogContentText>
            </DialogContent>
                <DialogActions>
                    <Button onClick={onCancel} autoFocus>Cancel</Button>
                    <Button variant="contained" color="error" onClick={onConfirm}>Delete</Button>
                </DialogActions>
            
        </Dialog>
    )
}
export default ConfirmDialog;