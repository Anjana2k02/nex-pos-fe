// Delivery partners
export const deliveryPartners = ['Talabat', 'Deliveroo', 'Careem FOOD', 'Zomato'] as const;

// Helper function to get a random delivery partner
const getRandomDeliveryPartner = () => {
  const randomIndex = Math.floor(Math.random() * deliveryPartners.length);
  return deliveryPartners[randomIndex];
};

export const walkingOrders = [
  {
    id: 'W001',
    orderNumber: '#W001',
    items: 3,
    total: 45.50,
    time: '5 mins ago',
    status: 'preparing' as const,
  },
  {
    id: 'W002',
    orderNumber: '#W002',
    items: 2,
    total: 28.00,
    time: '10 mins ago',
    status: 'ready' as const,
  },
  {
    id: 'W003',
    orderNumber: '#W003',
    items: 1,
    total: 15.50,
    time: '15 mins ago',
    status: 'pending' as const,
  },
];

export const deliveryOrders = [
  {
    id: 'D001',
    orderNumber: '#D001',
    items: 5,
    total: 78.90,
    time: '8 mins ago',
    status: 'preparing' as const,
    deliveryPartner: getRandomDeliveryPartner(),
  },
  {
    id: 'D002',
    orderNumber: '#D002',
    items: 4,
    total: 62.50,
    time: '12 mins ago',
    status: 'ready' as const,
    deliveryPartner: getRandomDeliveryPartner(),
  },
  {
    id: 'D003',
    orderNumber: '#D003',
    items: 3,
    total: 45.00,
    time: '20 mins ago',
    status: 'pending' as const,
    deliveryPartner: getRandomDeliveryPartner(),
  },
];

export interface Table {
  id: string;
  tableName: string;
  seats: number;
  status: 'available' | 'occupied' | 'reserved';
  isMerged?: boolean;
  mergedTableIds?: string[];
  mergedTableNames?: string[];
}

export interface Room {
  id: string;
  name: string;
  tables: Table[];
}

export const rooms: Room[] = [
  {
    id: 'room1',
    name: 'Main Hall',
    tables: [
      { id: 'T1', tableName: 'Table 1', seats: 4, status: 'available' as const },
      { id: 'T2', tableName: 'Table 2', seats: 2, status: 'occupied' as const },
      { id: 'T3', tableName: 'Table 3', seats: 6, status: 'available' as const },
      { id: 'T4', tableName: 'Table 4', seats: 4, status: 'reserved' as const },
      { id: 'T5', tableName: 'Table 5', seats: 8, status: 'available' as const },
    ],
  },
  {
    id: 'room2',
    name: '2nd Hall',
    tables: [
      { id: 'T6', tableName: 'Table 6', seats: 4, status: 'occupied' as const },
      { id: 'T7', tableName: 'Table 7', seats: 2, status: 'available' as const },
      { id: 'T8', tableName: 'Table 8', seats: 6, status: 'available' as const },
      { id: 'T9', tableName: 'Table 9', seats: 4, status: 'reserved' as const },
    ],
  },
  {
    id: 'room3',
    name: 'Rooftop',
    tables: [
      { id: 'T10', tableName: 'Table 10', seats: 2, status: 'available' as const },
      { id: 'T11', tableName: 'Table 11', seats: 4, status: 'occupied' as const },
      { id: 'T12', tableName: 'Table 12', seats: 6, status: 'available' as const },
    ],
  },
  {
    id: 'room4',
    name: 'Pool Bar',
    tables: [
      { id: 'T13', tableName: 'Table 13', seats: 2, status: 'available' as const },
      { id: 'T14', tableName: 'Table 14', seats: 4, status: 'available' as const },
      { id: 'T15', tableName: 'Table 15', seats: 2, status: 'occupied' as const },
    ],
  },
];

export interface SizeOption {
  name: string;
  priceAdjustment: number;
}

export interface Topping {
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  subCategory?: string;
  available: boolean;
  image?: string;
  sizes?: SizeOption[];
  toppings?: Topping[];
}

export interface Category {
  id: string;
  name: string;
  icon?: string;
  subCategories?: SubCategory[];
}

export interface SubCategory {
  id: string;
  name: string;
  parentId: string;
}

