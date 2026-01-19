import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  List,
  ListItem,
  Button,
  Stack,
} from '@mui/material';
import {
  AccessTime,
  CheckCircle,
  HourglassEmpty,
  Restaurant,
} from '@mui/icons-material';
import { KitchenBarOrder, OrderStatus } from '../../data/kitchenBarData';

interface KitchenBarOrderCardProps {
  order: KitchenBarOrder;
  onStatusChange: (orderId: string, newStatus: OrderStatus) => void;
}

const statusConfig = {
  not_started: {
    label: 'Not Started',
    color: 'error' as const,
    icon: <HourglassEmpty />,
    nextStatus: 'preparing' as OrderStatus,
    nextLabel: 'Start Preparing',
  },
  preparing: {
    label: 'Preparing',
    color: 'warning' as const,
    icon: <Restaurant />,
    nextStatus: 'ready' as OrderStatus,
    nextLabel: 'Mark Ready',
  },
  ready: {
    label: 'Ready to Serve',
    color: 'success' as const,
    icon: <CheckCircle />,
    nextStatus: null,
    nextLabel: null,
  },
};

const orderTypeColors = {
  'dine-in': 'primary' as const,
  'walking': 'secondary' as const,
  'delivery': 'info' as const,
};

const KitchenBarOrderCard = ({ order, onStatusChange }: KitchenBarOrderCardProps) => {
  const currentStatus = statusConfig[order.status];

  const handleStatusChange = () => {
    if (currentStatus.nextStatus) {
      onStatusChange(order.id, currentStatus.nextStatus);
    }
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        border: 2,
        borderColor:
          order.status === 'not_started'
            ? 'error.main'
            : order.status === 'preparing'
            ? 'warning.main'
            : 'success.main',
      }}
    >
      <CardContent sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box>
            <Typography variant="h5" fontWeight={700}>
              {order.orderNumber}
            </Typography>
            {order.tableNumber && (
              <Typography variant="body2" color="text.secondary">
                {order.tableNumber}
              </Typography>
            )}
          </Box>
          <Stack direction="row" spacing={1}>
            <Chip
              label={order.orderType}
              color={orderTypeColors[order.orderType]}
              size="small"
              sx={{ textTransform: 'capitalize' }}
            />
            <Chip
              icon={currentStatus.icon}
              label={currentStatus.label}
              color={currentStatus.color}
              size="small"
              sx={{ fontWeight: 600 }}
            />
          </Stack>
        </Box>

        {/* Time */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 2 }}>
          <AccessTime sx={{ fontSize: 16, color: 'text.secondary' }} />
          <Typography variant="body2" color="text.secondary">
            {order.time}
          </Typography>
        </Box>

        {/* Items List */}
        <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1 }}>
          Items:
        </Typography>
        <List dense sx={{ mb: 2 }}>
          {order.items.map((item) => (
            <ListItem
              key={item.id}
              sx={{
                px: 0,
                py: 0.5,
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <Box>
                <Typography variant="body2" fontWeight={600}>
                  {item.quantity}x {item.name}
                </Typography>
                {item.customization && (
                  <Typography variant="caption" color="text.secondary">
                    {item.customization}
                  </Typography>
                )}
              </Box>
            </ListItem>
          ))}
        </List>

        {/* Action Button - Pushed to bottom */}
        <Box sx={{ mt: 'auto' }}>
          {currentStatus.nextStatus && (
            <Button
              variant="contained"
              fullWidth
              size="large"
              onClick={handleStatusChange}
              sx={{
                backgroundColor:
                  order.status === 'not_started' ? 'warning.main' : 'success.main',
                '&:hover': {
                  backgroundColor:
                    order.status === 'not_started' ? 'warning.dark' : 'success.dark',
                },
              }}
            >
              {currentStatus.nextLabel}
            </Button>
          )}

          {order.status === 'ready' && (
            <Typography
              variant="body2"
              align="center"
              color="success.main"
              fontWeight={700}
            >
              Ready for Service!
            </Typography>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default KitchenBarOrderCard;
