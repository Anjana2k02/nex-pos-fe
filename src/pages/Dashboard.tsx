import { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  Stack,
  TableSortLabel,
  alpha,
} from '@mui/material';
import {
  AttachMoney,
  ShoppingCart,
  CheckCircle,
  HourglassEmpty,
} from '@mui/icons-material';
import StatsCard from '../components/dashboard/StatsCard';
import {
  dashboardOrders,
  getDashboardStats,
  OrderStatus,
  OrderType,
  DashboardOrder,
} from '../data/dashboardData';

type SortField = 'orderNumber' | 'createdAt' | 'total' | 'status';
type SortDirection = 'asc' | 'desc';

const Dashboard = () => {
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | OrderType>('all');
  const [sortField, setSortField] = useState<SortField>('createdAt');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const stats = getDashboardStats(dashboardOrders);

  // Filter orders
  let filteredOrders = dashboardOrders;
  if (statusFilter !== 'all') {
    filteredOrders = filteredOrders.filter((order) => order.status === statusFilter);
  }
  if (typeFilter !== 'all') {
    filteredOrders = filteredOrders.filter((order) => order.orderType === typeFilter);
  }

  // Sort orders
  const sortedOrders = [...filteredOrders].sort((a, b) => {
    let comparison = 0;

    switch (sortField) {
      case 'orderNumber':
        comparison = a.orderNumber.localeCompare(b.orderNumber);
        break;
      case 'createdAt':
        comparison = a.createdAt.getTime() - b.createdAt.getTime();
        break;
      case 'total':
        comparison = a.total - b.total;
        break;
      case 'status':
        comparison = a.status.localeCompare(b.status);
        break;
    }

    return sortDirection === 'asc' ? comparison : -comparison;
  });

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const getOrderTypeColor = (type: OrderType) => {
    switch (type) {
      case 'dine-in':
        return 'primary';
      case 'walking':
        return 'secondary';
      case 'delivery':
        return 'info';
      default:
        return 'default';
    }
  };

  const getStatusColor = (status: OrderStatus) => {
    return status === 'completed' ? 'success' : 'warning';
  };

  return (
    <Box sx={{ px: { xs: 1, sm: 2 } }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Overview of your restaurant's performance
      </Typography>

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Today's Revenue"
            value={`$${stats.todayRevenue.toFixed(2)}`}
            icon={<AttachMoney sx={{ fontSize: 32 }} />}
            color="success.main"
            subtitle={`${stats.todayOrders} orders today`}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Total Orders"
            value={stats.totalOrders}
            icon={<ShoppingCart sx={{ fontSize: 32 }} />}
            color="primary.main"
            subtitle="All time"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Completed Orders"
            value={stats.completedOrders}
            icon={<CheckCircle sx={{ fontSize: 32 }} />}
            color="success.main"
            subtitle={`${((stats.completedOrders / stats.totalOrders) * 100).toFixed(1)}% completion rate`}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Pending Orders"
            value={stats.pendingOrders}
            icon={<HourglassEmpty sx={{ fontSize: 32 }} />}
            color="warning.main"
            subtitle="In progress"
          />
        </Grid>
      </Grid>

      {/* Filters */}
      <Paper elevation={2} sx={{ p: 2, mb: 3 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Typography variant="h6" fontWeight={600} sx={{ flexGrow: 1 }}>
            All Orders
          </Typography>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Status</InputLabel>
            <Select
              value={statusFilter}
              label="Status"
              onChange={(e) => setStatusFilter(e.target.value as 'all' | OrderStatus)}
            >
              <MenuItem value="all">All Status</MenuItem>
              <MenuItem value="completed">Completed</MenuItem>
              <MenuItem value="pending">Pending</MenuItem>
            </Select>
          </FormControl>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Order Type</InputLabel>
            <Select
              value={typeFilter}
              label="Order Type"
              onChange={(e) => setTypeFilter(e.target.value as 'all' | OrderType)}
            >
              <MenuItem value="all">All Types</MenuItem>
              <MenuItem value="dine-in">Dine-in</MenuItem>
              <MenuItem value="walking">Walking</MenuItem>
              <MenuItem value="delivery">Delivery</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </Paper>

      {/* Orders Table */}
      <TableContainer component={Paper} elevation={2}>
        <Table>
          <TableHead>
            <TableRow
              sx={(theme) => ({
                backgroundColor:
                  theme.palette.mode === 'dark'
                    ? alpha(theme.palette.common.white, 0.06)
                    : theme.palette.grey[100],
              })}
            >
              <TableCell>
                <TableSortLabel
                  active={sortField === 'orderNumber'}
                  direction={sortField === 'orderNumber' ? sortDirection : 'asc'}
                  onClick={() => handleSort('orderNumber')}
                >
                  <Typography fontWeight={700}>Order #</Typography>
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <Typography fontWeight={700}>Table/Type</Typography>
              </TableCell>
              <TableCell>
                <Typography fontWeight={700}>Order Type</Typography>
              </TableCell>
              <TableCell align="center">
                <Typography fontWeight={700}>Items</Typography>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'total'}
                  direction={sortField === 'total' ? sortDirection : 'asc'}
                  onClick={() => handleSort('total')}
                >
                  <Typography fontWeight={700}>Total</Typography>
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'status'}
                  direction={sortField === 'status' ? sortDirection : 'asc'}
                  onClick={() => handleSort('status')}
                >
                  <Typography fontWeight={700}>Status</Typography>
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <Typography fontWeight={700}>Payment</Typography>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'createdAt'}
                  direction={sortField === 'createdAt' ? sortDirection : 'asc'}
                  onClick={() => handleSort('createdAt')}
                >
                  <Typography fontWeight={700}>Date & Time</Typography>
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <Typography fontWeight={700}>Waiter</Typography>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sortedOrders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} align="center" sx={{ py: 4 }}>
                  <Typography variant="body1" color="text.secondary">
                    No orders found
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              sortedOrders.map((order) => (
                <TableRow key={order.id} hover>
                  <TableCell>
                    <Typography fontWeight={600}>{order.orderNumber}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {order.tableNumber || '-'}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={order.orderType}
                      color={getOrderTypeColor(order.orderType)}
                      size="small"
                      sx={{ textTransform: 'capitalize', fontWeight: 600 }}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Typography>{order.items}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography fontWeight={700} color="primary">
                      ${order.total.toFixed(2)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={order.status}
                      color={getStatusColor(order.status)}
                      size="small"
                      sx={{ textTransform: 'capitalize', fontWeight: 600 }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{order.paymentMethod}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {formatDate(order.createdAt)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{order.waiterName}</Typography>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Summary */}
      <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
        <Typography variant="body2" color="text.secondary">
          Showing {sortedOrders.length} of {dashboardOrders.length} orders
        </Typography>
        <Typography variant="body2" fontWeight={700}>
          Total Revenue: $
          {sortedOrders
            .filter((o) => o.status === 'completed')
            .reduce((sum, o) => sum + o.total, 0)
            .toFixed(2)}
        </Typography>
      </Box>
    </Box>
  );
};

export default Dashboard;