export const menuItems: MenuItem[] = [
  // Rice & Curry - Vegetarian
  {
    id: 'RC001',
    name: 'Vegetable Curry with Rice',
    price: 10.99,
    category: 'rice-curry',
    subCategory: 'rice-curry-veg',
    available: true,
    image: '/images/menu/vegitable curry & rice.jpg',
  },
  {
    id: 'RC002',
    name: 'Dhal Curry with Rice',
    price: 9.99,
    category: 'rice-curry',
    subCategory: 'rice-curry-veg',
    available: true,
    image: '/images/menu/dhal curry & rice.jpg',
  },
  {
    id: 'RC003',
    name: 'Potato Curry with Rice',
    price: 9.49,
    category: 'rice-curry',
    subCategory: 'rice-curry-veg',
    available: true,
    image: '/images/menu/potato curry with rice.jpg',
  },

  // Rice & Curry - Chicken
  {
    id: 'RC004',
    name: 'Chicken Curry with Rice',
    price: 12.99,
    category: 'rice-curry',
    subCategory: 'rice-curry-chicken',
    available: true,
    image: '/images/menu/chicken curry & rice.jpg',
  },
  {
    id: 'RC005',
    name: 'Chicken Biryani',
    price: 14.99,
    category: 'rice-curry',
    subCategory: 'rice-curry-chicken',
    available: true,
    image: '/images/menu/chicken biriyani.jpg',
  },
  {
    id: 'RC006',
    name: 'Grilled Chicken with Rice',
    price: 13.99,
    category: 'rice-curry',
    subCategory: 'rice-curry-chicken',
    available: true,
    image: '/images/menu/grilled chicken breast.jpg',
  },

  // Rice & Curry - Fish
  {
    id: 'RC007',
    name: 'Fish Curry with Rice',
    price: 13.99,
    category: 'rice-curry',
    subCategory: 'rice-curry-fish',
    available: true,
    image: '/images/menu/fish curry & rice.jpg',
  },
  {
    id: 'RC008',
    name: 'Grilled Salmon with Rice',
    price: 16.99,
    category: 'rice-curry',
    subCategory: 'rice-curry-fish',
    available: true,
    image: '/images/menu/grilled salmon.jpg',
  },

  // Rice & Curry - Egg
  {
    id: 'RC009',
    name: 'Egg Curry with Rice',
    price: 8.99,
    category: 'rice-curry',
    subCategory: 'rice-curry-egg',
    available: true,
    image: '/images/menu/Egg curyy & rice.jpg',
  },
  {
    id: 'RC010',
    name: 'Boiled Egg with Rice',
    price: 7.99,
    category: 'rice-curry',
    subCategory: 'rice-curry-egg',
    available: true,
    image: '/images/menu/Boiled egg.jpg',
  },

  // Noodles - Vegetarian
  {
    id: 'N001',
    name: 'Vegetable Fried Noodles',
    price: 10.99,
    category: 'noodles',
    subCategory: 'noodles-veg',
    available: true,
    image: '/images/menu/vegitable fried noodles.jpg',
    sizes: [
      { name: 'Regular', priceAdjustment: 0 },
      { name: 'Large', priceAdjustment: 3.00 },
    ],
  },
  {
    id: 'N002',
    name: 'Hakka Noodles',
    price: 11.99,
    category: 'noodles',
    subCategory: 'noodles-veg',
    available: true,
    image: '/images/menu/hakka noodles.jpg',
  },

  // Noodles - Chicken
  {
    id: 'N003',
    name: 'Chicken Fried Noodles',
    price: 12.99,
    category: 'noodles',
    subCategory: 'noodles-chicken',
    available: true,
    image: '/images/menu/fried noodles.jpg',
    sizes: [
      { name: 'Regular', priceAdjustment: 0 },
      { name: 'Large', priceAdjustment: 3.00 },
    ],
  },
  {
    id: 'N004',
    name: 'Chicken Chow Mein',
    price: 13.99,
    category: 'noodles',
    subCategory: 'noodles-chicken',
    available: true,
    image: '/images/menu/chicken chow mein.jpg',
  },

  // Noodles - Seafood
  {
    id: 'N005',
    name: 'Seafood Noodles',
    price: 15.99,
    category: 'noodles',
    subCategory: 'noodles-seafood',
    available: true,
    image: '/images/menu/seafood noodles.jpg',
  },
  {
    id: 'N006',
    name: 'Prawn Noodles',
    price: 14.99,
    category: 'noodles',
    subCategory: 'noodles-seafood',
    available: true,
    image: '/images/menu/prawn noodles.jpg',
  },

  // Starters
  {
    id: 'S001',
    name: 'Caesar Salad',
    price: 9.99,
    category: 'starters',
    available: true,
    image: '/images/menu/caesar salad.jpg',
  },
  {
    id: 'S002',
    name: 'Buffalo Wings',
    price: 12.99,
    category: 'starters',
    available: true,
    image: '/images/menu/buffelo wings.jpg',
  },
  {
    id: 'S003',
    name: 'Garlic Bread',
    price: 6.99,
    category: 'starters',
    available: true,
    image: '/images/menu/garlick bread.png',
  },
  {
    id: 'S004',
    name: 'Bruschetta',
    price: 8.99,
    category: 'starters',
    available: true,
    image: '/images/menu/bruchetta.jpg',
  },
  {
    id: 'S005',
    name: 'Soup of the Day',
    price: 7.99,
    category: 'starters',
    available: true,
    image: '/images/menu/soup.jpg',
  },
  {
    id: 'S006',
    name: 'Spring Rolls',
    price: 10.99,
    category: 'starters',
    available: true,
    image: '/images/menu/spring rolls.jpg',
  },
  {
    id: 'S007',
    name: 'Sandwich',
    price: 8.99,
    category: 'starters',
    available: true,
    image: '/images/menu/sandwich.jpg',
  },

  // Pizza
  {
    id: 'P001',
    name: 'Margherita Pizza',
    price: 12.99,
    category: 'pizza',
    available: true,
    image: '/images/menu/magherita pizza.jpg',
    sizes: [
      { name: 'Small', priceAdjustment: 0 },
      { name: 'Regular', priceAdjustment: 4.00 },
      { name: 'Large', priceAdjustment: 8.00 },
    ],
    toppings: [
      { name: 'Sausages', price: 2.50 },
      { name: 'Cheese', price: 2.00 },
      { name: 'Chillie', price: 1.50 },
      { name: 'Onion', price: 1.00 },
    ],
  },
  {
    id: 'P002',
    name: 'Pepperoni Pizza',
    price: 14.99,
    category: 'pizza',
    available: true,
    image: '/images/menu/pepperoni pizza.jpg',
    sizes: [
      { name: 'Small', priceAdjustment: 0 },
      { name: 'Regular', priceAdjustment: 4.00 },
      { name: 'Large', priceAdjustment: 8.00 },
    ],
    toppings: [
      { name: 'Sausages', price: 2.50 },
      { name: 'Cheese', price: 2.00 },
      { name: 'Chillie', price: 1.50 },
      { name: 'Onion', price: 1.00 },
    ],
  },
  {
    id: 'P003',
    name: 'BBQ Chicken Pizza',
    price: 16.99,
    category: 'pizza',
    available: true,
    image: '/images/menu/BBQ chicken pizza.jpg',
    sizes: [
      { name: 'Small', priceAdjustment: 0 },
      { name: 'Regular', priceAdjustment: 4.00 },
      { name: 'Large', priceAdjustment: 8.00 },
    ],
    toppings: [
      { name: 'Sausages', price: 2.50 },
      { name: 'Cheese', price: 2.00 },
      { name: 'Chillie', price: 1.50 },
      { name: 'Onion', price: 1.00 },
    ],
  },
  {
    id: 'P004',
    name: 'Vegetarian Pizza',
    price: 13.99,
    category: 'pizza',
    available: true,
    image: '/images/menu/vegitable pizza.jpg',
    sizes: [
      { name: 'Small', priceAdjustment: 0 },
      { name: 'Regular', priceAdjustment: 4.00 },
      { name: 'Large', priceAdjustment: 8.00 },
    ],
    toppings: [
      { name: 'Sausages', price: 2.50 },
      { name: 'Cheese', price: 2.00 },
      { name: 'Chillie', price: 1.50 },
      { name: 'Onion', price: 1.00 },
    ],
  },
  {
    id: 'P005',
    name: 'Hawaiian Pizza',
    price: 14.99,
    category: 'pizza',
    available: false,
    image: '/images/menu/hawain pizza.jpg',
    sizes: [
      { name: 'Small', priceAdjustment: 0 },
      { name: 'Regular', priceAdjustment: 4.00 },
      { name: 'Large', priceAdjustment: 8.00 },
    ],
    toppings: [
      { name: 'Sausages', price: 2.50 },
      { name: 'Cheese', price: 2.00 },
      { name: 'Chillie', price: 1.50 },
      { name: 'Onion', price: 1.00 },
    ],
  },
  {
    id: 'P006',
    name: 'Meat Lovers Pizza',
    price: 17.99,
    category: 'pizza',
    available: true,
    image: '/images/menu/meat lovers pizza.jpg',
    sizes: [
      { name: 'Small', priceAdjustment: 0 },
      { name: 'Regular', priceAdjustment: 4.00 },
      { name: 'Large', priceAdjustment: 8.00 },
    ],
    toppings: [
      { name: 'Sausages', price: 2.50 },
      { name: 'Cheese', price: 2.00 },
      { name: 'Chillie', price: 1.50 },
      { name: 'Onion', price: 1.00 },
    ],
  },

  // Drinks
  {
    id: 'D001',
    name: 'Coca Cola',
    price: 3.99,
    category: 'drinks',
    available: true,
    image: '/images/menu/coca cola.jpeg',
  },
  {
    id: 'D002',
    name: 'Fresh Orange Juice',
    price: 5.99,
    category: 'drinks',
    available: true,
    image: '/images/menu/orange juice.jpg',
  },
  {
    id: 'D003',
    name: 'Cappuccino',
    price: 4.99,
    category: 'drinks',
    available: true,
    image: '/images/menu/cappuccino.jpg',
  },
  {
    id: 'D004',
    name: 'Green Tea',
    price: 3.99,
    category: 'drinks',
    available: true,
    image: '/images/menu/green tea.jpg',
  },
  {
    id: 'D006',
    name: 'Iced Latte',
    price: 5.99,
    category: 'drinks',
    available: true,
    image: '/images/menu/iced latte.jpg',
  },

  // Desserts
  {
    id: 'DS001',
    name: 'Chocolate Cake',
    price: 6.99,
    category: 'desserts',
    available: true,
    image: '/images/menu/desserts/chocolate cake.jpg',
  },
  {
    id: 'DS002',
    name: 'Ice Cream Sundae',
    price: 5.99,
    category: 'desserts',
    available: true,
    image: '/images/menu/desserts/ice cream sundae.jpg',
  },
  {
    id: 'DS003',
    name: 'Tiramisu',
    price: 7.99,
    category: 'desserts',
    available: true,
    image: '/images/menu/desserts/tiramisu.jpg',
  },
  {
    id: 'DS004',
    name: 'Cheesecake',
    price: 6.99,
    category: 'desserts',
    available: true,
    image: '/images/menu/desserts/cheese cake.jpg',
  },
  {
    id: 'DS005',
    name: 'Brownie',
    price: 5.49,
    category: 'desserts',
    available: true,
    image: '/images/menu/desserts/brownies.jpg',
  },
];

