import { Box, Typography, Paper, Grid, TextField, Divider, FormControlLabel, Switch, IconButton } from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const StoreSettings = () => {
  const navigate = useNavigate();
  return (
    <Box sx={{ px: { xs: 1, sm: 2 } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
        <IconButton onClick={() => navigate('/settings')} sx={{ mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4" fontWeight={700}>
          Store Settings
        </Typography>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Configure store identity, branch details, and operating preferences.
      </Typography>

      <Paper sx={{ p: 3, borderRadius: 3 }}>
        <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>
          Store Profile
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField fullWidth size="small" label="Store Name" defaultValue="Nexeyo Restaurant" />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField fullWidth size="small" label="Branch" defaultValue="Dubai Marina" />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField fullWidth size="small" label="Phone" defaultValue="+971 4 000 0000" />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField fullWidth size="small" label="TRN (Tax Registration Number)" defaultValue="100000000000003" />
          </Grid>
          <Grid item xs={12}>
            <TextField fullWidth size="small" label="Address" defaultValue="Dubai Marina, Dubai, UAE" />
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>
          Regional Preferences
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <TextField fullWidth size="small" label="Currency" defaultValue="AED" />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField fullWidth size="small" label="Time Zone" defaultValue="Asia/Dubai" />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField fullWidth size="small" label="Locale" defaultValue="en-AE" />
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>
          Operating Options
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <FormControlLabel control={<Switch defaultChecked />} label="Allow split bills" />
          </Grid>
          <Grid item xs={12} md={6}>
            <FormControlLabel control={<Switch defaultChecked />} label="Enable table service" />
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default StoreSettings;
