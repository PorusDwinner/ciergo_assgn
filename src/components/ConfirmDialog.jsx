import { Dialog, DialogContent, DialogActions, Typography, Button } from '@mui/material';

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  message,
  confirmLabel,
  confirmColor = 'primary'
}) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { borderRadius: 3, p: 1, minWidth: 380 } }}>
      <DialogContent>
        <Typography fontSize="0.95rem" fontWeight={500}>
          {message}
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button
          variant="outlined"
          fullWidth
          onClick={onClose}
          sx={{
            borderColor: 'divider',
            color: 'text.primary'
          }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          fullWidth
          color={confirmColor}
          onClick={onConfirm}
        >
          {confirmLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
