import {
  Box,
  Typography,
  Grid,
  Paper,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  alpha,
} from '@mui/material';
import {
  LocalOffer as DiscountIcon,
  LocalShipping as DeliveryIcon,
  Store as StoreIcon,
  Payment as PaymentIcon,
  Receipt as TaxIcon,
  People as UsersIcon,
  Print as PrinterIcon,
  ChevronRight as ChevronRightIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

interface SettingsMenuItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  path: string;
  enabled: boolean;
}

const settingsMenuItems: SettingsMenuItem[] = [
  {
    id: 'discounts',
    title: 'Discounts',
    description: 'Manage discounts, promotions, and offers',
    icon: <DiscountIcon />,
    path: '/settings/discounts',
    enabled: true,
  },
  {
    id: 'delivery-partners',
    title: 'Delivery Partners',
    description: 'Manage aggregators and delivery channels',
    icon: <DeliveryIcon />,
    path: '/settings/delivery-partners',
    enabled: true,
  },
  {
    id: 'store',
    title: 'Store Settings',
    description: 'Configure store information and preferences',
    icon: <StoreIcon />,
    path: '/settings/store',
    enabled: true,
  },
  {
    id: 'payment',
    title: 'Payment Methods',
    description: 'Manage accepted payment methods',
    icon: <PaymentIcon />,
    path: '/settings/payment',
    enabled: true,
  },
  {
    id: 'tax',
    title: 'Tax Settings',
    description: 'Configure tax rates and rules',
    icon: <TaxIcon />,
    path: '/settings/tax',
    enabled: true,
  },
  {
    id: 'users',
    title: 'Users & Permissions',
    description: 'Manage staff accounts and roles',
    icon: <UsersIcon />,
    path: '/settings/users',
    enabled: true,
  },
  {
    id: 'printer',
    title: 'Printer Settings',
    description: 'Configure receipt and kitchen printers',
    icon: <PrinterIcon />,
    path: '/settings/printer',
    enabled: true,
  },
];

const Settings = () => {
  const navigate = useNavigate();

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 3 }}>
        Settings
      </Typography>
      <Grid container spacing={2}>
        {settingsMenuItems.map((item) => (
          <Grid item xs={12} sm={6} key={item.id}>
            <Paper
              elevation={item.enabled ? 2 : 0}
              sx={{
                borderRadius: 3,
                overflow: 'hidden',
                border: '1px solid',
                borderColor: item.enabled ? 'transparent' : 'divider',
                opacity: item.enabled ? 1 : 0.6,
                transition: 'all 0.2s ease-in-out',
                '&:hover': item.enabled
                  ? {
                      elevation: 6,
                      transform: 'translateY(-2px)',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
                    }
                  : undefined,
              }}
            >
              <ListItemButton
                onClick={() => item.enabled && navigate(item.path)}
                disabled={!item.enabled}
                sx={{
                  py: 3,
                  px: 3,
                  '&:hover': {
                    backgroundColor: item.enabled
                      ? (theme) => alpha(theme.palette.primary.main, 0.06)
                      : undefined,
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 64 }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: item.enabled
                        ? (theme) => alpha(theme.palette.primary.main, 0.12)
                        : 'grey.100',
                      color: item.enabled ? 'primary.main' : 'text.disabled',
                      '& .MuiSvgIcon-root': { fontSize: 26 },
                    }}
                  >
                    {item.icon}
                  </Box>
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Typography
                      fontSize="1.15rem"
                      fontWeight={700}
                      color={item.enabled ? 'text.primary' : 'text.disabled'}
                      sx={{ mb: 0.3 }}
                    >
                      {item.title}
                    </Typography>
                  }
                  secondary={
                    <Typography
                      variant="body2"
                      fontSize="0.875rem"
                      color={item.enabled ? 'text.secondary' : 'text.disabled'}
                    >
                      {item.description}
                    </Typography>
                  }
                />
                {item.enabled && (
                  <ChevronRightIcon
                    sx={{ color: 'text.secondary', fontSize: 28 }}
                  />
                )}
              </ListItemButton>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Settings;
