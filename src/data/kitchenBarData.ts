// Dubai Standard 5-State Machine for KOT/BOT
// Essential for analytics and accountability
export type OrderStatus = 'new' | 'acknowledged' | 'preparing' | 'bump' | 'served';

export interface OrderItemDetail {
  id: string;
  name: string;
  quantity: number;
  category: string;
  customization?: string;
}

export interface KitchenBarOrder {
  id: string;
  orderNumber: string;
  tableNumber?: string;
  orderType: 'dine-in' | 'walking' | 'delivery';
  items: OrderItemDetail[];
  status: OrderStatus;
  time: string;
  createdAt: Date;
}

// Sample orders with mixed items
export const allOrders: KitchenBarOrder[] = [
  {
    id: 'ORD001',
    orderNumber: '#001',
    tableNumber: 'Table 5',
    orderType: 'dine-in',
    items: [
      { id: '1', name: 'Margherita Pizza', quantity: 1, category: 'Pizza', customization: 'Large + Cheese, Onion' },
      { id: '2', name: 'Caesar Salad', quantity: 2, category: 'Starters' },
      { id: '3', name: 'Coca Cola', quantity: 2, category: 'Drinks' },
      { id: '4', name: 'Fresh Orange Juice', quantity: 1, category: 'Drinks' },
    ],
    status: 'new',
    time: '2 mins ago',
    createdAt: new Date(),
  },
  {
    id: 'ORD002',
    orderNumber: '#002',
    tableNumber: 'Table 12',
    orderType: 'dine-in',
    items: [
      { id: '5', name: 'Grilled Chicken Breast', quantity: 2, category: 'Main' },
      { id: '6', name: 'Fried Rice', quantity: 1, category: 'Main', customization: 'Large' },
      { id: '7', name: 'Cappuccino', quantity: 2, category: 'Drinks' },
    ],
    status: 'preparing',
    time: '8 mins ago',
    createdAt: new Date(),
  },
  {
    id: 'ORD003',
    orderNumber: '#003',
    orderType: 'walking',
    items: [
      { id: '8', name: 'Pepperoni Pizza', quantity: 1, category: 'Pizza', customization: 'Regular + Sausages' },
      { id: '9', name: 'Garlic Bread', quantity: 1, category: 'Starters' },
      { id: '10', name: 'Mineral Water', quantity: 2, category: 'Drinks' },
    ],
    status: 'preparing',
    time: '12 mins ago',
    createdAt: new Date(),
  },
  {
    id: 'ORD004',
    orderNumber: '#004',
    tableNumber: 'Table 3',
    orderType: 'dine-in',
    items: [
      { id: '11', name: 'Beef Steak', quantity: 1, category: 'Main' },
      { id: '12', name: 'Grilled Salmon', quantity: 1, category: 'Main' },
      { id: '13', name: 'Iced Latte', quantity: 2, category: 'Drinks' },
    ],
    status: 'bump',
    time: '18 mins ago',
    createdAt: new Date(),
  },
  {
    id: 'ORD005',
    orderNumber: '#005',
    orderType: 'delivery',
    items: [
      { id: '14', name: 'BBQ Chicken Pizza', quantity: 2, category: 'Pizza', customization: 'Large' },
      { id: '15', name: 'Buffalo Wings', quantity: 1, category: 'Starters' },
      { id: '16', name: 'Coca Cola', quantity: 4, category: 'Drinks' },
    ],
    status: 'acknowledged',
    time: '5 mins ago',
    createdAt: new Date(),
  },
  {
    id: 'ORD006',
    orderNumber: '#006',
    tableNumber: 'Table 8',
    orderType: 'dine-in',
    items: [
      { id: '17', name: 'Green Tea', quantity: 2, category: 'Drinks' },
      { id: '18', name: 'Cappuccino', quantity: 1, category: 'Drinks' },
    ],
    status: 'new',
    time: '3 mins ago',
    createdAt: new Date(),
  },
];

// Filter orders for kitchen (non-drink items)
export const getKitchenOrders = (orders: KitchenBarOrder[]): KitchenBarOrder[] => {
  return orders
    .map(order => ({
      ...order,
      items: order.items.filter(item => item.category !== 'Drinks'),
    }))
    .filter(order => order.items.length > 0);
};

// Filter orders for bar (drink items only)
export const getBarOrders = (orders: KitchenBarOrder[]): KitchenBarOrder[] => {
  return orders
    .map(order => ({
      ...order,
      items: order.items.filter(item => item.category === 'Drinks'),
    }))
    .filter(order => order.items.length > 0);
};
