import { useState } from 'react';
import { Grid, Typography, Box } from '@mui/material';
import MenuCard from '../components/pos/MenuCard';
import CategoryFilter from '../components/pos/CategoryFilter';
import OrderList from '../components/pos/OrderList';

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);

  const categories = [
    { id: 'appetizers', name: 'Appetizers', count: 8 },
    { id: 'main', name: 'Main Course', count: 12 },
    { id: 'desserts', name: 'Desserts', count: 6 },
    { id: 'beverages', name: 'Beverages', count: 10 },
  ];

  const menuItems = [
    {
      id: '1',
      name: 'Caesar Salad',
      description: 'Fresh romaine lettuce with Caesar dressing and croutons',
      price: 12.99,
      image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
      category: 'Appetizers',
      available: true,
      categoryId: 'appetizers',
    },
    {
      id: '2',
      name: 'Grilled Chicken',
      description: 'Tender grilled chicken breast with herbs and spices',
      price: 18.99,
      image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400',
      category: 'Main Course',
      available: true,
      categoryId: 'main',
    },
    {
      id: '3',
      name: 'Spaghetti Carbonara',
      description: 'Classic Italian pasta with bacon and creamy sauce',
      price: 16.99,
      image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400',
      category: 'Main Course',
      available: true,
      categoryId: 'main',
    },
    {
      id: '4',
      name: 'Margherita Pizza',
      description: 'Traditional pizza with tomato, mozzarella, and basil',
      price: 14.99,
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
      category: 'Main Course',
      available: false,
      categoryId: 'main',
    },
    {
      id: '5',
      name: 'Chocolate Cake',
      description: 'Rich chocolate cake with chocolate ganache',
      price: 8.99,
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
      category: 'Desserts',
      available: true,
      categoryId: 'desserts',
    },
    {
      id: '6',
      name: 'Tiramisu',
      description: 'Classic Italian dessert with coffee and mascarpone',
      price: 9.99,
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400',
      category: 'Desserts',
      available: true,
      categoryId: 'desserts',
    },
    {
      id: '7',
      name: 'Fresh Orange Juice',
      description: 'Freshly squeezed orange juice',
      price: 4.99,
      image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400',
      category: 'Beverages',
      available: true,
      categoryId: 'beverages',
    },
    {
      id: '8',
      name: 'Cappuccino',
      description: 'Espresso with steamed milk and foam',
      price: 5.99,
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400',
      category: 'Beverages',
      available: true,
      categoryId: 'beverages',
    },
  ];

  const filteredItems =
    selectedCategory === 'all'
      ? menuItems
      : menuItems.filter((item) => item.categoryId === selectedCategory);

  const handleAddToOrder = (itemId: string) => {
    const item = menuItems.find((i) => i.id === itemId);
    if (!item) return;

    const existingItem = orderItems.find((i) => i.id === itemId);
    if (existingItem) {
      setOrderItems(
        orderItems.map((i) =>
          i.id === itemId ? { ...i, quantity: i.quantity + 1 } : i
        )
      );
    } else {
      setOrderItems([
        ...orderItems,
        { id: item.id, name: item.name, price: item.price, quantity: 1 },
      ]);
    }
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

  const handleCheckout = () => {
    alert('Checkout functionality would be implemented here');
  };

  const handleClear = () => {
    setOrderItems([]);
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Menu
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Browse and add items to order
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
          <Grid container spacing={2}>
            {filteredItems.map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item.id}>
                <MenuCard {...item} onAddToOrder={handleAddToOrder} />
              </Grid>
            ))}
          </Grid>
        </Grid>
        <Grid item xs={12} md={4}>
          <Box sx={{ position: 'sticky', top: 80 }}>
            <OrderList
              items={orderItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onCheckout={handleCheckout}
              onClear={handleClear}
            />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Menu;
