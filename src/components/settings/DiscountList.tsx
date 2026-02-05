import {
  Box,
  Typography,
  Grid,
  Button,
  ButtonBase,
  Chip,
} from '@mui/material';
import {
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
  ChevronRight as ChevronRightIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import {
  DiscountType,
  discountTypeLabels,
  mockDiscounts,
} from '../../data/discountData';

// --- Type metadata ---
const typeMetadata: Record<
  DiscountType,
  { icon: React.ReactNode; color: string; bg: string; description: string }
> = {
  percentage: {
    icon: <PercentIcon />,
    color: '#4CAF50',
    bg: 'rgba(76,175,80,0.10)',
    description: 'Percentage off entire order',
  },
  fixed_amount: {
    icon: <AttachMoneyIcon />,
    color: '#2196F3',
    bg: 'rgba(33,150,243,0.10)',
    description: 'Fixed dollar amount off',
  },
  item_level: {
    icon: <InventoryIcon />,
    color: '#FF9800',
    bg: 'rgba(255,152,0,0.10)',
    description: 'Discount on specific items',
  },
  category: {
    icon: <CategoryIcon />,
    color: '#9C27B0',
    bg: 'rgba(156,39,176,0.10)',
    description: 'Discount on a category',
  },
  bogo: {
    icon: <CardGiftcardIcon />,
    color: '#E91E63',
    bg: 'rgba(233,30,99,0.10)',
    description: 'Buy one get one deals',
  },
  buy_x_get_y: {
    icon: <ShoppingCartIcon />,
    color: '#00BCD4',
    bg: 'rgba(0,188,212,0.10)',
    description: 'Buy X get Y free/discounted',
  },
  bundle: {
    icon: <Inventory2Icon />,
    color: '#795548',
    bg: 'rgba(121,85,72,0.10)',
    description: 'Bundle deals & combos',
  },
  happy_hour: {
    icon: <AccessTimeIcon />,
    color: '#FF5722',
    bg: 'rgba(255,87,34,0.10)',
    description: 'Time-based auto discounts',
  },
  promo_code: {
    icon: <ConfirmationNumberIcon />,
    color: '#607D8B',
    bg: 'rgba(96,125,139,0.10)',
    description: 'Promo code discounts',
  },
  staff_loyalty: {
    icon: <BadgeIcon />,
    color: '#3F51B5',
    bg: 'rgba(63,81,181,0.10)',
    description: 'Staff & loyalty member deals',
  },
};

const orderedTypes: DiscountType[] = [
  'percentage',
  'fixed_amount',
  'item_level',
  'category',
  'bogo',
  'buy_x_get_y',
  'bundle',
  'happy_hour',
  'promo_code',
  'staff_loyalty',
];

const DiscountList = () => {
  const navigate = useNavigate();

  // Count discounts per type
  const countByType = orderedTypes.reduce(
    (acc, type) => {
      const items = mockDiscounts.filter((d) => d.type === type);
      acc[type] = { total: items.length, active: items.filter((d) => d.isActive).length };
      return acc;
    },
    {} as Record<DiscountType, { total: number; active: number }>
  );

  const totalDiscounts = mockDiscounts.length;
  const activeDiscounts = mockDiscounts.filter((d) => d.isActive).length;

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/settings')}
          sx={{ fontWeight: 600, color: 'text.secondary' }}
        >
          Go Back
        </Button>
        <Box sx={{ flexGrow: 1, textAlign: 'center' }}>
          <Typography variant="h4" fontWeight={700}>
            Discounts
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.3 }}>
            {totalDiscounts} discount{totalDiscounts !== 1 ? 's' : ''} total
            &nbsp;&middot;&nbsp; {activeDiscounts} active
          </Typography>
        </Box>
        {/* Invisible spacer to keep title centered */}
        <Box sx={{ width: 100 }} />
      </Box>

      {/* Subtitle */}
      <Typography
        variant="body1"
        color="text.secondary"
        fontWeight={500}
        textAlign="center"
        sx={{ mb: 2.5 }}
      >
        Select a discount type to view and manage discounts
      </Typography>

      {/* Type Cards Grid - 3 per row with side margins */}
      <Box sx={{ px: { xs: 1, sm: 3, md: 5 } }}>
        <Grid container spacing={2}>
          {orderedTypes.map((type) => {
            const meta = typeMetadata[type];
            const counts = countByType[type];

            return (
              <Grid item xs={12} sm={6} md={4} key={type}>
                <ButtonBase
                  onClick={() => navigate(`/settings/discounts/type/${type}`)}
                  sx={{
                    display: 'block',
                    width: '100%',
                    textAlign: 'left',
                    borderRadius: 1.5,
                  }}
                >
                  <Box
                    sx={{
                      border: '2px solid',
                      borderColor: 'divider',
                      borderRadius: 1.5,
                      px: 2,
                      py: 1.8,
                      transition: 'all 0.2s ease',
                      cursor: 'pointer',
                      '&:hover': {
                        borderColor: meta.color,
                        boxShadow: `0 3px 16px ${meta.bg}`,
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    {/* Row 1: Icon + Title + Arrow */}
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        mb: 0.8,
                      }}
                    >
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: 2,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          bgcolor: meta.bg,
                          color: meta.color,
                          flexShrink: 0,
                          '& .MuiSvgIcon-root': { fontSize: 22 },
                        }}
                      >
                        {meta.icon}
                      </Box>
                      <Typography
                        fontWeight={700}
                        fontSize="1rem"
                        sx={{ flexGrow: 1, lineHeight: 1.3 }}
                      >
                        {discountTypeLabels[type]}
                      </Typography>
                      <ChevronRightIcon sx={{ color: 'text.disabled', fontSize: 22, flexShrink: 0 }} />
                    </Box>

                    {/* Row 2: Description */}
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      fontSize="0.78rem"
                      sx={{ mb: 1, pl: 0.5, lineHeight: 1.4 }}
                    >
                      {meta.description}
                    </Typography>

                    {/* Row 3: Count badges */}
                    <Box sx={{ pl: 0.5 }}>
                      {counts.total === 0 ? (
                        <Chip
                          label="No discounts"
                          size="small"
                          sx={{
                            fontWeight: 600,
                            fontSize: '0.7rem',
                            height: 22,
                            bgcolor: 'grey.100',
                            color: 'text.secondary',
                          }}
                        />
                      ) : (
                        <Box sx={{ display: 'flex', gap: 0.8 }}>
                          <Chip
                            label={`${counts.total} discount${counts.total !== 1 ? 's' : ''}`}
                            size="small"
                            sx={{
                              fontWeight: 600,
                              fontSize: '0.7rem',
                              height: 22,
                              bgcolor: meta.bg,
                              color: meta.color,
                            }}
                          />
                          {counts.active > 0 && (
                            <Chip
                              label={`${counts.active} active`}
                              size="small"
                              color="success"
                              sx={{
                                fontWeight: 600,
                                fontSize: '0.7rem',
                                height: 22,
                              }}
                            />
                          )}
                        </Box>
                      )}
                    </Box>
                  </Box>
                </ButtonBase>
              </Grid>
            );
          })}
        </Grid>
      </Box>
    </Box>
  );
};

export default DiscountList;
