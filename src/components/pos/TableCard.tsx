import { useState } from 'react';
import { Card, CardContent, Typography, Box, Chip, IconButton, Menu, MenuItem, Tooltip } from '@mui/material';
import { EventSeat, MergeType, MoreVert } from '@mui/icons-material';

interface TableCardProps {
  id?: string;
  tableName: string;
  seats: number;
  status: 'available' | 'occupied' | 'reserved';
  onClick?: () => void;
  mergeMode?: boolean;
  isSelected?: boolean;
  isDisabled?: boolean;
  isMerged?: boolean;
  mergedTableNames?: string[];
  onUnmerge?: (tableId: string) => void;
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

const TableCard = ({
  id,
  tableName,
  seats,
  status,
  onClick,
  mergeMode = false,
  isSelected = false,
  isDisabled = false,
  isMerged = false,
  mergedTableNames = [],
  onUnmerge,
}: TableCardProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const displayName = isMerged && mergedTableNames.length > 0
    ? mergedTableNames.join(' + ')
    : tableName;

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = (event?: React.MouseEvent) => {
    event?.stopPropagation();
    setAnchorEl(null);
  };

  const handleUnmergeClick = (event: React.MouseEvent) => {
    event.stopPropagation();
    handleMenuClose();
    if (id) {
      onUnmerge?.(id);
    }
  };

  const canUnmerge = status === 'available';

  return (
    <Card
      onClick={isDisabled ? undefined : onClick}
      sx={{
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        transition: 'all 0.3s',
        border: 2,
        borderColor: isSelected
          ? 'primary.main'
          : status === 'available'
          ? 'success.main'
          : status === 'occupied'
          ? 'error.main'
          : 'warning.main',
        minWidth: 140,
        opacity: isDisabled ? 0.5 : 1,
        backgroundColor: isSelected ? 'primary.dark' : isMerged ? 'secondary.light' : 'background.paper',
        position: 'relative',
        '&:hover': isDisabled
          ? {}
          : {
              transform: 'translateY(-4px)',
              boxShadow: 4,
            },
      }}
    >
      {isMerged && (
        <IconButton
          onClick={handleMenuOpen}
          size="small"
          sx={{
            position: 'absolute',
            top: 4,
            right: 4,
            zIndex: 1,
          }}
        >
          <MoreVert sx={{ fontSize: 18 }} />
        </IconButton>
      )}

      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
        {canUnmerge ? (
          <MenuItem onClick={handleUnmergeClick}>Unmerge Tables</MenuItem>
        ) : (
          <Tooltip title="Table must be available to unmerge" placement="left">
            <MenuItem disabled>
              Unmerge Tables
              <Typography variant="caption" sx={{ ml: 1, color: 'text.secondary' }}>
                (Only when Available)
              </Typography>
            </MenuItem>
          </Tooltip>
        )}
      </Menu>

      <CardContent sx={{ p: 2, textAlign: 'center' }}>
        {isMerged && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
            <Chip
              icon={<MergeType sx={{ fontSize: 14 }} />}
              label="Merged"
              size="small"
              color="secondary"
              sx={{ fontWeight: 600, fontSize: '0.65rem' }}
            />
          </Box>
        )}
        <Typography
          variant="h6"
          fontWeight={700}
          sx={{
            mb: 1,
            color: isSelected ? 'white' : 'text.primary',
            fontSize: isMerged ? '0.85rem' : '1rem',
          }}
        >
          {displayName}
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 0.5, mb: 1 }}>
          <EventSeat
            sx={{
              fontSize: 18,
              color: isSelected ? 'white' : 'text.secondary',
            }}
          />
          <Typography
            variant="body2"
            sx={{
              color: isSelected ? 'white' : 'text.secondary',
            }}
          >
            {seats} seats
          </Typography>
        </Box>
        <Chip
          label={statusLabels[status]}
          color={statusColors[status]}
          size="small"
          sx={{ fontWeight: 600 }}
        />
      </CardContent>
    </Card>
  );
};

export default TableCard;
