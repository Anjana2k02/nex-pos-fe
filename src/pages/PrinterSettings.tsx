import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  FormControlLabel,
  Switch,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
} from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const PrinterSettings = () => {
  const navigate = useNavigate();
  return (
    <Box sx={{ px: { xs: 1, sm: 2 } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
        <IconButton onClick={() => navigate('/settings')} sx={{ mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4" fontWeight={700}>
          Printer Settings
        </Typography>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Configure receipt, kitchen, and label printers.
      </Typography>

      <Paper sx={{ p: 3, borderRadius: 3 }}>
        <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>
          Receipt Printer
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField fullWidth size="small" label="Printer Name" defaultValue="Front Desk Printer" />
          </Grid>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth size="small">
              <InputLabel>Paper Size</InputLabel>
              <Select label="Paper Size" defaultValue="80mm">
                <MenuItem value="80mm">80mm</MenuItem>
                <MenuItem value="58mm">58mm</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={6}>
            <FormControlLabel control={<Switch defaultChecked />} label="Auto print receipts" />
          </Grid>
          <Grid item xs={12} md={6}>
            <FormControlLabel control={<Switch defaultChecked />} label="Print customer copy" />
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>
          Kitchen Printer
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField fullWidth size="small" label="Printer Name" defaultValue="Kitchen Printer" />
          </Grid>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth size="small">
              <InputLabel>Routing</InputLabel>
              <Select label="Routing" defaultValue="all">
                <MenuItem value="all">All items</MenuItem>
                <MenuItem value="hot">Hot kitchen only</MenuItem>
                <MenuItem value="cold">Cold kitchen only</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={6}>
            <FormControlLabel control={<Switch defaultChecked />} label="Auto print tickets" />
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default PrinterSettings;
