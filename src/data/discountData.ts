// Discount Types
export type DiscountType =
  | 'percentage'
  | 'fixed_amount'
  | 'item_level'
  | 'category'
  | 'bogo'
  | 'buy_x_get_y'
  | 'bundle'
  | 'happy_hour'
  | 'promo_code'
  | 'staff_loyalty';

// Percentage Discount Configuration
export interface PercentageDiscountConfig {
  percentageValue: number; // 0-100
}

// Fixed Amount Discount Configuration
export interface FixedAmountDiscountConfig {
  fixedAmount: number; // > 0
}

// Item-Level Discount Configuration
export type ItemDiscountValueType = 'percentage' | 'fixed';

export interface ItemLevelDiscountConfig {
  selectedItemIds: string[];
  valueType: ItemDiscountValueType;
  value: number; // percentage (0-100) or fixed amount (> 0)
}

// Category Discount Configuration
export interface CategoryDiscountConfig {
  categoryId: string;
  valueType: ItemDiscountValueType;
  value: number; // percentage (0-100) or fixed amount (> 0)
}

// BOGO Discount Configuration
export type BOGOApplyTo = 'item' | 'category';

export interface BOGODiscountConfig {
  buyQuantity: number; // Buy X quantity
  getQuantity: number; // Get Y quantity
  applyTo: BOGOApplyTo; // Apply to specific item or category
  selectedItemId?: string; // If applyTo is 'item'
  categoryId?: string; // If applyTo is 'category'
  discountPercentage: number; // 100 = free, or partial discount (e.g., 50% off)
}

// Happy Hour Discount Configuration
export interface HappyHourDiscountConfig {
  startTime: string; // Format: "HH:mm" (24-hour)
  endTime: string; // Format: "HH:mm" (24-hour)
  valueType: ItemDiscountValueType; // 'percentage' or 'fixed'
  value: number; // percentage (0-100) or fixed amount (> 0)
}

// Promo Code Discount Configuration
export interface PromoCodeDiscountConfig {
  promoCode: string; // Unique promo code
  valueType: ItemDiscountValueType; // 'percentage' or 'fixed'
  value: number; // percentage (0-100) or fixed amount (> 0)
}

// Staff / Loyalty Discount Configuration
export type CustomerType = 'staff' | 'loyalty';

export interface StaffLoyaltyDiscountConfig {
  customerType: CustomerType; // 'staff' or 'loyalty'
  valueType: ItemDiscountValueType; // 'percentage' or 'fixed'
  value: number; // percentage (0-100) or fixed amount (> 0)
}

// Union type for all discount configs
export type DiscountConfig =
  | PercentageDiscountConfig
  | FixedAmountDiscountConfig
  | ItemLevelDiscountConfig
  | CategoryDiscountConfig
  | BOGODiscountConfig
  | HappyHourDiscountConfig
  | PromoCodeDiscountConfig
  | StaffLoyaltyDiscountConfig;

export interface Discount {
  id: string;
  name: string;
  type: DiscountType;
  description?: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  // Type-specific configuration
  percentageConfig?: PercentageDiscountConfig;
  fixedAmountConfig?: FixedAmountDiscountConfig;
  itemLevelConfig?: ItemLevelDiscountConfig;
  categoryConfig?: CategoryDiscountConfig;
  bogoConfig?: BOGODiscountConfig;
  happyHourConfig?: HappyHourDiscountConfig;
  promoCodeConfig?: PromoCodeDiscountConfig;
  staffLoyaltyConfig?: StaffLoyaltyDiscountConfig;
}

export const discountTypeLabels: Record<DiscountType, string> = {
  percentage: 'Percentage',
  fixed_amount: 'Fixed Amount',
  item_level: 'Item-Level',
  category: 'Category',
  bogo: 'BOGO',
  buy_x_get_y: 'Buy X Get Y',
  bundle: 'Bundle Deal',
  happy_hour: 'Happy Hour',
  promo_code: 'Promo Code',
  staff_loyalty: 'Staff/Loyalty',
};

export const discountTypes: { value: DiscountType; label: string }[] = [
  { value: 'percentage', label: 'Percentage' },
  { value: 'fixed_amount', label: 'Fixed Amount' },
  { value: 'item_level', label: 'Item-Level' },
  { value: 'category', label: 'Category' },
  { value: 'bogo', label: 'BOGO (Buy One Get One)' },
  { value: 'buy_x_get_y', label: 'Buy X Get Y' },
  { value: 'bundle', label: 'Bundle Deal' },
  { value: 'happy_hour', label: 'Happy Hour' },
  { value: 'promo_code', label: 'Promo Code' },
  { value: 'staff_loyalty', label: 'Staff / Loyalty Discount' },
];

