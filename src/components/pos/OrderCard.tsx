import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import { AccessTime } from '@mui/icons-material';

interface OrderCardProps {
  orderNumber: string;
  items: number;
  total: number;
  time: string;
  status: 'pending' | 'preparing' | 'ready';
  onClick?: () => void;
}

const statusColors = {
  pending: 'warning',
  preparing: 'info',
  ready: 'success',
} as const;

const OrderCard = ({ orderNumber, items, total, time, status, onClick }: OrderCardProps) => {
  return (
    <Card
      onClick={onClick}
      sx={{
        minWidth: 200,
        cursor: 'pointer',
        transition: 'all 0.3s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4,
        },
      }}
    >
      <CardContent sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="h6" fontWeight={700}>
            {orderNumber}
          </Typography>
          <Chip label={status} color={statusColors[status]} size="small" />
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {items} items
        </Typography>
        <Typography variant="h6" color="primary" fontWeight={700} sx={{ mb: 1 }}>
          ${total.toFixed(2)}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <AccessTime sx={{ fontSize: 16, color: 'text.secondary' }} />
          <Typography variant="caption" color="text.secondary">
            {time}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default OrderCard;
