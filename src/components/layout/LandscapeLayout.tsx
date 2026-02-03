import { Box } from '@mui/material';
import { Outlet, useLocation } from 'react-router-dom';
import BottomNav from './BottomNav';

const LandscapeLayout = () => {
  const location = useLocation();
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
      {!hideBottomNav && <BottomNav />}
    </Box>
  );
};

export default LandscapeLayout;
