import { Box, Typography, Paper, Button } from '@mui/material';
import { Add } from '@mui/icons-material';
import OrderCard from './OrderCard';

interface Order {
  id: string;
  orderNumber: string;
  items: number;
  total: number;
  time: string;
  status: 'pending' | 'preparing' | 'ready';
}

interface OrderSectionProps {
  title: string;
  orders: Order[];
  onAddOrder?: () => void;
  onOrderClick?: (orderId: string) => void;
}

const OrderSection = ({ title, orders, onAddOrder, onOrderClick }: OrderSectionProps) => {
  return (
    <Paper
      elevation={2}
      sx={{
        p: 2,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6" fontWeight={700}>
          {title}
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          size="small"
          onClick={onAddOrder}
        >
          New Order
        </Button>
      </Box>
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          overflowX: 'auto',
          pb: 1,
          '&::-webkit-scrollbar': {
            height: 8,
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: 'rgba(0,0,0,0.2)',
            borderRadius: 4,
          },
        }}
      >
        {orders.map((order) => (
          <OrderCard
            key={order.id}
            {...order}
            onClick={() => onOrderClick?.(order.id)}
          />
        ))}
      </Box>
    </Paper>
  );
};

export default OrderSection;
