export type OrderStatus = 'completed' | 'pending';
export type OrderType = 'dine-in' | 'walking' | 'delivery';

export interface DashboardOrder {
  id: string;
  orderNumber: string;
  tableNumber?: string;
  orderType: OrderType;
  items: number;
  total: number;
  status: OrderStatus;
  paymentMethod: string;
  createdAt: Date;
  completedAt?: Date;
  waiterName?: string;
}

// Generate sample orders for the last 7 days
export const dashboardOrders: DashboardOrder[] = [
  {
    id: 'ORD001',
    orderNumber: '#001',
    tableNumber: 'Table 5',
    orderType: 'dine-in',
    items: 4,
    total: 78.50,
    status: 'completed',
    paymentMethod: 'Card',
    createdAt: new Date('2026-01-13T10:30:00'),
    completedAt: new Date('2026-01-13T11:15:00'),
    waiterName: 'John Doe',
  },
  {
    id: 'ORD002',
    orderNumber: '#002',
    orderType: 'walking',
    items: 2,
    total: 34.99,
    status: 'completed',
    paymentMethod: 'Cash',
    createdAt: new Date('2026-01-13T09:45:00'),
    completedAt: new Date('2026-01-13T10:10:00'),
    waiterName: 'Jane Smith',
  },
  {
    id: 'ORD003',
    orderNumber: '#003',
    tableNumber: 'Table 12',
    orderType: 'dine-in',
    items: 6,
    total: 125.75,
    status: 'completed',
    paymentMethod: 'Card',
    createdAt: new Date('2026-01-13T11:20:00'),
    completedAt: new Date('2026-01-13T12:30:00'),
    waiterName: 'John Doe',
  },
  {
    id: 'ORD004',
    orderNumber: '#004',
    orderType: 'delivery',
    items: 5,
    total: 89.50,
    status: 'pending',
    paymentMethod: 'Bank',
    createdAt: new Date('2026-01-13T12:00:00'),
    waiterName: 'Mike Johnson',
  },
  {
    id: 'ORD005',
    orderNumber: '#005',
    tableNumber: 'Table 3',
    orderType: 'dine-in',
    items: 3,
    total: 56.25,
    status: 'pending',
    paymentMethod: 'Card',
    createdAt: new Date('2026-01-13T12:15:00'),
    waiterName: 'Jane Smith',
  },
  {
    id: 'ORD006',
    orderNumber: '#006',
    orderType: 'walking',
    items: 1,
    total: 15.99,
    status: 'completed',
    paymentMethod: 'Cash',
    createdAt: new Date('2026-01-13T08:30:00'),
    completedAt: new Date('2026-01-13T08:45:00'),
    waiterName: 'John Doe',
  },
  {
    id: 'ORD007',
    orderNumber: '#007',
    orderType: 'delivery',
    items: 4,
    total: 72.00,
    status: 'completed',
    paymentMethod: 'Card',
    createdAt: new Date('2026-01-12T18:20:00'),
    completedAt: new Date('2026-01-12T19:05:00'),
    waiterName: 'Mike Johnson',
  },
  {
    id: 'ORD008',
    orderNumber: '#008',
    tableNumber: 'Table 8',
    orderType: 'dine-in',
    items: 7,
    total: 145.50,
    status: 'completed',
    paymentMethod: 'Card',
    createdAt: new Date('2026-01-12T19:00:00'),
    completedAt: new Date('2026-01-12T20:30:00'),
    waiterName: 'Jane Smith',
  },
  {
    id: 'ORD009',
    orderNumber: '#009',
    orderType: 'walking',
    items: 3,
    total: 42.75,
    status: 'completed',
    paymentMethod: 'Cash',
    createdAt: new Date('2026-01-12T14:15:00'),
    completedAt: new Date('2026-01-12T14:40:00'),
    waiterName: 'John Doe',
  },
  {
    id: 'ORD010',
    orderNumber: '#010',
    orderType: 'delivery',
    items: 6,
    total: 98.25,
    status: 'completed',
    paymentMethod: 'Bank',
    createdAt: new Date('2026-01-12T13:30:00'),
    completedAt: new Date('2026-01-12T14:25:00'),
    waiterName: 'Mike Johnson',
  },
  {
    id: 'ORD011',
    orderNumber: '#011',
    tableNumber: 'Table 15',
    orderType: 'dine-in',
    items: 2,
    total: 38.50,
    status: 'completed',
    paymentMethod: 'Cash',
    createdAt: new Date('2026-01-11T17:45:00'),
    completedAt: new Date('2026-01-11T18:20:00'),
    waiterName: 'Jane Smith',
  },
  {
    id: 'ORD012',
    orderNumber: '#012',
    orderType: 'walking',
    items: 4,
    total: 65.99,
    status: 'completed',
    paymentMethod: 'Card',
    createdAt: new Date('2026-01-11T16:10:00'),
    completedAt: new Date('2026-01-11T16:35:00'),
    waiterName: 'John Doe',
  },
  {
    id: 'ORD013',
    orderNumber: '#013',
    orderType: 'delivery',
    items: 3,
    total: 54.75,
    status: 'completed',
    paymentMethod: 'Card',
    createdAt: new Date('2026-01-11T15:20:00'),
    completedAt: new Date('2026-01-11T16:10:00'),
    waiterName: 'Mike Johnson',
  },
  {
    id: 'ORD014',
    orderNumber: '#014',
    tableNumber: 'Table 7',
    orderType: 'dine-in',
    items: 5,
    total: 92.00,
    status: 'completed',
    paymentMethod: 'Bank',
    createdAt: new Date('2026-01-10T19:30:00'),
    completedAt: new Date('2026-01-10T20:45:00'),
    waiterName: 'Jane Smith',
  },
  {
    id: 'ORD015',
    orderNumber: '#015',
    orderType: 'walking',
    items: 2,
    total: 28.50,
    status: 'completed',
    paymentMethod: 'Cash',
    createdAt: new Date('2026-01-10T12:00:00'),
    completedAt: new Date('2026-01-10T12:20:00'),
    waiterName: 'John Doe',
  },
];

export const getDashboardStats = (orders: DashboardOrder[]) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const todayOrders = orders.filter(
    (order) => order.createdAt >= today
  );

  const completedOrders = orders.filter((order) => order.status === 'completed');
  const pendingOrders = orders.filter((order) => order.status === 'pending');

  const totalRevenue = completedOrders.reduce((sum, order) => sum + order.total, 0);
  const todayRevenue = todayOrders
    .filter((order) => order.status === 'completed')
    .reduce((sum, order) => sum + order.total, 0);

  return {
    totalOrders: orders.length,
    todayOrders: todayOrders.length,
    completedOrders: completedOrders.length,
    pendingOrders: pendingOrders.length,
    totalRevenue,
    todayRevenue,
  };
};