export const categories: Category[] = [
  { id: 'all', name: 'All Items' },
  {
    id: 'rice-curry',
    name: 'Rice & Curry',
    subCategories: [
      { id: 'rice-curry-veg', name: 'Vegetarian', parentId: 'rice-curry' },
      { id: 'rice-curry-chicken', name: 'Chicken', parentId: 'rice-curry' },
      { id: 'rice-curry-fish', name: 'Fish', parentId: 'rice-curry' },
      { id: 'rice-curry-egg', name: 'Egg', parentId: 'rice-curry' },
    ],
  },
  {
    id: 'noodles',
    name: 'Noodles',
    subCategories: [
      { id: 'noodles-veg', name: 'Vegetarian', parentId: 'noodles' },
      { id: 'noodles-chicken', name: 'Chicken', parentId: 'noodles' },
      { id: 'noodles-seafood', name: 'Seafood', parentId: 'noodles' },
    ],
  },
  { id: 'starters', name: 'Starters' },
  { id: 'pizza', name: 'Pizza' },
  { id: 'drinks', name: 'Drinks' },
  { id: 'desserts', name: 'Desserts' },
];

// Mock existing orders for occupied tables
export interface TableOrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  customization?: {
    size?: string;
    toppings?: string[];
  };
}

export interface TableOrder {
  tableId: string;
  items: TableOrderItem[];
}