// Mock data for discounts
export const mockDiscounts: Discount[] = [
  {
    id: 'DISC001',
    name: 'Weekend Special',
    type: 'percentage',
    description: '10% off on all items during weekends',
    startDate: '2025-01-01',
    endDate: '2025-12-31',
    isActive: true,
    percentageConfig: {
      percentageValue: 10,
    },
  },
  {
    id: 'DISC002',
    name: 'Happy Hour',
    type: 'happy_hour',
    description: '20% off drinks from 4-6 PM',
    startDate: '2025-01-01',
    endDate: '2025-06-30',
    isActive: true,
  },
  {
    id: 'DISC003',
    name: 'Buy 2 Get 1 Free Pizza',
    type: 'bogo',
    description: 'Buy 2 pizzas, get 1 free',
    startDate: '2025-02-01',
    endDate: '2025-02-28',
    isActive: true,
    bogoConfig: {
      buyQuantity: 2,
      getQuantity: 1,
      applyTo: 'category',
      categoryId: 'pizza',
      discountPercentage: 100,
    },
  },
  {
    id: 'DISC004',
    name: 'Family Bundle',
    type: 'bundle',
    description: 'Family meal deal - 2 mains + 2 sides + drinks',
    startDate: '2025-01-15',
    endDate: '2025-03-31',
    isActive: true,
  },
  {
    id: 'DISC005',
    name: 'Flat $5 Off',
    type: 'fixed_amount',
    description: '$5 off on orders above $30',
    startDate: '2025-01-01',
    endDate: '2025-01-31',
    isActive: false,
    fixedAmountConfig: {
      fixedAmount: 5,
    },
  },
  {
    id: 'DISC006',
    name: 'Pizza Discount',
    type: 'item_level',
    description: '15% off on selected pizzas',
    startDate: '2025-01-01',
    endDate: '2025-03-31',
    isActive: true,
    itemLevelConfig: {
      selectedItemIds: ['P001', 'P002', 'P003'],
      valueType: 'percentage',
      value: 15,
    },
  },
  {
    id: 'DISC007',
    name: 'Drinks Category Sale',
    type: 'category',
    description: '20% off all drinks',
    startDate: '2025-01-01',
    endDate: '2025-03-31',
    isActive: true,
    categoryConfig: {
      categoryId: 'drinks',
      valueType: 'percentage',
      value: 20,
    },
  },
  {
    id: 'DISC008',
    name: 'BOGO Coffee',
    type: 'bogo',
    description: 'Buy 1 Cappuccino, get 1 free',
    startDate: '2025-01-01',
    endDate: '2025-02-28',
    isActive: true,
    bogoConfig: {
      buyQuantity: 1,
      getQuantity: 1,
      applyTo: 'item',
      selectedItemId: 'D003',
      discountPercentage: 100,
    },
  },
  {
    id: 'DISC009',
    name: 'Afternoon Happy Hour',
    type: 'happy_hour',
    description: '20% off all items from 4-6 PM',
    startDate: '2025-01-01',
    endDate: '2025-12-31',
    isActive: true,
    happyHourConfig: {
      startTime: '16:00',
      endTime: '18:00',
      valueType: 'percentage',
      value: 20,
    },
  },
  {
    id: 'DISC010',
    name: 'Welcome Promo',
    type: 'promo_code',
    description: '15% off with promo code WELCOME15',
    startDate: '2025-01-01',
    endDate: '2025-06-30',
    isActive: true,
    promoCodeConfig: {
      promoCode: 'WELCOME15',
      valueType: 'percentage',
      value: 15,
    },
  },
  {
    id: 'DISC011',
    name: 'Staff Discount',
    type: 'staff_loyalty',
    description: '25% off for staff members',
    startDate: '2025-01-01',
    endDate: '2025-12-31',
    isActive: true,
    staffLoyaltyConfig: {
      customerType: 'staff',
      valueType: 'percentage',
      value: 25,
    },
  },
  {
    id: 'DISC012',
    name: 'Loyalty Member Discount',
    type: 'staff_loyalty',
    description: '10% off for loyalty members',
    startDate: '2025-01-01',
    endDate: '2025-12-31',
    isActive: true,
    staffLoyaltyConfig: {
      customerType: 'loyalty',
      valueType: 'percentage',
      value: 10,
    },
  },
];
