import {
  Box,
  Typography,
  Grid,
  Paper,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  LocalOffer as DiscountIcon,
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
    id: 'store',
    title: 'Store Settings',
    description: 'Configure store information and preferences',
    icon: <StoreIcon />,
    path: '/settings/store',
    enabled: false,
  },
  {
    id: 'payment',
    title: 'Payment Methods',
    description: 'Manage accepted payment methods',
    icon: <PaymentIcon />,
    path: '/settings/payment',
    enabled: false,
  },
  {
    id: 'tax',
    title: 'Tax Settings',
    description: 'Configure tax rates and rules',
    icon: <TaxIcon />,
    path: '/settings/tax',
    enabled: false,
  },
  {
    id: 'users',
    title: 'Users & Permissions',
    description: 'Manage staff accounts and roles',
    icon: <UsersIcon />,
    path: '/settings/users',
    enabled: false,
  },
  {
    id: 'printer',
    title: 'Printer Settings',
    description: 'Configure receipt and kitchen printers',
    icon: <PrinterIcon />,
    path: '/settings/printer',
    enabled: false,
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
        <Grid item xs={12}>
          <Paper sx={{ borderRadius: 2, overflow: 'hidden' }}>
            <List disablePadding>
              {settingsMenuItems.map((item, index) => (
                <ListItem
                  key={item.id}
                  disablePadding
                  divider={index < settingsMenuItems.length - 1}
                >
                  <ListItemButton
                    onClick={() => item.enabled && navigate(item.path)}
                    disabled={!item.enabled}
                    sx={{
                      py: 2,
                      '&:hover': {
                        backgroundColor: item.enabled
                          ? 'rgba(255, 107, 53, 0.08)'
                          : undefined,
                      },
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        color: item.enabled ? 'primary.main' : 'text.disabled',
                        minWidth: 48,
                      }}
                    >
                      {item.icon}
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography
                          fontWeight={500}
                          color={item.enabled ? 'text.primary' : 'text.disabled'}
                        >
                          {item.title}
                        </Typography>
                      }
                      secondary={
                        <Typography
                          variant="body2"
                          color={item.enabled ? 'text.secondary' : 'text.disabled'}
                        >
                          {item.description}
                          {!item.enabled && ' (Coming Soon)'}
                        </Typography>
                      }
                    />
                    {item.enabled && (
                      <ChevronRightIcon sx={{ color: 'text.secondary' }} />
                    )}
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Settings;
