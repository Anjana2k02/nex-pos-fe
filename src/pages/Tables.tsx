import { useState } from 'react';
import { Box, Typography } from '@mui/material';
import TableGrid from '../components/pos/TableGrid';

const Tables = () => {
  const [tables] = useState([
    { id: '1', number: 1, status: 'available' as const },
    { id: '2', number: 2, status: 'occupied' as const, guests: 4, orderTotal: 78.50 },
    { id: '3', number: 3, status: 'available' as const },
    { id: '4', number: 4, status: 'reserved' as const, guests: 2 },
    { id: '5', number: 5, status: 'occupied' as const, guests: 6, orderTotal: 125.30 },
    { id: '6', number: 6, status: 'available' as const },
    { id: '7', number: 7, status: 'occupied' as const, guests: 3, orderTotal: 45.75 },
    { id: '8', number: 8, status: 'available' as const },
    { id: '9', number: 9, status: 'reserved' as const, guests: 4 },
    { id: '10', number: 10, status: 'available' as const },
    { id: '11', number: 11, status: 'occupied' as const, guests: 2, orderTotal: 32.50 },
    { id: '12', number: 12, status: 'available' as const },
  ]);

  const handleTableClick = (tableId: string) => {
    console.log('Table clicked:', tableId);
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Tables
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Manage table reservations and status
      </Typography>

      <TableGrid tables={tables} onTableClick={handleTableClick} />
    </Box>
  );
};

export default Tables;
