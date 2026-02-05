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
  Notifications,
  RocketLaunch,
} from '@mui/icons-material';
import { KitchenBarOrder, OrderStatus } from '../../data/kitchenBarData';

interface KitchenBarOrderCardProps {
  order: KitchenBarOrder;
  onStatusChange: (orderId: string, newStatus: OrderStatus) => void;
}

// Dubai Standard 5-State Machine for KOT/BOT
const statusConfig = {
  new: {
    label: 'New',
    color: 'error' as const,
    icon: <Notifications />,
    nextStatus: 'acknowledged' as OrderStatus,
    nextLabel: 'Acknowledge',
    borderColor: 'error.main',
    buttonColor: 'info.main',
  },
  acknowledged: {
    label: 'Acknowledged',
    color: 'info' as const,
    icon: <HourglassEmpty />,
    nextStatus: 'preparing' as OrderStatus,
    nextLabel: 'Start Preparing',
    borderColor: 'info.main',
    buttonColor: 'warning.main',
  },
  preparing: {
    label: 'Preparing',
    color: 'warning' as const,
    icon: <Restaurant />,
    nextStatus: 'bump' as OrderStatus,
    nextLabel: 'Ready to Bump',
    borderColor: 'warning.main',
    buttonColor: 'secondary.main',
  },
  bump: {
    label: 'Bump',
    color: 'secondary' as const,
    icon: <RocketLaunch />,
    nextStatus: 'served' as OrderStatus,
    nextLabel: 'Mark Served',
    borderColor: 'secondary.main',
    buttonColor: 'success.main',
  },
  served: {
    label: 'Served',
    color: 'success' as const,
    icon: <CheckCircle />,
    nextStatus: null,
    nextLabel: null,
    borderColor: 'success.main',
    buttonColor: null,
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
        borderColor: currentStatus.borderColor,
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
          {currentStatus.nextStatus && currentStatus.buttonColor && (
            <Button
              variant="contained"
              fullWidth
              size="large"
              onClick={handleStatusChange}
              sx={{
                backgroundColor: currentStatus.buttonColor,
                '&:hover': {
                  opacity: 0.9,
                },
              }}
            >
              {currentStatus.nextLabel}
            </Button>
          )}

          {order.status === 'served' && (
            <Typography
              variant="body2"
              align="center"
              color="success.main"
              fontWeight={700}
            >
              Order Served!
            </Typography>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default KitchenBarOrderCard;
