import { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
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
  Percent as PercentIcon,
  AttachMoney as AttachMoneyIcon,
  Inventory as InventoryIcon,
  Category as CategoryIcon,
  CardGiftcard as CardGiftcardIcon,
  ShoppingCart as ShoppingCartIcon,
  Inventory2 as Inventory2Icon,
  AccessTime as AccessTimeIcon,
  ConfirmationNumber as ConfirmationNumberIcon,
  Badge as BadgeIcon,
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Discount,
  DiscountType,
  discountTypeLabels,
  mockDiscounts,
} from '../../data/discountData';
import { categories, menuItems } from '../../data/posData';

// --- Type metadata ---
const typeMetadata: Record<
  DiscountType,
  { icon: React.ReactNode; color: string; bg: string; description: string }
> = {
  percentage: {
    icon: <PercentIcon />,
    color: '#4CAF50',
    bg: 'rgba(76,175,80,0.10)',
    description: 'Percentage-based discount on the entire order',
  },
  fixed_amount: {
    icon: <AttachMoneyIcon />,
    color: '#2196F3',
    bg: 'rgba(33,150,243,0.10)',
    description: 'Fixed dollar amount off the order',
  },
  item_level: {
    icon: <InventoryIcon />,
    color: '#FF9800',
    bg: 'rgba(255,152,0,0.10)',
    description: 'Discount on specific selected items',
  },
  category: {
    icon: <CategoryIcon />,
    color: '#9C27B0',
    bg: 'rgba(156,39,176,0.10)',
    description: 'Discount on all items in a category',
  },
  bogo: {
    icon: <CardGiftcardIcon />,
    color: '#E91E63',
    bg: 'rgba(233,30,99,0.10)',
    description: 'Buy one get one promotions',
  },
  buy_x_get_y: {
    icon: <ShoppingCartIcon />,
    color: '#00BCD4',
    bg: 'rgba(0,188,212,0.10)',
    description: 'Buy X items, get Y items free or discounted',
  },
  bundle: {
    icon: <Inventory2Icon />,
    color: '#795548',
    bg: 'rgba(121,85,72,0.10)',
    description: 'Bundle multiple items at a special price',
  },
  happy_hour: {
    icon: <AccessTimeIcon />,
    color: '#FF5722',
    bg: 'rgba(255,87,34,0.10)',
    description: 'Time-based automatic discounts',
  },
  promo_code: {
    icon: <ConfirmationNumberIcon />,
    color: '#607D8B',
    bg: 'rgba(96,125,139,0.10)',
    description: 'Promo code-based discounts',
  },
  staff_loyalty: {
    icon: <BadgeIcon />,
    color: '#3F51B5',
    bg: 'rgba(63,81,181,0.10)',
    description: 'Special discounts for staff or loyalty members',
  },
};

// --- Value display helper ---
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
        const val =
          discount.itemLevelConfig.valueType === 'percentage'
            ? `${discount.itemLevelConfig.value}%`
            : `$${discount.itemLevelConfig.value.toFixed(2)}`;
        return `${val} off on ${itemCount} item${itemCount !== 1 ? 's' : ''}`;
      }
      return '';
    case 'category':
      if (discount.categoryConfig) {
        const cat = categories.find(
          (c) => c.id === discount.categoryConfig?.categoryId
        );
        const val =
          discount.categoryConfig.valueType === 'percentage'
            ? `${discount.categoryConfig.value}%`
            : `$${discount.categoryConfig.value.toFixed(2)}`;
        return `${val} off on ${cat?.name || 'category'}`;
      }
      return '';
    case 'bogo':
      if (discount.bogoConfig) {
        const { buyQuantity, getQuantity, applyTo, selectedItemId, categoryId, discountPercentage } =
          discount.bogoConfig;
        let targetName = '';
        if (applyTo === 'item' && selectedItemId) {
          const item = menuItems.find((m) => m.id === selectedItemId);
          targetName = item?.name || 'item';
        } else if (applyTo === 'category' && categoryId) {
          const cat = categories.find((c) => c.id === categoryId);
          targetName = cat?.name || 'category';
        }
        const discountText = discountPercentage === 100 ? 'FREE' : `${discountPercentage}% off`;
        return `Buy ${buyQuantity}, get ${getQuantity} ${discountText} (${targetName})`;
      }
      return '';
    case 'happy_hour':
      if (discount.happyHourConfig) {
        const { startTime, endTime, valueType, value } = discount.happyHourConfig;
        const val = valueType === 'percentage' ? `${value}% off` : `$${value.toFixed(2)} off`;
        return `${val} (${startTime} - ${endTime})`;
      }
      return '';
    case 'promo_code':
      if (discount.promoCodeConfig) {
        const { promoCode, valueType, value } = discount.promoCodeConfig;
        const val = valueType === 'percentage' ? `${value}% off` : `$${value.toFixed(2)} off`;
        return `Code: ${promoCode} - ${val}`;
      }
      return '';
    case 'staff_loyalty':
      if (discount.staffLoyaltyConfig) {
        const { customerType, valueType, value } = discount.staffLoyaltyConfig;
        const val = valueType === 'percentage' ? `${value}% off` : `$${value.toFixed(2)} off`;
        const typeLabel = customerType === 'staff' ? 'Staff' : 'Loyalty';
        return `${typeLabel} - ${val}`;
      }
      return '';
    default:
      return '';
  }
};

