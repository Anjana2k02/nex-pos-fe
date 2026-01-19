import { Box, Typography } from '@mui/material';
import RecentOrders from '../components/pos/RecentOrders';

const Orders = () => {
  const orders = [
    {
      id: '1',
      orderNumber: '#12345',
      customer: 'John Doe',
      items: 3,
      total: 45.99,
      status: 'preparing' as const,
      time: '10 mins ago',
    },
    {
      id: '2',
      orderNumber: '#12344',
      customer: 'Jane Smith',
      items: 2,
      total: 28.50,
      status: 'ready' as const,
      time: '15 mins ago',
    },
    {
      id: '3',
      orderNumber: '#12343',
      customer: 'Bob Johnson',
      items: 5,
      total: 67.25,
      status: 'completed' as const,
      time: '25 mins ago',
    },
    {
      id: '4',
      orderNumber: '#12342',
      customer: 'Alice Brown',
      items: 1,
      total: 15.75,
      status: 'pending' as const,
      time: '30 mins ago',
    },
    {
      id: '5',
      orderNumber: '#12341',
      customer: 'Charlie Wilson',
      items: 4,
      total: 52.30,
      status: 'preparing' as const,
      time: '35 mins ago',
    },
    {
      id: '6',
      orderNumber: '#12340',
      customer: 'Diana Martinez',
      items: 2,
      total: 31.50,
      status: 'ready' as const,
      time: '40 mins ago',
    },
    {
      id: '7',
      orderNumber: '#12339',
      customer: 'Edward Davis',
      items: 3,
      total: 42.75,
      status: 'completed' as const,
      time: '45 mins ago',
    },
    {
      id: '8',
      orderNumber: '#12338',
      customer: 'Fiona Garcia',
      items: 6,
      total: 78.90,
      status: 'completed' as const,
      time: '50 mins ago',
    },
  ];

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Orders
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Manage and track all orders
      </Typography>

      <RecentOrders orders={orders} />
    </Box>
  );
};

export default Orders;
