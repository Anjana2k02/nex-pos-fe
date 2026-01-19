import { useState } from 'react';
import { Box, Grid, Typography, Snackbar, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import OrderSection from '../components/pos/OrderSection';
import RoomSection from '../components/pos/RoomSection';
import UnmergeConfirmDialog from '../components/pos/UnmergeConfirmDialog';
import { walkingOrders, deliveryOrders, rooms as initialRooms, Room, Table } from '../data/posData';

const POSMain = () => {
  const navigate = useNavigate();
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [unmergeDialogOpen, setUnmergeDialogOpen] = useState(false);
  const [tableToUnmerge, setTableToUnmerge] = useState<{ roomId: string; tableId: string; tableNames: string[] } | null>(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleAddWalkingOrder = () => {
    navigate('/order/new/walking');
  };

  const handleAddDeliveryOrder = () => {
    navigate('/order/new/delivery');
  };

  const handleOrderClick = (orderId: string) => {
    navigate(`/order/${orderId}`);
  };

  const handleTableClick = (tableId: string) => {
    navigate(`/table/${tableId}`);
  };

  const handleMergeTables = (roomId: string, tableIds: string[]) => {
    setRooms((prevRooms) =>
      prevRooms.map((room) => {
        if (room.id !== roomId) return room;

        // Get the tables to merge
        const tablesToMerge = room.tables.filter((table) => tableIds.includes(table.id));

        // Calculate combined seats
        const totalSeats = tablesToMerge.reduce((sum, table) => sum + table.seats, 0);

        // Create merged table
        const mergedTable: Table = {
          id: tableIds.join('-'),
          tableName: tablesToMerge.map((t) => t.tableName).join(' + '),
          seats: totalSeats,
          status: 'available',
          isMerged: true,
          mergedTableIds: tableIds,
          mergedTableNames: tablesToMerge.map((t) => t.tableName),
        };

        // Remove merged tables and add new merged table
        const remainingTables = room.tables.filter((table) => !tableIds.includes(table.id));

        return {
          ...room,
          tables: [...remainingTables, mergedTable],
        };
      })
    );
  };

  const handleUnmergeRequest = (roomId: string, tableId: string) => {
    // Find the merged table
    const room = rooms.find((r) => r.id === roomId);
    const mergedTable = room?.tables.find((t) => t.id === tableId);

    if (mergedTable?.isMerged && mergedTable.mergedTableNames) {
      setTableToUnmerge({
        roomId,
        tableId,
        tableNames: mergedTable.mergedTableNames,
      });
      setUnmergeDialogOpen(true);
    }
  };

  const handleConfirmUnmerge = () => {
    if (!tableToUnmerge) return;

    setRooms((prevRooms) =>
      prevRooms.map((room) => {
        if (room.id !== tableToUnmerge.roomId) return room;

        // Find the merged table
        const mergedTable = room.tables.find((t) => t.id === tableToUnmerge.tableId);

        if (!mergedTable?.isMerged || !mergedTable.mergedTableIds) return room;

        // Get original table data from initialRooms
        const originalRoom = initialRooms.find((r) => r.id === room.id);
        const originalTables = originalRoom?.tables.filter((t) =>
          mergedTable.mergedTableIds?.includes(t.id)
        ) || [];

        // Restore original tables with Available status
        const restoredTables = originalTables.map((t) => ({
          ...t,
          status: 'available' as const,
        }));

        // Remove merged table and add restored tables
        const remainingTables = room.tables.filter((t) => t.id !== tableToUnmerge.tableId);

        return {
          ...room,
          tables: [...remainingTables, ...restoredTables],
        };
      })
    );

    setUnmergeDialogOpen(false);
    setTableToUnmerge(null);
    setSnackbarOpen(true);
  };

  const handleCloseDialog = () => {
    setUnmergeDialogOpen(false);
    setTableToUnmerge(null);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 3 }}>
        Point of Sale
      </Typography>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <OrderSection
            title="Walking Orders"
            orders={walkingOrders}
            onAddOrder={handleAddWalkingOrder}
            onOrderClick={handleOrderClick}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <OrderSection
            title="Delivery Orders"
            orders={deliveryOrders}
            onAddOrder={handleAddDeliveryOrder}
            onOrderClick={handleOrderClick}
          />
        </Grid>
      </Grid>

      <Typography variant="h5" fontWeight={700} sx={{ mb: 2 }}>
        Rooms
      </Typography>

      <Grid container spacing={2}>
        {rooms.map((room) => (
          <Grid item xs={12} md={6} key={room.id}>
            <RoomSection
              roomId={room.id}
              roomName={room.name}
              tables={room.tables}
              onTableClick={handleTableClick}
              onMergeTables={handleMergeTables}
              onUnmerge={handleUnmergeRequest}
            />
          </Grid>
        ))}
      </Grid>

      <UnmergeConfirmDialog
        open={unmergeDialogOpen}
        tableNames={tableToUnmerge?.tableNames || []}
        onClose={handleCloseDialog}
        onConfirm={handleConfirmUnmerge}
      />

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity="success"
          sx={{
            width: '100%',
            backgroundColor: '#2E7D32',
            color: 'white',
            fontWeight: 700,
            '& .MuiAlert-icon': {
              color: 'white',
            },
            '& .MuiAlert-action': {
              color: 'white',
            },
          }}
        >
          Tables unmerged successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default POSMain;