const DiscountTypeDetail = () => {
  const navigate = useNavigate();
  const { type } = useParams<{ type: string }>();
  const discountType = type as DiscountType;

  const meta = typeMetadata[discountType];
  const label = discountTypeLabels[discountType];

  const [discounts, setDiscounts] = useState<Discount[]>(
    mockDiscounts.filter((d) => d.type === discountType)
  );
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedDiscount, setSelectedDiscount] = useState<Discount | null>(null);

  // Guard: invalid type
  if (!meta || !label) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h5" color="text.secondary">
          Invalid discount type
        </Typography>
        <Button sx={{ mt: 2 }} onClick={() => navigate('/settings/discounts')}>
          Back to Discounts
        </Button>
      </Box>
    );
  }

  const handleToggleActive = (id: string) => {
    setDiscounts((prev) =>
      prev.map((d) => (d.id === id ? { ...d, isActive: !d.isActive } : d))
    );
  };

  const handleDeleteClick = (discount: Discount) => {
    setSelectedDiscount(discount);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (selectedDiscount) {
      setDiscounts((prev) => prev.filter((d) => d.id !== selectedDiscount.id));
    }
    setDeleteDialogOpen(false);
    setSelectedDiscount(null);
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setSelectedDiscount(null);
  };

  const activeCount = discounts.filter((d) => d.isActive).length;

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton onClick={() => navigate('/settings/discounts')} sx={{ mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: meta.bg,
            color: meta.color,
            mr: 2,
            '& .MuiSvgIcon-root': { fontSize: 26 },
          }}
        >
          {meta.icon}
        </Box>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h4" fontWeight={700}>
            {label}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.2 }}>
            {meta.description}
            &nbsp;&middot;&nbsp;
            {discounts.length} discount{discounts.length !== 1 ? 's' : ''}
            {activeCount > 0 && ` (${activeCount} active)`}
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() =>
            navigate(`/settings/discounts/new/${discountType}`)
          }
          sx={{
            fontWeight: 600,
            bgcolor: meta.color,
            '&:hover': { bgcolor: meta.color, filter: 'brightness(0.9)' },
          }}
        >
          Create Discount
        </Button>
      </Box>

      {/* Discount List */}
      {discounts.length === 0 ? (
        /* Empty State */
        <Paper
          variant="outlined"
          sx={{
            textAlign: 'center',
            py: 8,
            px: 3,
            borderRadius: 3,
            borderStyle: 'dashed',
            borderColor: 'divider',
          }}
        >
          <Box
            sx={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              bgcolor: meta.bg,
              color: meta.color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto',
              mb: 2,
              '& .MuiSvgIcon-root': { fontSize: 36 },
            }}
          >
            {meta.icon}
          </Box>
          <Typography variant="h6" fontWeight={600} sx={{ mb: 0.5 }}>
            No {label} discounts yet
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Create your first {label.toLowerCase()} discount to get started.
          </Typography>
          <Button
            variant="outlined"
            startIcon={<AddIcon />}
            onClick={() =>
              navigate(`/settings/discounts/new/${discountType}`)
            }
            sx={{
              borderColor: meta.color,
              color: meta.color,
              fontWeight: 600,
              '&:hover': { borderColor: meta.color, bgcolor: meta.bg },
            }}
          >
            Create {label} Discount
          </Button>
        </Paper>
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {discounts.map((discount) => (
            <Paper
              key={discount.id}
              elevation={1}
              sx={{
                p: 2.5,
                borderRadius: 2.5,
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                borderLeft: `4px solid ${discount.isActive ? meta.color : '#bdbdbd'}`,
                transition: 'all 0.15s ease',
                '&:hover': {
                  boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                },
              }}
            >
              {/* Discount Info */}
              <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                <Typography fontWeight={700} fontSize="1rem">
                  {discount.name}
                </Typography>
                {discount.description && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    fontSize="0.83rem"
                    sx={{ mt: 0.3 }}
                  >
                    {discount.description}
                  </Typography>
                )}
                <Box sx={{ display: 'flex', gap: 1, mt: 1, flexWrap: 'wrap' }}>
                  {getDiscountValueDisplay(discount) && (
                    <Chip
                      label={getDiscountValueDisplay(discount)}
                      size="small"
                      sx={{
                        fontWeight: 600,
                        fontSize: '0.75rem',
                        bgcolor: meta.bg,
                        color: meta.color,
                      }}
                    />
                  )}
                  {discount.startDate && discount.endDate && (
                    <Chip
                      label={`${discount.startDate} — ${discount.endDate}`}
                      size="small"
                      variant="outlined"
                      sx={{ fontSize: '0.72rem' }}
                    />
                  )}
                </Box>
              </Box>

              {/* Status Toggle */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                  flexShrink: 0,
                }}
              >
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
                  sx={{ minWidth: 68, fontWeight: 600, fontSize: '0.75rem' }}
                />
              </Box>

              {/* Actions */}
              <Box sx={{ display: 'flex', gap: 0.5, flexShrink: 0 }}>
                <IconButton
                  size="small"
                  onClick={() => navigate(`/settings/discounts/edit/${discount.id}`)}
                  sx={{
                    bgcolor: 'grey.100',
                    '&:hover': { bgcolor: 'grey.200' },
                  }}
                >
                  <EditIcon sx={{ fontSize: 18 }} />
                </IconButton>
                <IconButton
                  size="small"
                  color="error"
                  onClick={() => handleDeleteClick(discount)}
                  sx={{
                    bgcolor: 'rgba(211,47,47,0.08)',
                    '&:hover': { bgcolor: 'rgba(211,47,47,0.16)' },
                  }}
                >
                  <DeleteIcon sx={{ fontSize: 18 }} />
                </IconButton>
              </Box>
            </Paper>
          ))}
        </Box>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={handleDeleteCancel}>
        <DialogTitle>Delete Discount</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete "{selectedDiscount?.name}"? This action cannot
            be undone.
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

export default DiscountTypeDetail;
