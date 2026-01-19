import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';

const LandscapeLayout = () => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: 'background.default',
        pb: '70px',
      }}
    >
      <Box
        component="main"
        sx={{
          p: 2,
          height: 'calc(100vh - 70px)',
          overflow: 'auto',
        }}
      >
        <Outlet />
      </Box>
      <BottomNav />
    </Box>
  );
};

export default LandscapeLayout;
