import { Grid, Card, CardContent, Typography, Box, Chip } from '@mui/material';
import { TableBar as TableIcon } from '@mui/icons-material';

interface Table {
  id: string;
  number: number;
  status: 'available' | 'occupied' | 'reserved';
  guests?: number;
  orderTotal?: number;
}

interface TableGridProps {
  tables: Table[];
  onTableClick?: (tableId: string) => void;
}

const statusColors = {
  available: 'success',
  occupied: 'error',
  reserved: 'warning',
} as const;

const statusLabels = {
  available: 'Available',
  occupied: 'Occupied',
  reserved: 'Reserved',
};

const TableGrid = ({ tables, onTableClick }: TableGridProps) => {
  return (
    <Grid container spacing={2}>
      {tables.map((table) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={table.id}>
          <Card
            onClick={() => onTableClick?.(table.id)}
            sx={{
              cursor: 'pointer',
              transition: 'all 0.3s',
              border: 2,
              borderColor:
                table.status === 'available'
                  ? 'success.main'
                  : table.status === 'occupied'
                  ? 'error.main'
                  : 'warning.main',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: 4,
              },
            }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <TableIcon sx={{ fontSize: 32, color: 'primary.main' }} />
                  <Typography variant="h5" fontWeight={700}>
                    #{table.number}
                  </Typography>
                </Box>
                <Chip
                  label={statusLabels[table.status]}
                  color={statusColors[table.status]}
                  size="small"
                />
              </Box>

              {table.status !== 'available' && (
                <Box>
                  {table.guests && (
                    <Typography variant="body2" color="text.secondary">
                      Guests: {table.guests}
                    </Typography>
                  )}
                  {table.orderTotal !== undefined && (
                    <Typography variant="h6" color="primary" fontWeight={600} sx={{ mt: 1 }}>
                      ${table.orderTotal.toFixed(2)}
                    </Typography>
                  )}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default TableGrid;
