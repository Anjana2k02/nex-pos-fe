import { useState } from 'react';
import { Box, Typography, Grid, Tabs, Tab, Chip } from '@mui/material';
import KitchenBarOrderCard from '../components/pos/KitchenBarOrderCard';
import { allOrders, getKitchenOrders, OrderStatus } from '../data/kitchenBarData';

const Kitchen = () => {
  const [orders, setOrders] = useState(allOrders);
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');

  const kitchenOrders = getKitchenOrders(orders);

  const filteredOrders =
    statusFilter === 'all'
      ? kitchenOrders
      : kitchenOrders.filter((order) => order.status === statusFilter);

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const getStatusCount = (status: OrderStatus) => {
    return kitchenOrders.filter((order) => order.status === status).length;
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          Kitchen Display
        </Typography>
        <Chip
          label={`${kitchenOrders.length} Active Orders`}
          color="primary"
          sx={{ fontWeight: 600, fontSize: '1rem', px: 2, py: 1 }}
        />
      </Box>

      <Tabs
        value={statusFilter}
        onChange={(e, value) => setStatusFilter(value)}
        sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}
      >
        <Tab
          label={`All (${kitchenOrders.length})`}
          value="all"
          sx={{ fontWeight: 600 }}
        />
        <Tab
          label={`New (${getStatusCount('new')})`}
          value="new"
          sx={{ fontWeight: 600 }}
        />
        <Tab
          label={`Acknowledged (${getStatusCount('acknowledged')})`}
          value="acknowledged"
          sx={{ fontWeight: 600 }}
        />
        <Tab
          label={`Preparing (${getStatusCount('preparing')})`}
          value="preparing"
          sx={{ fontWeight: 600 }}
        />
        <Tab
          label={`Bump (${getStatusCount('bump')})`}
          value="bump"
          sx={{ fontWeight: 600 }}
        />
        <Tab
          label={`Served (${getStatusCount('served')})`}
          value="served"
          sx={{ fontWeight: 600 }}
        />
      </Tabs>

      {filteredOrders.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="text.secondary">
            No orders in this category
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={2}>
          {filteredOrders.map((order) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={order.id}>
              <KitchenBarOrderCard
                order={order}
                onStatusChange={handleStatusChange}
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default Kitchen;
