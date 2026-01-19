import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import { Tune } from '@mui/icons-material';
import { MenuItem } from '../../data/posData';

interface MenuItemCardProps extends MenuItem {
  onClick?: () => void;
}

const MenuItemCard = ({ name, price, category, available, sizes, toppings, image, onClick }: MenuItemCardProps) => {
  const hasCustomization = (sizes && sizes.length > 0) || (toppings && toppings.length > 0);

  // Category color mapping
  const getCategoryColor = (category: string) => {
    const colorMap: { [key: string]: { bg: string; text: string } } = {
      'Starters': { bg: '#FF6633', text: '#FFFFFF' },
      'Main': { bg: '#E74C3C', text: '#FFFFFF' },
      'Pizza': { bg: '#E74C3C', text: '#FFFFFF' },
      'Drinks': { bg: '#4D96FF', text: '#FFFFFF' },
    };
    return colorMap[category] || { bg: '#FF6633', text: '#FFFFFF' };
  };

  const categoryColors = getCategoryColor(category);

  return (
    <Card
      onClick={available ? onClick : undefined}
      sx={{
        height: '100%',
        cursor: available ? 'pointer' : 'not-allowed',
        opacity: available ? 1 : 0.5,
        transition: 'all 0.3s',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        '&:hover': available
          ? {
              transform: 'translateY(-4px)',
              boxShadow: 4,
            }
          : {},
      }}
    >
      {image && (
        <Box
          component="img"
          src={image}
          alt={name}
          sx={{
            width: '100%',
            height: 140,
            objectFit: 'cover',
          }}
        />
      )}
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
          <Typography
            variant="caption"
            sx={{
              backgroundColor: categoryColors.bg,
              color: categoryColors.text,
              px: 1,
              py: 0.5,
              borderRadius: 1,
              fontSize: '0.7rem',
              fontWeight: 600,
            }}
          >
            {category}
          </Typography>
          {hasCustomization && (
            <Chip
              icon={<Tune sx={{ fontSize: 14 }} />}
              label="Custom"
              size="small"
              color="secondary"
              sx={{ height: 20, fontSize: '0.65rem' }}
            />
          )}
        </Box>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
          {name}
        </Typography>
        <Box sx={{ mt: 'auto' }}>
          <Typography variant="h6" color="primary" fontWeight={700}>
            ${price.toFixed(2)}
            {hasCustomization && <Typography component="span" variant="caption" sx={{ ml: 0.5 }}>+</Typography>}
          </Typography>
          {!available && (
            <Typography variant="caption" color="error" fontWeight={600}>
              Out of Stock
            </Typography>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default MenuItemCard;
