import { Box, IconButton, Tooltip } from '@mui/material';
import { Outlet, useLocation } from 'react-router-dom';
import BottomNav from './BottomNav';
import { DarkModeOutlined, LightModeOutlined } from '@mui/icons-material';
import { useThemeMode } from '../../context/ThemeModeContext';

const LandscapeLayout = () => {
  const location = useLocation();
  const { mode, toggleMode } = useThemeMode();
  const hideBottomNav = location.pathname === '/pos-checkout' || location.pathname === '/receipt';

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: 'background.default',
        pb: hideBottomNav ? 0 : '70px',
      }}
    >
      <Box
        component="main"
        sx={{
          p: 2,
          height: hideBottomNav ? '100vh' : 'calc(100vh - 70px)',
          overflow: 'auto',
        }}
      >
        <Outlet />
      </Box>
      <Tooltip title={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
        <IconButton
          onClick={toggleMode}
          sx={{
            position: 'fixed',
            top: 12,
            right: 16,
            zIndex: 1100,
            bgcolor: 'background.paper',
            border: '1px solid',
            borderColor: 'divider',
            boxShadow: 1,
            '&:hover': { bgcolor: 'background.paper' },
          }}
        >
          {mode === 'dark' ? <LightModeOutlined /> : <DarkModeOutlined />}
        </IconButton>
      </Tooltip>
      {!hideBottomNav && <BottomNav />}
    </Box>
  );
};

export default LandscapeLayout;
