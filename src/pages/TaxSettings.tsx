import { Box, Typography, Paper, Grid, TextField, FormControlLabel, Switch, Divider, IconButton } from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const TaxSettings = () => {
  const navigate = useNavigate();
  return (
    <Box sx={{ px: { xs: 1, sm: 2 } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
        <IconButton onClick={() => navigate('/settings')} sx={{ mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4" fontWeight={700}>
          Tax Settings
        </Typography>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Configure VAT and local fees for UAE compliance.
      </Typography>

      <Paper sx={{ p: 3, borderRadius: 3 }}>
        <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>
          VAT Settings
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <TextField fullWidth size="small" label="VAT Rate (%)" defaultValue={5} type="number" />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField fullWidth size="small" label="VAT Registration" defaultValue="TRN 100000000000003" />
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControlLabel control={<Switch defaultChecked />} label="Prices include VAT" />
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>
          Service Charges
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <TextField fullWidth size="small" label="Service Charge (%)" defaultValue={10} type="number" />
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControlLabel control={<Switch defaultChecked />} label="Apply to dine-in" />
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControlLabel control={<Switch />} label="Apply to delivery" />
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default TaxSettings;
