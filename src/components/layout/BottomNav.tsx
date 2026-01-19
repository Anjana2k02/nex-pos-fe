import { Paper, BottomNavigation, BottomNavigationAction } from '@mui/material';
import {
  PointOfSale,
  Kitchen,
  LocalBar,
  Dashboard,
  Settings,
  Logout,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useBusinessType } from '../../context/BusinessTypeContext';
import { useMemo } from 'react';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { businessType, hasKitchen, hasBar } = useBusinessType();

  const navItems = useMemo(() => {
    // Determine POS path based on business type
    const posPath = businessType === 'grocery' ? '/order/new/cashier' : '/pos';

    const items = [
      { label: 'POS', icon: <PointOfSale />, path: posPath, show: true },
      { label: 'Kitchen', icon: <Kitchen />, path: '/kitchen', show: hasKitchen },
      { label: 'Bar', icon: <LocalBar />, path: '/bar', show: hasBar },
      { label: 'Dashboard', icon: <Dashboard />, path: '/dashboard', show: true },
      { label: 'Settings', icon: <Settings />, path: '/settings', show: true },
      { label: 'Logout', icon: <Logout />, path: null, show: true },
    ];
    return items.filter(item => item.show);
  }, [businessType, hasKitchen, hasBar]);

  const getValueFromPath = (path: string) => {
    // For grocery mode, highlight POS button when on order pages
    if (businessType === 'grocery' && path.startsWith('/order')) {
      return 0; // POS is first item
    }
    const index = navItems.findIndex(item => item.path === path);
    return index >= 0 ? index : 0;
  };

  return (
    <Paper
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        borderTop: 2,
        borderColor: 'divider',
      }}
      elevation={3}
    >
      <BottomNavigation
        value={getValueFromPath(location.pathname)}
        onChange={(event, newValue) => {
          const selectedItem = navItems[newValue];
          if (selectedItem?.path) {
            navigate(selectedItem.path);
          } else {
            alert('Logout clicked');
          }
        }}
        showLabels
        sx={{
          height: 70,
          '& .MuiBottomNavigationAction-root': {
            minWidth: 80,
            fontSize: '0.875rem',
          },
        }}
      >
        {navItems.map((item, index) => (
          <BottomNavigationAction
            key={index}
            label={item.label}
            icon={item.icon}
          />
        ))}
      </BottomNavigation>
    </Paper>
  );
};

export default BottomNav;
