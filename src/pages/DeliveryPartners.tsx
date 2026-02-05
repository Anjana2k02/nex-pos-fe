import { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  FormControlLabel,
  Switch,
  TextField,
  Chip,
  Divider,
  IconButton,
} from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const deliveryPartners = [
  { id: 'talabat', name: 'Talabat' },
  { id: 'deliveroo', name: 'Deliveroo' },
  { id: 'careem', name: 'Careem' },
  { id: 'noon', name: 'Noon Food' },
  { id: 'smiles', name: 'Smiles' },
];

const DeliveryPartners = () => {
  const navigate = useNavigate();
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    talabat: true,
    deliveroo: true,
    careem: false,
    noon: false,
    smiles: false,
  });

  return (
    <Box sx={{ px: { xs: 1, sm: 2 } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
        <IconButton onClick={() => navigate('/settings')} sx={{ mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4" fontWeight={700}>
          Delivery Partners
        </Typography>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Manage aggregator integrations and channels for online orders.
      </Typography>

      <Paper sx={{ p: 3, borderRadius: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={7}>
            <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
              Partners
            </Typography>
            <Grid container spacing={2}>
              {deliveryPartners.map((partner) => (
                <Grid item xs={12} sm={6} key={partner.id}>
                  <Paper
                    variant="outlined"
                    sx={{ p: 2, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                  >
                    <Box>
                      <Typography fontWeight={600}>{partner.name}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        Channel ID: {partner.id.toUpperCase()}
                      </Typography>
                    </Box>
                    <FormControlLabel
                      control={
                        <Switch
                          size="small"
                          checked={Boolean(enabled[partner.id])}
                          onChange={(e) =>
                            setEnabled((prev) => ({ ...prev, [partner.id]: e.target.checked }))
                          }
                        />
                      }
                      label={enabled[partner.id] ? 'Enabled' : 'Disabled'}
                    />
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Grid>

          <Grid item xs={12} md={5}>
            <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
              Partner Defaults
            </Typography>
            <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
              <TextField
                fullWidth
                size="small"
                label="Default Prep Time (mins)"
                type="number"
                defaultValue={25}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                size="small"
                label="Pickup Buffer (mins)"
                type="number"
                defaultValue={10}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                size="small"
                label="Delivery Fee (AED)"
                type="number"
                defaultValue={5}
              />
              <Divider sx={{ my: 2 }} />
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Active channels
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {deliveryPartners
                  .filter((partner) => enabled[partner.id])
                  .map((partner) => (
                    <Chip key={partner.id} label={partner.name} size="small" />
                  ))}
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default DeliveryPartners;
