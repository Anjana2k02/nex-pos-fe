import { Box, Typography, Paper, Grid, FormControlLabel, Switch, TextField, Divider, Chip, IconButton } from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const PaymentMethods = () => {
  const navigate = useNavigate();
  return (
    <Box sx={{ px: { xs: 1, sm: 2 } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
        <IconButton onClick={() => navigate('/settings')} sx={{ mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4" fontWeight={700}>
          Payment Methods
        </Typography>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Configure accepted payment types for UAE customers.
      </Typography>

      <Paper sx={{ p: 3, borderRadius: 3 }}>
        <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>
          Accepted Methods
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <FormControlLabel control={<Switch defaultChecked />} label="Cash" />
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControlLabel control={<Switch defaultChecked />} label="Card (Visa / Mastercard)" />
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControlLabel control={<Switch defaultChecked />} label="Apple Pay" />
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControlLabel control={<Switch />} label="Google Pay" />
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControlLabel control={<Switch />} label="Samsung Pay" />
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControlLabel control={<Switch />} label="Careem Pay" />
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>
          Bank Account for Settlement
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField fullWidth size="small" label="Bank Name" defaultValue="Emirates NBD" />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField fullWidth size="small" label="IBAN" defaultValue="AE070331234567890123456" />
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>
          Tips & Service
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          <Chip label="No Tip" size="small" />
          <Chip label="5% Tip" size="small" />
          <Chip label="10% Tip" size="small" color="primary" />
          <Chip label="15% Tip" size="small" />
        </Box>
      </Paper>
    </Box>
  );
};

export default PaymentMethods;
