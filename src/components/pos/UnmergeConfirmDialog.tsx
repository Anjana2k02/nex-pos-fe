import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material';

interface UnmergeConfirmDialogProps {
  open: boolean;
  tableNames: string[];
  onClose: () => void;
  onConfirm: () => void;
}

const UnmergeConfirmDialog = ({ open, tableNames, onClose, onConfirm }: UnmergeConfirmDialogProps) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ fontWeight: 700 }}>Unmerge Tables?</DialogTitle>
      <DialogContent>
        <Typography variant="body2" color="text.secondary">
          This will separate the merged table back into:
        </Typography>
        <Typography variant="body1" fontWeight={600} sx={{ mt: 1 }}>
          {tableNames.join(', ')}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          All tables will be restored to Available status.
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} variant="outlined">
          Cancel
        </Button>
        <Button onClick={onConfirm} variant="contained" color="primary">
          Unmerge
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UnmergeConfirmDialog;
