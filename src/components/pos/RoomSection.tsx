import { useState } from 'react';
import { Box, Typography, Paper, IconButton, Menu, MenuItem, Button } from '@mui/material';
import { MoreVert, Done, Close } from '@mui/icons-material';
import TableCard from './TableCard';
import { Table } from '../../data/posData';

interface RoomSectionProps {
  roomId: string;
  roomName: string;
  tables: Table[];
  onTableClick?: (tableId: string) => void;
  onMergeTables?: (roomId: string, tableIds: string[]) => void;
  onUnmerge?: (roomId: string, tableId: string) => void;
}

const RoomSection = ({ roomId, roomName, tables, onTableClick, onMergeTables, onUnmerge }: RoomSectionProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mergeMode, setMergeMode] = useState(false);
  const [selectedTables, setSelectedTables] = useState<string[]>([]);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleMergeTablesClick = () => {
    setMergeMode(true);
    setSelectedTables([]);
    handleMenuClose();
  };

  const handleCancelMerge = () => {
    setMergeMode(false);
    setSelectedTables([]);
  };

  const handleTableSelect = (tableId: string) => {
    if (!mergeMode) {
      onTableClick?.(tableId);
      return;
    }

    // In merge mode, toggle selection
    setSelectedTables((prev) =>
      prev.includes(tableId) ? prev.filter((id) => id !== tableId) : [...prev, tableId]
    );
  };

  const handleConfirmMerge = () => {
    if (selectedTables.length >= 2) {
      onMergeTables?.(roomId, selectedTables);
      setMergeMode(false);
      setSelectedTables([]);
    }
  };

  return (
    <Paper elevation={2} sx={{ p: 2, position: 'relative' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6" fontWeight={700}>
          {roomName}
        </Typography>

        {!mergeMode && (
          <IconButton onClick={handleMenuOpen} size="small">
            <MoreVert />
          </IconButton>
        )}

        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
          <MenuItem onClick={handleMergeTablesClick}>Merge Tables</MenuItem>
        </Menu>
      </Box>

      {mergeMode && (
        <Box
          sx={{
            mb: 2,
            p: 2,
            backgroundColor: '#F5F5F5',
            borderRadius: 1,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            border: '1px solid',
            borderColor: 'grey.300',
          }}
        >
          <Typography variant="body2" fontWeight={600}>
            Select tables to merge ({selectedTables.length} selected)
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              variant="outlined"
              size="small"
              startIcon={<Close />}
              onClick={handleCancelMerge}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              size="small"
              startIcon={<Done />}
              onClick={handleConfirmMerge}
              disabled={selectedTables.length < 2}
            >
              Confirm Merge
            </Button>
          </Box>
        </Box>
      )}

      <Box
        sx={{
          display: 'flex',
          gap: 2,
          flexWrap: 'wrap',
        }}
      >
        {tables.map((table) => (
          <TableCard
            key={table.id}
            {...table}
            onClick={() => handleTableSelect(table.id)}
            mergeMode={mergeMode}
            isSelected={selectedTables.includes(table.id)}
            isDisabled={mergeMode && table.status !== 'available'}
            onUnmerge={(tableId) => onUnmerge?.(roomId, tableId)}
          />
        ))}
      </Box>
    </Paper>
  );
};

export default RoomSection;
