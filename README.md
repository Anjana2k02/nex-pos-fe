# Restaurant POS System

A modern Point of Sale system built with React, TypeScript, Vite, and Material-UI with a landscape-oriented design.

## Features

- **Landscape Layout**: Optimized for tablets and large screens
- **Bottom Navigation**: Easy access to POS, Kitchen, Bar, Dashboard, Settings, and Logout
- **Walking & Delivery Orders**: Separate sections with horizontal scrolling order cards
- **Room Management**: Main Hall, 2nd Hall, Rooftop, and Pool Bar with table management
- **Interactive Tables**: View table status (Available, Occupied, Reserved) with seat count
- **Menu Grid**: Category-filtered menu with Main, Starters, Pizza, and Drinks
- **Item Customization**: Size selection and toppings for pizzas, portion sizes for rice/noodles
- **Payment Panel**: Comprehensive order management with multiple payment methods (Cash, Card, Bank)
- **Kitchen Display**: Separate view for food orders with status management
- **Bar Display**: Separate view for drink orders with status management
- **Order Status Tracking**: Three-stage workflow (Not Started → Preparing → Ready to Serve)
- **Dashboard Analytics**: Comprehensive order management with statistics, filtering, and sorting
- **Order Filtering**: Filter by status (completed/pending) and order type (dine-in/walking/delivery)
- **Multi-Column Sorting**: Sort orders by date, amount, status, or order number
- **Modern UI**: Clean and professional design with Material-UI components

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Material-UI (MUI)** - Component library
- **React Router** - Navigation
- **Emotion** - CSS-in-JS styling

