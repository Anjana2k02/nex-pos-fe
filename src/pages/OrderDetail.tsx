import { useState } from 'react';
import { Box, Typography, Grid, IconButton } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import MenuItemCard from '../components/pos/MenuItemCard';
import PaymentPanel from '../components/pos/PaymentPanel';
import CustomizationDialog from '../components/pos/CustomizationDialog';
import CategoryPanel from '../components/pos/CategoryPanel';
import { menuItems, categories, MenuItem } from '../data/posData';

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  customization?: {
    size?: string;
    toppings?: string[];
  };
}

const OrderDetail = () => {
  const navigate = useNavigate();
  const { id, type } = useParams();
  const [selectedCategory, setSelectedCategory] = useState<string | null>('all');
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [customizationDialogOpen, setCustomizationDialogOpen] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState<MenuItem | null>(null);

  // Filter menu items based on selected category and subcategory
  const filteredMenuItems = menuItems.filter((item) => {
    // If 'all' is selected, show all items
    if (selectedCategory === 'all') return true;

    // If a subcategory is selected, filter by subcategory
    if (selectedSubCategory) {
      return item.subCategory === selectedSubCategory;
    }

    // Otherwise, filter by main category
    return item.category === selectedCategory;
  });

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSelectedSubCategory(null); // Reset subcategory when main category changes
  };

  const handleSubCategorySelect = (subCategoryId: string) => {
    setSelectedSubCategory(subCategoryId);
  };

  const handleAddItem = (itemId: string) => {
    const item = menuItems.find((i) => i.id === itemId);
    if (!item) return;

    // Check if item needs customization
    const hasCustomization = (item.sizes && item.sizes.length > 0) || (item.toppings && item.toppings.length > 0);

    if (hasCustomization) {
      // Open customization dialog
      setSelectedMenuItem(item);
      setCustomizationDialogOpen(true);
    } else {
      // Add item directly without customization
      addItemToOrder(item, item.price);
    }
  };

  const addItemToOrder = (
    item: MenuItem,
    finalPrice: number,
    customization?: { size?: string; toppings?: string[] }
  ) => {
    // Create unique key for items with customization
    const itemKey = customization
      ? `${item.id}-${customization.size || 'default'}-${(customization.toppings || []).join(',')}`
      : item.id;

    // Check if exact same customized item exists
    const existingItemIndex = orderItems.findIndex((i) => {
      if (!customization) return i.id === itemKey;

      const sameId = i.id === itemKey;
      const sameSize = i.customization?.size === customization.size;
      const sameToppings =
        JSON.stringify(i.customization?.toppings?.sort()) ===
        JSON.stringify(customization.toppings?.sort());

      return sameId && sameSize && sameToppings;
    });

    if (existingItemIndex !== -1) {
      // Increase quantity of existing item
      const updatedItems = [...orderItems];
      updatedItems[existingItemIndex].quantity += 1;
      setOrderItems(updatedItems);
    } else {
      // Add new item to order
      const displayName = customization
        ? `${item.name}${customization.size ? ` (${customization.size})` : ''}${
            customization.toppings && customization.toppings.length > 0
              ? ` + ${customization.toppings.join(', ')}`
              : ''
          }`
        : item.name;

      setOrderItems([
        ...orderItems,
        {
          id: itemKey,
          name: displayName,
          price: finalPrice,
          quantity: 1,
          customization,
        },
      ]);
    }
  };

  const handleCustomizedItemAdd = (
    item: MenuItem,
    customization: { size?: string; toppings?: string[]; finalPrice: number }
  ) => {
    addItemToOrder(item, customization.finalPrice, {
      size: customization.size,
      toppings: customization.toppings,
    });
  };

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    if (quantity < 1) return;
    setOrderItems(
      orderItems.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setOrderItems(orderItems.filter((item) => item.id !== itemId));
  };

  const handlePayment = (method: string) => {
    alert(`Payment processed with ${method}`);
    navigate('/pos');
  };

  const handleClear = () => {
    setOrderItems([]);
  };

  const getTitle = () => {
    if (type === 'walking') return 'New Walking Order';
    if (type === 'delivery') return 'New Delivery Order';
    return id ? `Table ${id}` : 'Order Details';
  };

  return (
    <Box sx={{ height: 'calc(100vh - 150px)', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <IconButton onClick={() => navigate('/pos')}>
          <ArrowBack />
        </IconButton>
        <Typography variant="h4" fontWeight={700}>
          {getTitle()}
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: 2, flex: 1, overflow: 'hidden' }}>
        {/* Left Column - Categories (25%) */}
        <Box sx={{ width: '25%', height: '100%' }}>
          <CategoryPanel
            categories={categories}
            selectedCategory={selectedCategory}
            selectedSubCategory={selectedSubCategory}
            onCategorySelect={handleCategorySelect}
            onSubCategorySelect={handleSubCategorySelect}
          />
        </Box>

        {/* Middle Column - Food Items (50%) */}
        <Box
          sx={{
            width: '50%',
            height: '100%',
            overflowY: 'auto',
            pr: 1,
            '&::-webkit-scrollbar': {
              width: '8px',
            },
            '&::-webkit-scrollbar-track': {
              background: '#f1f1f1',
              borderRadius: '10px',
            },
            '&::-webkit-scrollbar-thumb': {
              background: '#888',
              borderRadius: '10px',
              '&:hover': {
                background: '#555',
              },
            },
          }}
        >
          <Typography
            variant="h6"
            fontWeight={700}
            sx={{
              mb: 2,
              position: 'sticky',
              top: 0,
              bgcolor: 'background.default',
              pb: 1,
              zIndex: 1,
            }}
          >
            Menu Items
            {selectedSubCategory && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {filteredMenuItems.length} items
              </Typography>
            )}
          </Typography>

          {filteredMenuItems.length === 0 ? (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '50%',
              }}
            >
              <Typography variant="body1" color="text.secondary">
                No items found in this category
              </Typography>
            </Box>
          ) : (
            <Grid container spacing={2}>
              {filteredMenuItems.map((item) => (
                <Grid item xs={12} sm={6} md={4} key={item.id}>
                  <MenuItemCard {...item} onClick={() => handleAddItem(item.id)} />
                </Grid>
              ))}
            </Grid>
          )}
        </Box>

        {/* Right Column - Order Summary (25%) */}
        <Box sx={{ width: '25%', height: '100%' }}>
          <Box sx={{ position: 'sticky', top: 0, height: '100%' }}>
            <PaymentPanel
              items={orderItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onPayment={handlePayment}
              onClear={handleClear}
            />
          </Box>
        </Box>
      </Box>

      <CustomizationDialog
        open={customizationDialogOpen}
        item={selectedMenuItem}
        onClose={() => setCustomizationDialogOpen(false)}
        onAdd={handleCustomizedItemAdd}
      />
    </Box>
  );
};

export default OrderDetail;