// Existing orders for occupied tables (T2, T6, T11, T15)
export const tableOrders: TableOrder[] = [
  {
    tableId: 'T2',
    items: [
      {
        id: 'RC004',
        name: 'Chicken Curry with Rice',
        price: 12.99,
        quantity: 2,
      },
      {
        id: 'D001',
        name: 'Coca Cola',
        price: 3.99,
        quantity: 2,
      },
    ],
  },
  {
    tableId: 'T6',
    items: [
      {
        id: 'P001',
        name: 'Margherita Pizza (Regular)',
        price: 16.99,
        quantity: 1,
        customization: {
          size: 'Regular',
          toppings: ['Cheese', 'Onion'],
        },
      },
      {
        id: 'S001',
        name: 'Caesar Salad',
        price: 9.99,
        quantity: 2,
      },
      {
        id: 'D003',
        name: 'Cappuccino',
        price: 4.99,
        quantity: 2,
      },
    ],
  },
  {
    tableId: 'T11',
    items: [
      {
        id: 'N003',
        name: 'Chicken Fried Noodles (Large)',
        price: 15.99,
        quantity: 1,
        customization: {
          size: 'Large',
        },
      },
      {
        id: 'S002',
        name: 'Buffalo Wings',
        price: 12.99,
        quantity: 1,
      },
      {
        id: 'D002',
        name: 'Fresh Orange Juice',
        price: 5.99,
        quantity: 2,
      },
    ],
  },
  {
    tableId: 'T15',
    items: [
      {
        id: 'P002',
        name: 'Pepperoni Pizza (Small)',
        price: 14.99,
        quantity: 1,
        customization: {
          size: 'Small',
        },
      },
      {
        id: 'DS001',
        name: 'Chocolate Cake',
        price: 6.99,
        quantity: 1,
      },
      {
        id: 'D006',
        name: 'Iced Latte',
        price: 5.99,
        quantity: 2,
      },
    ],
  },
];