## Getting Started

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── BottomNav.tsx           # Bottom navigation bar
│   │   └── LandscapeLayout.tsx     # Landscape layout wrapper
│   ├── pos/
│   │   ├── OrderCard.tsx           # Order card component
│   │   ├── OrderSection.tsx        # Walking/Delivery orders section
│   │   ├── TableCard.tsx           # Table card with status
│   │   ├── RoomSection.tsx         # Room with tables
│   │   ├── MenuItemCard.tsx        # Menu item card
│   │   ├── PaymentPanel.tsx        # Payment and checkout panel
│   │   ├── CustomizationDialog.tsx # Item customization dialog
│   │   └── KitchenBarOrderCard.tsx # Kitchen/Bar order card
│   └── dashboard/
│       └── StatsCard.tsx           # Statistics card component
├── pages/
│   ├── POSMain.tsx                 # Main POS page
│   ├── OrderDetail.tsx             # Order/Table detail with menu
│   ├── Kitchen.tsx                 # Kitchen display with status management
│   ├── Bar.tsx                     # Bar display with status management
│   ├── Dashboard.tsx               # Dashboard with analytics and order management
│   └── Settings.tsx                # Settings page
├── data/
│   ├── posData.ts                  # POS menu and table data
│   ├── kitchenBarData.ts           # Kitchen/Bar orders data
│   └── dashboardData.ts            # Dashboard orders and statistics
├── theme/
│   └── theme.ts                    # MUI theme configuration
├── App.tsx                         # Main app component
└── main.tsx                        # Entry point
```

## Navigation

The bottom navigation bar provides access to:

1. **POS** - Main point of sale interface
2. **Kitchen** - Kitchen display system for food orders
3. **Bar** - Bar display system for drink orders
4. **Dashboard** - Statistics and analytics
5. **Settings** - System configuration
6. **Logout** - User logout

## POS Screen Layout

### Top Section
- **Walking Orders**: Horizontal scrolling cards showing active walk-in orders
- **Delivery Orders**: Horizontal scrolling cards showing active delivery orders

### Bottom Section (Rooms)
- **Main Hall**: Tables 1-5
- **2nd Hall**: Tables 6-9
- **Rooftop**: Tables 10-12
- **Pool Bar**: Tables 13-15

Each table shows:
- Table name
- Number of seats
- Status (Available/Occupied/Reserved)

## Order/Table Detail Page

When selecting a table or creating a new order:

### Left Side (Menu)
- Category filters: All, Main, Starters, Pizza, Drinks
- Grid of menu items with prices
- Click to add items to order

### Right Side (Payment Panel)
- List of ordered items with quantity controls
- Subtotal, tax (10%), and total
- Payment method selection (Cash, Card, Bank)
- Process payment button

### Item Customization
Some menu items support customization:
- **Pizzas**: Select size (Small, Regular, Large) and add toppings (Sausages, Cheese, Chillie, Onion)
- **Rice & Noodles**: Select portion size (Regular, Large)
- **Other Items**: No customization, added directly
- Prices update dynamically based on size and toppings selected

## Kitchen Display

The Kitchen page shows only **food orders** (Main, Starters, Pizza categories):

### Features
- **Status Filtering**: Tabs for All, Not Started, Preparing, and Ready orders
- **Order Cards**: Display order details, table number, items, and time
- **Status Management**: Three-stage workflow
  1. **Not Started** (Red) → Click "Start Preparing"
  2. **Preparing** (Yellow) → Click "Mark Ready"
  3. **Ready to Serve** (Green) → Order complete
- **Order Types**: Visual indicators for Dine-in, Walking, and Delivery orders
- **Real-time Updates**: Status changes reflect immediately

## Bar Display

The Bar page shows only **drink orders** (Drinks category):

### Features
- **Status Filtering**: Tabs for All, Not Started, Preparing, and Ready orders
- **Order Cards**: Display order details, table number, drink items, and time
- **Status Management**: Same three-stage workflow as Kitchen
  1. **Not Started** → Click "Start Preparing"
  2. **Preparing** → Click "Mark Ready"
  3. **Ready to Serve** → Order complete
- **Separate Tracking**: Bar staff only see drink orders from all tables
- **Independent Status**: Each department manages their own order status

## Dashboard

The Dashboard provides comprehensive order analytics and management:

### Statistics Cards
- **Today's Revenue**: Total revenue from completed orders today
- **Total Orders**: All-time order count
- **Completed Orders**: Successfully completed orders with completion rate
- **Pending Orders**: Currently in-progress orders

### Order Management Features
- **Comprehensive Order Table**: View all orders with detailed information
- **Advanced Filtering**:
  - Filter by Status: All, Completed, Pending
  - Filter by Order Type: All, Dine-in, Walking, Delivery
- **Multi-Column Sorting**: Sort by:
  - Order Number
  - Date & Time (default: newest first)
  - Total Amount
  - Status
- **Order Details Displayed**:
  - Order number and table number
  - Order type with color-coded chips
  - Item count and total amount
  - Order status (Completed/Pending)
  - Payment method (Cash/Card/Bank)
  - Date and time stamp
  - Waiter/server name
- **Summary Statistics**: View filtered order count and total revenue

### Use Cases
- View today's performance at a glance
- Filter completed orders for revenue reports
- Track pending orders that need attention
- Sort by date to see recent activity
- Filter by order type to analyze dine-in vs takeout vs delivery

## Data Structure

### POS Data (`src/data/posData.ts`)
- **Walking Orders**: Sample walk-in orders
- **Delivery Orders**: Sample delivery orders
- **Rooms**: 4 rooms with tables and status
- **Menu Items**: 30+ items across 4 categories with customization options
- **Categories**: Main, Starters, Pizza, Drinks

### Kitchen & Bar Data (`src/data/kitchenBarData.ts`)
- **Orders**: Sample orders with mixed food and drink items
- **Order Statuses**: not_started, preparing, ready
- **Filtering Functions**: Separate kitchen and bar orders by item category
- **Order Types**: dine-in, walking, delivery

### Dashboard Data (`src/data/dashboardData.ts`)
- **Orders**: 15 sample orders spanning multiple days
- **Order Information**: Order number, table, type, items, total, status, payment method, timestamps, waiter
- **Statistics Functions**: Calculate today's revenue, order counts, completion rates
- **Order Statuses**: completed, pending
- **Order Types**: dine-in, walking, delivery

## Theme Customization

The theme is configured in `src/theme/theme.ts` with restaurant-friendly colors:

- Primary: Orange (#FF6B35) - Appetizing and energetic
- Secondary: Green (#1A936F) - Fresh and natural
- Clean shadows and rounded corners for modern feel

## License

MIT
