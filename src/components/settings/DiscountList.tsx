import { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Button,
  Chip,
  Switch,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  ArrowBack as ArrowBackIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import {
  Discount,
  discountTypeLabels,
  mockDiscounts,
} from '../../data/discountData';
import { categories, menuItems } from '../../data/posData';

const getDiscountValueDisplay = (discount: Discount): string => {
  switch (discount.type) {
    case 'percentage':
      return discount.percentageConfig
        ? `${discount.percentageConfig.percentageValue}% off`
        : '';
    case 'fixed_amount':
      return discount.fixedAmountConfig
        ? `$${discount.fixedAmountConfig.fixedAmount.toFixed(2)} off`
        : '';
    case 'item_level':
      if (discount.itemLevelConfig) {
        const itemCount = discount.itemLevelConfig.selectedItemIds.length;
        const valueDisplay =
          discount.itemLevelConfig.valueType === 'percentage'
            ? `${discount.itemLevelConfig.value}%`
            : `$${discount.itemLevelConfig.value.toFixed(2)}`;
        return `${valueDisplay} off on ${itemCount} item${itemCount !== 1 ? 's' : ''}`;
      }
      return '';
    case 'category':
      if (discount.categoryConfig) {
        const category = categories.find((c) => c.id === discount.categoryConfig?.categoryId);
        const valueDisplay =
          discount.categoryConfig.valueType === 'percentage'
            ? `${discount.categoryConfig.value}%`
            : `$${discount.categoryConfig.value.toFixed(2)}`;
        return `${valueDisplay} off on ${category?.name || 'category'}`;
      }
      return '';
    case 'bogo':
      if (discount.bogoConfig) {
        const { buyQuantity, getQuantity, applyTo, selectedItemId, categoryId, discountPercentage } = discount.bogoConfig;
        let targetName = '';
        if (applyTo === 'item' && selectedItemId) {
          const item = menuItems.find((m) => m.id === selectedItemId);
          targetName = item?.name || 'item';
        } else if (applyTo === 'category' && categoryId) {
          const category = categories.find((c) => c.id === categoryId);
          targetName = category?.name || 'category';
        }
        const discountText = discountPercentage === 100 ? 'FREE' : `${discountPercentage}% off`;
        return `Buy ${buyQuantity}, get ${getQuantity} ${discountText} (${targetName})`;
      }
      return '';
    case 'happy_hour':
      if (discount.happyHourConfig) {
        const { startTime, endTime, valueType, value } = discount.happyHourConfig;
        const valueDisplay = valueType === 'percentage'
          ? `${value}% off`
          : `$${value.toFixed(2)} off`;
        return `${valueDisplay} (${startTime} - ${endTime})`;
      }
      return '';
    case 'promo_code':
      if (discount.promoCodeConfig) {
        const { promoCode, valueType, value } = discount.promoCodeConfig;
        const valueDisplay = valueType === 'percentage'
          ? `${value}% off`
          : `$${value.toFixed(2)} off`;
        return `Code: ${promoCode} - ${valueDisplay}`;
      }
      return '';
    case 'staff_loyalty':
      if (discount.staffLoyaltyConfig) {
        const { customerType, valueType, value } = discount.staffLoyaltyConfig;
        const valueDisplay = valueType === 'percentage'
          ? `${value}% off`
          : `$${value.toFixed(2)} off`;
        const typeLabel = customerType === 'staff' ? 'Staff' : 'Loyalty';
        return `${typeLabel} - ${valueDisplay}`;
      }
      return '';
    default:
      return '';
  }
};

const DiscountList = () => {
  const navigate = useNavigate();
  const [discounts, setDiscounts] = useState<Discount[]>(mockDiscounts);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedDiscount, setSelectedDiscount] = useState<Discount | null>(null);

  const handleToggleActive = (id: string) => {
    setDiscounts((prev) =>
      prev.map((discount) =>
        discount.id === id
          ? { ...discount, isActive: !discount.isActive }
          : discount
      )
    );
  };

  const handleDeleteClick = (discount: Discount) => {
    setSelectedDiscount(discount);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (selectedDiscount) {
      setDiscounts((prev) =>
        prev.filter((discount) => discount.id !== selectedDiscount.id)
      );
    }
    setDeleteDialogOpen(false);
    setSelectedDiscount(null);
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setSelectedDiscount(null);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton onClick={() => navigate('/settings')} sx={{ mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4" fontWeight={700} sx={{ flexGrow: 1 }}>
          Discounts
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate('/settings/discounts/new')}
        >
          Add Discount
        </Button>
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: 'grey.50' }}>
              <TableCell sx={{ fontWeight: 600 }}>Discount Name</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Type</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }} align="right">
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {discounts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                  <Typography color="text.secondary">
                    No discounts found. Click "Add Discount" to create one.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              discounts.map((discount) => (
                <TableRow
                  key={discount.id}
                  sx={{ '&:hover': { backgroundColor: 'grey.50' } }}
                >
                  <TableCell>
                    <Typography fontWeight={500}>{discount.name}</Typography>
                    {discount.description && (
                      <Typography variant="body2" color="text.secondary">
                        {discount.description}
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    <Box>
                      <Chip
                        label={discountTypeLabels[discount.type]}
                        size="small"
                        variant="outlined"
                      />
                      {getDiscountValueDisplay(discount) && (
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                          {getDiscountValueDisplay(discount)}
                        </Typography>
                      )}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Switch
                        checked={discount.isActive}
                        onChange={() => handleToggleActive(discount.id)}
                        color="success"
                        size="small"
                      />
                      <Chip
                        label={discount.isActive ? 'Active' : 'Inactive'}
                        size="small"
                        color={discount.isActive ? 'success' : 'default'}
                        sx={{ minWidth: 70 }}
                      />
                    </Box>
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      onClick={() =>
                        navigate(`/settings/discounts/edit/${discount.id}`)
                      }
                      sx={{ mr: 1 }}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleDeleteClick(discount)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={deleteDialogOpen} onClose={handleDeleteCancel}>
        <DialogTitle>Delete Discount</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete "{selectedDiscount?.name}"? This
            action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DiscountList;
