import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Switch,
  Grid,
  Divider,
  InputAdornment,
  Checkbox,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Chip,
  FormHelperText,
  ToggleButton,
  ToggleButtonGroup,
  Radio,
  RadioGroup,
} from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { format } from 'date-fns';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import {
  DiscountType,
  discountTypes,
  mockDiscounts,
  ItemDiscountValueType,
  BOGOApplyTo,
  CustomerType,
} from '../../data/discountData';
import { menuItems, categories } from '../../data/posData';

interface DiscountFormData {
  name: string;
  type: DiscountType;
  description: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  // Percentage discount fields
  percentageValue: number;
  // Fixed amount discount fields
  fixedAmount: number;
  // Item-level discount fields
  selectedItemIds: string[];
  itemDiscountValueType: ItemDiscountValueType;
  itemDiscountValue: number;
  // Category discount fields
  categoryId: string;
  categoryDiscountValueType: ItemDiscountValueType;
  categoryDiscountValue: number;
  // BOGO discount fields
  bogoBuyQuantity: number;
  bogoGetQuantity: number;
  bogoApplyTo: BOGOApplyTo;
  bogoSelectedItemId: string;
  bogoCategoryId: string;
  bogoDiscountPercentage: number;
  // Happy Hour discount fields
  happyHourStartTime: string;
  happyHourEndTime: string;
  happyHourValueType: ItemDiscountValueType;
  happyHourValue: number;
  // Promo Code discount fields
  promoCode: string;
  promoCodeValueType: ItemDiscountValueType;
  promoCodeValue: number;
  // Staff/Loyalty discount fields
  staffLoyaltyCustomerType: CustomerType;
  staffLoyaltyValueType: ItemDiscountValueType;
  staffLoyaltyValue: number;
}

interface FormErrors {
  name?: string;
  startDate?: string;
  endDate?: string;
  percentageValue?: string;
  fixedAmount?: string;
  selectedItemIds?: string;
  itemDiscountValue?: string;
  categoryId?: string;
  categoryDiscountValue?: string;
  bogoBuyQuantity?: string;
  bogoGetQuantity?: string;
  bogoSelectedItemId?: string;
  bogoCategoryId?: string;
  bogoDiscountPercentage?: string;
  happyHourStartTime?: string;
  happyHourEndTime?: string;
  happyHourValue?: string;
  promoCode?: string;
  promoCodeValue?: string;
  staffLoyaltyValue?: string;
}

const initialFormData: DiscountFormData = {
  name: '',
  type: 'percentage',
  description: '',
  startDate: '',
  endDate: '',
  isActive: true,
  // Percentage discount
  percentageValue: 0,
  // Fixed amount discount
  fixedAmount: 0,
  // Item-level discount
  selectedItemIds: [],
  itemDiscountValueType: 'percentage',
  itemDiscountValue: 0,
  // Category discount
  categoryId: '',
  categoryDiscountValueType: 'percentage',
  categoryDiscountValue: 0,
  // BOGO discount
  bogoBuyQuantity: 1,
  bogoGetQuantity: 1,
  bogoApplyTo: 'item',
  bogoSelectedItemId: '',
  bogoCategoryId: '',
  bogoDiscountPercentage: 100,
  // Happy Hour discount
  happyHourStartTime: '',
  happyHourEndTime: '',
  happyHourValueType: 'percentage',
  happyHourValue: 0,
  // Promo Code discount
  promoCode: '',
  promoCodeValueType: 'percentage',
  promoCodeValue: 0,
  // Staff/Loyalty discount
  staffLoyaltyCustomerType: 'staff',
  staffLoyaltyValueType: 'percentage',
  staffLoyaltyValue: 0,
};

const AddEditDiscount = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id, type: typeParam } = useParams<{ id?: string; type?: string }>();
  const isEditMode = Boolean(id);

  const sectionCardSx = {
    p: 2,
    backgroundColor: 'grey.50',
    borderRadius: 1.5,
    border: '1px solid',
    borderColor: 'divider',
  };

  const toDateValue = (value: string) => (value ? new Date(`${value}T00:00:00`) : null);
  const toDateString = (value: Date | null) => (value ? format(value, 'yyyy-MM-dd') : '');

  // Support pre-selected type from navigation state (when adding from a category)
  const preselectedType = (location.state as { preselectedType?: DiscountType })?.preselectedType;
  const preselectedTypeFromUrl = discountTypes.find((type) => type.value === typeParam)?.value as
    | DiscountType
    | undefined;

  const [formData, setFormData] = useState<DiscountFormData>({
    ...initialFormData,
    ...(preselectedTypeFromUrl && !isEditMode
      ? { type: preselectedTypeFromUrl }
      : preselectedType && !isEditMode
        ? { type: preselectedType }
        : {}),
  });
  const [errors, setErrors] = useState<FormErrors>({});

  // Filter out 'all' category since it's not a real category
  const availableCategories = categories.filter((cat) => cat.id !== 'all');

  useEffect(() => {
    if (isEditMode && id) {
      const existingDiscount = mockDiscounts.find((d) => d.id === id);
      if (existingDiscount) {
        setFormData({
          name: existingDiscount.name,
          type: existingDiscount.type,
          description: existingDiscount.description || '',
          startDate: existingDiscount.startDate,
          endDate: existingDiscount.endDate,
          isActive: existingDiscount.isActive,
          // Percentage discount
          percentageValue: existingDiscount.percentageConfig?.percentageValue || 0,
          // Fixed amount discount
          fixedAmount: existingDiscount.fixedAmountConfig?.fixedAmount || 0,
          // Item-level discount
          selectedItemIds: existingDiscount.itemLevelConfig?.selectedItemIds || [],
          itemDiscountValueType: existingDiscount.itemLevelConfig?.valueType || 'percentage',
          itemDiscountValue: existingDiscount.itemLevelConfig?.value || 0,
          // Category discount
          categoryId: existingDiscount.categoryConfig?.categoryId || '',
          categoryDiscountValueType: existingDiscount.categoryConfig?.valueType || 'percentage',
          categoryDiscountValue: existingDiscount.categoryConfig?.value || 0,
          // BOGO discount
          bogoBuyQuantity: existingDiscount.bogoConfig?.buyQuantity || 1,
          bogoGetQuantity: existingDiscount.bogoConfig?.getQuantity || 1,
          bogoApplyTo: existingDiscount.bogoConfig?.applyTo || 'item',
          bogoSelectedItemId: existingDiscount.bogoConfig?.selectedItemId || '',
          bogoCategoryId: existingDiscount.bogoConfig?.categoryId || '',
          bogoDiscountPercentage: existingDiscount.bogoConfig?.discountPercentage || 100,
          // Happy Hour discount
          happyHourStartTime: existingDiscount.happyHourConfig?.startTime || '',
          happyHourEndTime: existingDiscount.happyHourConfig?.endTime || '',
          happyHourValueType: existingDiscount.happyHourConfig?.valueType || 'percentage',
          happyHourValue: existingDiscount.happyHourConfig?.value || 0,
          // Promo Code discount
          promoCode: existingDiscount.promoCodeConfig?.promoCode || '',
          promoCodeValueType: existingDiscount.promoCodeConfig?.valueType || 'percentage',
          promoCodeValue: existingDiscount.promoCodeConfig?.value || 0,
          // Staff/Loyalty discount
          staffLoyaltyCustomerType: existingDiscount.staffLoyaltyConfig?.customerType || 'staff',
          staffLoyaltyValueType: existingDiscount.staffLoyaltyConfig?.valueType || 'percentage',
          staffLoyaltyValue: existingDiscount.staffLoyaltyConfig?.value || 0,
        });
      }
    }
  }, [id, isEditMode]);

  useEffect(() => {
    if (!isEditMode && preselectedTypeFromUrl && formData.type !== preselectedTypeFromUrl) {
      setFormData((prev) => ({ ...prev, type: preselectedTypeFromUrl }));
    }
  }, [formData.type, isEditMode, preselectedTypeFromUrl]);

  const handleChange = <K extends keyof DiscountFormData>(
    field: K,
    value: DiscountFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleItemToggle = (itemId: string) => {
    setFormData((prev) => {
      const isSelected = prev.selectedItemIds.includes(itemId);
      const newSelectedIds = isSelected
        ? prev.selectedItemIds.filter((id) => id !== itemId)
        : [...prev.selectedItemIds, itemId];
      return { ...prev, selectedItemIds: newSelectedIds };
    });
    if (errors.selectedItemIds) {
      setErrors((prev) => ({ ...prev, selectedItemIds: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Common validations
    if (!formData.name.trim()) {
      newErrors.name = 'Discount name is required';
    }

    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    }

    if (!formData.endDate) {
      newErrors.endDate = 'End date is required';
    }

    if (formData.startDate && formData.endDate && formData.startDate > formData.endDate) {
      newErrors.endDate = 'End date must be after start date';
    }

    // Type-specific validations
    if (formData.type === 'percentage') {
      if (formData.percentageValue < 0 || formData.percentageValue > 100) {
        newErrors.percentageValue = 'Percentage must be between 0 and 100';
      }
      if (!formData.percentageValue) {
        newErrors.percentageValue = 'Percentage value is required';
      }
    }

    if (formData.type === 'fixed_amount') {
      if (formData.fixedAmount <= 0) {
        newErrors.fixedAmount = 'Amount must be greater than 0';
      }
    }

    if (formData.type === 'item_level') {
      if (formData.selectedItemIds.length === 0) {
        newErrors.selectedItemIds = 'Please select at least one item';
      }
      if (formData.itemDiscountValueType === 'percentage') {
        if (formData.itemDiscountValue < 0 || formData.itemDiscountValue > 100) {
          newErrors.itemDiscountValue = 'Percentage must be between 0 and 100';
        }
      } else {
        if (formData.itemDiscountValue <= 0) {
          newErrors.itemDiscountValue = 'Amount must be greater than 0';
        }
      }
      if (!formData.itemDiscountValue) {
        newErrors.itemDiscountValue = 'Discount value is required';
      }
    }

    if (formData.type === 'category') {
      if (!formData.categoryId) {
        newErrors.categoryId = 'Please select a category';
      }
      if (formData.categoryDiscountValueType === 'percentage') {
        if (formData.categoryDiscountValue < 0 || formData.categoryDiscountValue > 100) {
          newErrors.categoryDiscountValue = 'Percentage must be between 0 and 100';
        }
      } else {
        if (formData.categoryDiscountValue <= 0) {
          newErrors.categoryDiscountValue = 'Amount must be greater than 0';
        }
      }
      if (!formData.categoryDiscountValue) {
        newErrors.categoryDiscountValue = 'Discount value is required';
      }
    }

    if (formData.type === 'bogo') {
      if (formData.bogoBuyQuantity < 1) {
        newErrors.bogoBuyQuantity = 'Buy quantity must be at least 1';
      }
      if (formData.bogoGetQuantity < 1) {
        newErrors.bogoGetQuantity = 'Get quantity must be at least 1';
      }
      if (formData.bogoApplyTo === 'item' && !formData.bogoSelectedItemId) {
        newErrors.bogoSelectedItemId = 'Please select an item';
      }
      if (formData.bogoApplyTo === 'category' && !formData.bogoCategoryId) {
        newErrors.bogoCategoryId = 'Please select a category';
      }
      if (formData.bogoDiscountPercentage < 0 || formData.bogoDiscountPercentage > 100) {
        newErrors.bogoDiscountPercentage = 'Discount must be between 0 and 100';
      }
    }

    if (formData.type === 'happy_hour') {
      if (!formData.happyHourStartTime) {
        newErrors.happyHourStartTime = 'Start time is required';
      }
      if (!formData.happyHourEndTime) {
        newErrors.happyHourEndTime = 'End time is required';
      }
      if (formData.happyHourStartTime && formData.happyHourEndTime && formData.happyHourStartTime >= formData.happyHourEndTime) {
        newErrors.happyHourEndTime = 'End time must be after start time';
      }
      if (formData.happyHourValueType === 'percentage') {
        if (formData.happyHourValue < 0 || formData.happyHourValue > 100) {
          newErrors.happyHourValue = 'Percentage must be between 0 and 100';
        }
      } else {
        if (formData.happyHourValue <= 0) {
          newErrors.happyHourValue = 'Amount must be greater than 0';
        }
      }
      if (!formData.happyHourValue) {
        newErrors.happyHourValue = 'Discount value is required';
      }
    }

    if (formData.type === 'promo_code') {
      if (!formData.promoCode.trim()) {
        newErrors.promoCode = 'Promo code is required';
      } else if (!/^[A-Z0-9]+$/i.test(formData.promoCode.trim())) {
        newErrors.promoCode = 'Promo code must contain only letters and numbers';
      }
      if (formData.promoCodeValueType === 'percentage') {
        if (formData.promoCodeValue < 0 || formData.promoCodeValue > 100) {
          newErrors.promoCodeValue = 'Percentage must be between 0 and 100';
        }
      } else {
        if (formData.promoCodeValue <= 0) {
          newErrors.promoCodeValue = 'Amount must be greater than 0';
        }
      }
      if (!formData.promoCodeValue) {
        newErrors.promoCodeValue = 'Discount value is required';
      }
    }

    if (formData.type === 'staff_loyalty') {
      if (formData.staffLoyaltyValueType === 'percentage') {
        if (formData.staffLoyaltyValue < 0 || formData.staffLoyaltyValue > 100) {
          newErrors.staffLoyaltyValue = 'Percentage must be between 0 and 100';
        }
      } else {
        if (formData.staffLoyaltyValue <= 0) {
          newErrors.staffLoyaltyValue = 'Amount must be greater than 0';
        }
      }
      if (!formData.staffLoyaltyValue) {
        newErrors.staffLoyaltyValue = 'Discount value is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    // Build the discount object based on type
    const discountData: Record<string, unknown> = {
      ...(isEditMode && { id }),
      name: formData.name,
      type: formData.type,
      description: formData.description,
      startDate: formData.startDate,
      endDate: formData.endDate,
      isActive: formData.isActive,
    };

    // Add type-specific configuration
    if (formData.type === 'percentage') {
      discountData.percentageConfig = {
        percentageValue: formData.percentageValue,
      };
    } else if (formData.type === 'fixed_amount') {
      discountData.fixedAmountConfig = {
        fixedAmount: formData.fixedAmount,
      };
    } else if (formData.type === 'item_level') {
      discountData.itemLevelConfig = {
        selectedItemIds: formData.selectedItemIds,
        valueType: formData.itemDiscountValueType,
        value: formData.itemDiscountValue,
      };
    } else if (formData.type === 'category') {
      discountData.categoryConfig = {
        categoryId: formData.categoryId,
        valueType: formData.categoryDiscountValueType,
        value: formData.categoryDiscountValue,
      };
    } else if (formData.type === 'bogo') {
      discountData.bogoConfig = {
        buyQuantity: formData.bogoBuyQuantity,
        getQuantity: formData.bogoGetQuantity,
        applyTo: formData.bogoApplyTo,
        ...(formData.bogoApplyTo === 'item' && { selectedItemId: formData.bogoSelectedItemId }),
        ...(formData.bogoApplyTo === 'category' && { categoryId: formData.bogoCategoryId }),
        discountPercentage: formData.bogoDiscountPercentage,
      };
    } else if (formData.type === 'happy_hour') {
      discountData.happyHourConfig = {
        startTime: formData.happyHourStartTime,
        endTime: formData.happyHourEndTime,
        valueType: formData.happyHourValueType,
        value: formData.happyHourValue,
      };
    } else if (formData.type === 'promo_code') {
      discountData.promoCodeConfig = {
        promoCode: formData.promoCode.toUpperCase().trim(),
        valueType: formData.promoCodeValueType,
        value: formData.promoCodeValue,
      };
    } else if (formData.type === 'staff_loyalty') {
      discountData.staffLoyaltyConfig = {
        customerType: formData.staffLoyaltyCustomerType,
        valueType: formData.staffLoyaltyValueType,
        value: formData.staffLoyaltyValue,
      };
    }

    console.log('Discount data:', discountData);
    navigate('/settings/discounts');
  };

  const renderPercentageSection = () => (
    <Box sx={sectionCardSx}>
      <Typography variant="subtitle2" gutterBottom fontWeight={600}>
        Percentage Discount Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        This discount will apply to the entire order subtotal.
      </Typography>
      <TextField
        label="Percentage Value"
        type="number"
        value={formData.percentageValue || ''}
        onChange={(e) => handleChange('percentageValue', Number(e.target.value))}
        error={Boolean(errors.percentageValue)}
        helperText={errors.percentageValue || 'Enter a value between 0 and 100'}
        size="small"
        fullWidth
        InputProps={{
          endAdornment: <InputAdornment position="end">%</InputAdornment>,
          inputProps: { min: 0, max: 100 },
        }}
        required
      />
    </Box>
  );

  const renderFixedAmountSection = () => (
    <Box sx={sectionCardSx}>
      <Typography variant="subtitle2" gutterBottom fontWeight={600}>
        Fixed Amount Discount Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        This amount will be subtracted from the order subtotal. The discount cannot exceed the subtotal.
      </Typography>
      <TextField
        label="Fixed Amount"
        type="number"
        value={formData.fixedAmount || ''}
        onChange={(e) => handleChange('fixedAmount', Number(e.target.value))}
        error={Boolean(errors.fixedAmount)}
        helperText={errors.fixedAmount || 'Enter an amount greater than 0'}
        size="small"
        fullWidth
        InputProps={{
          startAdornment: <InputAdornment position="start">$</InputAdornment>,
          inputProps: { min: 0.01, step: 0.01 },
        }}
        required
      />
    </Box>
  );

  const renderItemLevelSection = () => (
    <Box sx={sectionCardSx}>
      <Typography variant="subtitle2" gutterBottom fontWeight={600}>
        Item-Level Discount Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        This discount will apply only to the selected items.
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" fontWeight={500} sx={{ mb: 1 }}>
              Discount Type
            </Typography>
            <ToggleButtonGroup
              value={formData.itemDiscountValueType}
              exclusive
              onChange={(_, value) => {
                if (value) {
                  handleChange('itemDiscountValueType', value);
                  handleChange('itemDiscountValue', 0);
                }
              }}
              size="small"
            >
              <ToggleButton value="percentage">Percentage (%)</ToggleButton>
              <ToggleButton value="fixed">Fixed Amount ($)</ToggleButton>
            </ToggleButtonGroup>
          </Box>

          <TextField
            label={formData.itemDiscountValueType === 'percentage' ? 'Percentage Value' : 'Fixed Amount'}
            type="number"
            value={formData.itemDiscountValue || ''}
            onChange={(e) => handleChange('itemDiscountValue', Number(e.target.value))}
            error={Boolean(errors.itemDiscountValue)}
            helperText={
              errors.itemDiscountValue ||
              (formData.itemDiscountValueType === 'percentage'
                ? 'Enter a value between 0 and 100'
                : 'Enter an amount greater than 0')
            }
            size="small"
            fullWidth
            InputProps={{
              ...(formData.itemDiscountValueType === 'percentage'
                ? { endAdornment: <InputAdornment position="end">%</InputAdornment> }
                : { startAdornment: <InputAdornment position="start">$</InputAdornment> }),
              inputProps: { min: 0, ...(formData.itemDiscountValueType === 'percentage' ? { max: 100 } : { step: 0.01 }) },
            }}
            required
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="body2" fontWeight={500} sx={{ mb: 1 }}>
            Select Items ({formData.selectedItemIds.length} selected)
          </Typography>
          {errors.selectedItemIds && (
            <FormHelperText error sx={{ mb: 1 }}>
              {errors.selectedItemIds}
            </FormHelperText>
          )}

          {formData.selectedItemIds.length > 0 && (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 1 }}>
              {formData.selectedItemIds.map((itemId) => {
                const item = menuItems.find((m) => m.id === itemId);
                return (
                  <Chip
                    key={itemId}
                    label={item?.name || itemId}
                    size="small"
                    onDelete={() => handleItemToggle(itemId)}
                  />
                );
              })}
            </Box>
          )}

          <Paper
            variant="outlined"
            sx={{
              maxHeight: 200,
              overflow: 'auto',
              borderColor: errors.selectedItemIds ? 'error.main' : 'divider',
            }}
          >
            <List dense disablePadding>
              {menuItems.map((item) => (
                <ListItem key={item.id} disablePadding>
                  <ListItemButton onClick={() => handleItemToggle(item.id)} dense>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <Checkbox
                        edge="start"
                        checked={formData.selectedItemIds.includes(item.id)}
                        disableRipple
                        size="small"
                      />
                    </ListItemIcon>
                    <ListItemText
                      primary={item.name}
                      secondary={`$${item.price.toFixed(2)} - ${item.category}`}
                      primaryTypographyProps={{ variant: 'body2' }}
                      secondaryTypographyProps={{ variant: 'caption' }}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );

  const renderCategorySection = () => (
    <Box sx={sectionCardSx}>
      <Typography variant="subtitle2" gutterBottom fontWeight={600}>
        Category Discount Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        This discount will apply to all items in the selected category.
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <FormControl fullWidth error={Boolean(errors.categoryId)} sx={{ mb: 2 }}>
            <InputLabel>Select Category</InputLabel>
            <Select
              value={formData.categoryId}
              label="Select Category"
              size="small"
              onChange={(e) => handleChange('categoryId', e.target.value)}
            >
              {availableCategories.map((category) => (
                <MenuItem key={category.id} value={category.id}>
                  {category.name}
                </MenuItem>
              ))}
            </Select>
            {errors.categoryId && <FormHelperText>{errors.categoryId}</FormHelperText>}
          </FormControl>

          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" fontWeight={500} sx={{ mb: 1 }}>
              Discount Type
            </Typography>
            <ToggleButtonGroup
              value={formData.categoryDiscountValueType}
              exclusive
              onChange={(_, value) => {
                if (value) {
                  handleChange('categoryDiscountValueType', value);
                  handleChange('categoryDiscountValue', 0);
                }
              }}
              size="small"
            >
              <ToggleButton value="percentage">Percentage (%)</ToggleButton>
              <ToggleButton value="fixed">Fixed Amount ($)</ToggleButton>
            </ToggleButtonGroup>
          </Box>

          <TextField
            label={formData.categoryDiscountValueType === 'percentage' ? 'Percentage Value' : 'Fixed Amount'}
            type="number"
            value={formData.categoryDiscountValue || ''}
            onChange={(e) => handleChange('categoryDiscountValue', Number(e.target.value))}
            error={Boolean(errors.categoryDiscountValue)}
            helperText={
              errors.categoryDiscountValue ||
              (formData.categoryDiscountValueType === 'percentage'
                ? 'Enter a value between 0 and 100'
                : 'Enter an amount greater than 0')
            }
            size="small"
            fullWidth
            InputProps={{
              ...(formData.categoryDiscountValueType === 'percentage'
                ? { endAdornment: <InputAdornment position="end">%</InputAdornment> }
                : { startAdornment: <InputAdornment position="start">$</InputAdornment> }),
              inputProps: { min: 0, ...(formData.categoryDiscountValueType === 'percentage' ? { max: 100 } : { step: 0.01 }) },
            }}
            required
          />
        </Grid>

        <Grid item xs={12} md={6}>
          {formData.categoryId && (
            <Box>
              <Typography variant="body2" fontWeight={500} sx={{ mb: 1 }}>
                Items in "{availableCategories.find((c) => c.id === formData.categoryId)?.name}" category:
              </Typography>
              <Paper variant="outlined" sx={{ maxHeight: 200, overflow: 'auto', p: 1 }}>
                {menuItems
                  .filter((item) => item.category === formData.categoryId)
                  .map((item) => (
                    <Chip
                      key={item.id}
                      label={item.name}
                      size="small"
                      sx={{ m: 0.25 }}
                      variant="outlined"
                    />
                  ))}
                {menuItems.filter((item) => item.category === formData.categoryId).length === 0 && (
                  <Typography variant="body2" color="text.secondary">
                    No items in this category
                  </Typography>
                )}
              </Paper>
            </Box>
          )}
        </Grid>
      </Grid>
    </Box>
  );

  const renderBOGOSection = () => (
    <Box sx={sectionCardSx}>
      <Typography variant="subtitle2" gutterBottom fontWeight={600}>
        BOGO (Buy One Get One) Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Configure buy X get Y promotions. The cheapest eligible item will be discounted.
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={6}>
              <TextField
                label="Buy Quantity"
                type="number"
                value={formData.bogoBuyQuantity}
                onChange={(e) => handleChange('bogoBuyQuantity', Number(e.target.value))}
                error={Boolean(errors.bogoBuyQuantity)}
                helperText={errors.bogoBuyQuantity}
                InputProps={{ inputProps: { min: 1 } }}
                size="small"
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Get Quantity"
                type="number"
                value={formData.bogoGetQuantity}
                onChange={(e) => handleChange('bogoGetQuantity', Number(e.target.value))}
                error={Boolean(errors.bogoGetQuantity)}
                helperText={errors.bogoGetQuantity}
                InputProps={{ inputProps: { min: 1 } }}
                size="small"
                fullWidth
                required
              />
            </Grid>
          </Grid>

          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" fontWeight={500} sx={{ mb: 1 }}>
              Discount on "Get" Items
            </Typography>
            <TextField
              label="Discount Percentage"
              type="number"
              value={formData.bogoDiscountPercentage}
              onChange={(e) => handleChange('bogoDiscountPercentage', Number(e.target.value))}
              error={Boolean(errors.bogoDiscountPercentage)}
              helperText={errors.bogoDiscountPercentage || '100% = Free, or partial discount'}
              size="small"
              fullWidth
              InputProps={{
                endAdornment: <InputAdornment position="end">%</InputAdornment>,
                inputProps: { min: 0, max: 100 },
              }}
              required
            />
          </Box>

          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" fontWeight={500} sx={{ mb: 1 }}>
              Apply To
            </Typography>
            <RadioGroup
              value={formData.bogoApplyTo}
              onChange={(e) => {
                handleChange('bogoApplyTo', e.target.value as BOGOApplyTo);
                handleChange('bogoSelectedItemId', '');
                handleChange('bogoCategoryId', '');
              }}
            >
              <FormControlLabel value="item" control={<Radio size="small" />} label="Specific Item" />
              <FormControlLabel value="category" control={<Radio size="small" />} label="Entire Category" />
            </RadioGroup>
          </Box>
        </Grid>

        <Grid item xs={12} md={6}>
          {formData.bogoApplyTo === 'item' && (
            <FormControl fullWidth error={Boolean(errors.bogoSelectedItemId)}>
              <InputLabel>Select Item</InputLabel>
              <Select
                value={formData.bogoSelectedItemId}
                label="Select Item"
                size="small"
                onChange={(e) => handleChange('bogoSelectedItemId', e.target.value)}
              >
                {menuItems.map((item) => (
                  <MenuItem key={item.id} value={item.id}>
                    {item.name} - ${item.price.toFixed(2)}
                  </MenuItem>
                ))}
              </Select>
              {errors.bogoSelectedItemId && <FormHelperText>{errors.bogoSelectedItemId}</FormHelperText>}
            </FormControl>
          )}

          {formData.bogoApplyTo === 'category' && (
            <FormControl fullWidth error={Boolean(errors.bogoCategoryId)}>
              <InputLabel>Select Category</InputLabel>
              <Select
                value={formData.bogoCategoryId}
                label="Select Category"
                size="small"
                onChange={(e) => handleChange('bogoCategoryId', e.target.value)}
              >
                {availableCategories.map((category) => (
                  <MenuItem key={category.id} value={category.id}>
                    {category.name}
                  </MenuItem>
                ))}
              </Select>
              {errors.bogoCategoryId && <FormHelperText>{errors.bogoCategoryId}</FormHelperText>}
            </FormControl>
          )}

          {(formData.bogoSelectedItemId || formData.bogoCategoryId) && (
            <Box sx={{ mt: 2, p: 2, backgroundColor: 'primary.50', borderRadius: 1.5 }}>
              <Typography variant="body2" fontWeight={500}>
                Preview:
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Buy {formData.bogoBuyQuantity}{' '}
                {formData.bogoApplyTo === 'item'
                  ? menuItems.find((m) => m.id === formData.bogoSelectedItemId)?.name
                  : `${availableCategories.find((c) => c.id === formData.bogoCategoryId)?.name} items`}
                , get {formData.bogoGetQuantity}{' '}
                {formData.bogoDiscountPercentage === 100
                  ? 'FREE'
                  : `at ${formData.bogoDiscountPercentage}% off`}
              </Typography>
            </Box>
          )}
        </Grid>
      </Grid>
    </Box>
  );

  const renderHappyHourSection = () => (
    <Box sx={sectionCardSx}>
      <Typography variant="subtitle2" gutterBottom fontWeight={600}>
        Happy Hour Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        This discount is automatically active only during the specified time range each day.
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={6}>
              <TextField
                label="Start Time"
                type="time"
                value={formData.happyHourStartTime}
                onChange={(e) => handleChange('happyHourStartTime', e.target.value)}
                error={Boolean(errors.happyHourStartTime)}
                helperText={errors.happyHourStartTime}
                InputLabelProps={{ shrink: true }}
                size="small"
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="End Time"
                type="time"
                value={formData.happyHourEndTime}
                onChange={(e) => handleChange('happyHourEndTime', e.target.value)}
                error={Boolean(errors.happyHourEndTime)}
                helperText={errors.happyHourEndTime}
                InputLabelProps={{ shrink: true }}
                size="small"
                fullWidth
                required
              />
            </Grid>
          </Grid>

          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" fontWeight={500} sx={{ mb: 1 }}>
              Discount Type
            </Typography>
            <ToggleButtonGroup
              value={formData.happyHourValueType}
              exclusive
              onChange={(_, value) => {
                if (value) {
                  handleChange('happyHourValueType', value);
                  handleChange('happyHourValue', 0);
                }
              }}
              size="small"
            >
              <ToggleButton value="percentage">Percentage (%)</ToggleButton>
              <ToggleButton value="fixed">Fixed Amount ($)</ToggleButton>
            </ToggleButtonGroup>
          </Box>

          <TextField
            label={formData.happyHourValueType === 'percentage' ? 'Percentage Value' : 'Fixed Amount'}
            type="number"
            value={formData.happyHourValue || ''}
            onChange={(e) => handleChange('happyHourValue', Number(e.target.value))}
            error={Boolean(errors.happyHourValue)}
            helperText={
              errors.happyHourValue ||
              (formData.happyHourValueType === 'percentage'
                ? 'Enter a value between 0 and 100'
                : 'Enter an amount greater than 0')
            }
            size="small"
            fullWidth
            InputProps={{
              ...(formData.happyHourValueType === 'percentage'
                ? { endAdornment: <InputAdornment position="end">%</InputAdornment> }
                : { startAdornment: <InputAdornment position="start">$</InputAdornment> }),
              inputProps: { min: 0, ...(formData.happyHourValueType === 'percentage' ? { max: 100 } : { step: 0.01 }) },
            }}
            required
          />
        </Grid>

        <Grid item xs={12} md={6}>
          {formData.happyHourStartTime && formData.happyHourEndTime && (
            <Box sx={{ p: 2, backgroundColor: 'primary.50', borderRadius: 1.5 }}>
              <Typography variant="body2" fontWeight={500}>
                Preview:
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {formData.happyHourValueType === 'percentage'
                  ? `${formData.happyHourValue || 0}% off`
                  : `$${(formData.happyHourValue || 0).toFixed(2)} off`}{' '}
                from {formData.happyHourStartTime} to {formData.happyHourEndTime} daily
              </Typography>
            </Box>
          )}
        </Grid>
      </Grid>
    </Box>
  );

  const renderPromoCodeSection = () => (
    <Box sx={sectionCardSx}>
      <Typography variant="subtitle2" gutterBottom fontWeight={600}>
        Promo Code Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Customers must enter this promo code at checkout to receive the discount.
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <TextField
            label="Promo Code"
            value={formData.promoCode}
            onChange={(e) => handleChange('promoCode', e.target.value.toUpperCase())}
            error={Boolean(errors.promoCode)}
            helperText={errors.promoCode || 'Letters and numbers only (auto-capitalized)'}
            placeholder="e.g., SAVE20"
            size="small"
            fullWidth
            sx={{ mb: 2 }}
            required
          />

          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" fontWeight={500} sx={{ mb: 1 }}>
              Discount Type
            </Typography>
            <ToggleButtonGroup
              value={formData.promoCodeValueType}
              exclusive
              onChange={(_, value) => {
                if (value) {
                  handleChange('promoCodeValueType', value);
                  handleChange('promoCodeValue', 0);
                }
              }}
              size="small"
            >
              <ToggleButton value="percentage">Percentage (%)</ToggleButton>
              <ToggleButton value="fixed">Fixed Amount ($)</ToggleButton>
            </ToggleButtonGroup>
          </Box>

          <TextField
            label={formData.promoCodeValueType === 'percentage' ? 'Percentage Value' : 'Fixed Amount'}
            type="number"
            value={formData.promoCodeValue || ''}
            onChange={(e) => handleChange('promoCodeValue', Number(e.target.value))}
            error={Boolean(errors.promoCodeValue)}
            helperText={
              errors.promoCodeValue ||
              (formData.promoCodeValueType === 'percentage'
                ? 'Enter a value between 0 and 100'
                : 'Enter an amount greater than 0')
            }
            size="small"
            fullWidth
            InputProps={{
              ...(formData.promoCodeValueType === 'percentage'
                ? { endAdornment: <InputAdornment position="end">%</InputAdornment> }
                : { startAdornment: <InputAdornment position="start">$</InputAdornment> }),
              inputProps: { min: 0, ...(formData.promoCodeValueType === 'percentage' ? { max: 100 } : { step: 0.01 }) },
            }}
            required
          />
        </Grid>

        <Grid item xs={12} md={6}>
          {formData.promoCode && (
            <Box sx={{ p: 2, backgroundColor: 'primary.50', borderRadius: 1.5 }}>
              <Typography variant="body2" fontWeight={500}>
                Preview:
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Use code <strong>{formData.promoCode.toUpperCase()}</strong> for{' '}
                {formData.promoCodeValueType === 'percentage'
                  ? `${formData.promoCodeValue || 0}% off`
                  : `$${(formData.promoCodeValue || 0).toFixed(2)} off`}
              </Typography>
            </Box>
          )}
        </Grid>
      </Grid>
    </Box>
  );

  const renderStaffLoyaltySection = () => (
    <Box sx={sectionCardSx}>
      <Typography variant="subtitle2" gutterBottom fontWeight={600}>
        Staff / Loyalty Discount Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        This discount is automatically applied when the customer type is selected at checkout.
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" fontWeight={500} sx={{ mb: 1 }}>
              Customer Type
            </Typography>
            <RadioGroup
              value={formData.staffLoyaltyCustomerType}
              onChange={(e) => handleChange('staffLoyaltyCustomerType', e.target.value as CustomerType)}
            >
              <FormControlLabel value="staff" control={<Radio size="small" />} label="Staff Member" />
              <FormControlLabel value="loyalty" control={<Radio size="small" />} label="Loyalty Member" />
            </RadioGroup>
          </Box>

          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" fontWeight={500} sx={{ mb: 1 }}>
              Discount Type
            </Typography>
            <ToggleButtonGroup
              value={formData.staffLoyaltyValueType}
              exclusive
              onChange={(_, value) => {
                if (value) {
                  handleChange('staffLoyaltyValueType', value);
                  handleChange('staffLoyaltyValue', 0);
                }
              }}
              size="small"
            >
              <ToggleButton value="percentage">Percentage (%)</ToggleButton>
              <ToggleButton value="fixed">Fixed Amount ($)</ToggleButton>
            </ToggleButtonGroup>
          </Box>

          <TextField
            label={formData.staffLoyaltyValueType === 'percentage' ? 'Percentage Value' : 'Fixed Amount'}
            type="number"
            value={formData.staffLoyaltyValue || ''}
            onChange={(e) => handleChange('staffLoyaltyValue', Number(e.target.value))}
            error={Boolean(errors.staffLoyaltyValue)}
            helperText={
              errors.staffLoyaltyValue ||
              (formData.staffLoyaltyValueType === 'percentage'
                ? 'Enter a value between 0 and 100'
                : 'Enter an amount greater than 0')
            }
            size="small"
            fullWidth
            InputProps={{
              ...(formData.staffLoyaltyValueType === 'percentage'
                ? { endAdornment: <InputAdornment position="end">%</InputAdornment> }
                : { startAdornment: <InputAdornment position="start">$</InputAdornment> }),
              inputProps: { min: 0, ...(formData.staffLoyaltyValueType === 'percentage' ? { max: 100 } : { step: 0.01 }) },
            }}
            required
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <Box sx={{ p: 2, backgroundColor: 'primary.50', borderRadius: 1.5 }}>
            <Typography variant="body2" fontWeight={500}>
              Preview:
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {formData.staffLoyaltyCustomerType === 'staff' ? 'Staff members' : 'Loyalty members'} get{' '}
              {formData.staffLoyaltyValueType === 'percentage'
                ? `${formData.staffLoyaltyValue || 0}% off`
                : `$${(formData.staffLoyaltyValue || 0).toFixed(2)} off`}
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );

  const renderDynamicSection = () => {
    switch (formData.type) {
      case 'percentage':
        return renderPercentageSection();
      case 'fixed_amount':
        return renderFixedAmountSection();
      case 'item_level':
        return renderItemLevelSection();
      case 'category':
        return renderCategorySection();
      case 'bogo':
        return renderBOGOSection();
      case 'happy_hour':
        return renderHappyHourSection();
      case 'promo_code':
        return renderPromoCodeSection();
      case 'staff_loyalty':
        return renderStaffLoyaltySection();
      case 'buy_x_get_y':
        return (
          <Box sx={sectionCardSx}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Buy X Get Y Settings
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Configure buy X get Y options here (to be implemented)
            </Typography>
          </Box>
        );
      case 'bundle':
        return (
          <Box sx={sectionCardSx}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Bundle Deal Settings
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Configure bundle deal options here (to be implemented)
            </Typography>
          </Box>
        );
      default:
        return null;
    }
  };

  return (
    <Box sx={{ px: { xs: 2, sm: 3 }, pb: 6 }}>
      <Box sx={{ maxWidth: 1100, mx: 'auto' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <IconButton onClick={() => navigate('/settings/discounts')} sx={{ mr: 1 }}>
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h4" fontWeight={700}>
            {`${isEditMode ? 'Edit' : 'Add'} ${
              discountTypes.find((type) => type.value === formData.type)?.label ?? 'Discount'
            } Discount`}
          </Typography>
        </Box>

        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <Paper
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 2,
              '& .MuiOutlinedInput-root:not(.MuiInputBase-multiline)': {
                height: 42,
                borderRadius: 1.5,
              },
              '& .MuiOutlinedInput-input': { py: 1, fontSize: '0.95rem' },
              '& .MuiSelect-select': { py: 1, display: 'flex', alignItems: 'center' },
              '& .MuiInputLabel-root': { fontSize: '0.85rem' },
              '& .MuiFormHelperText-root': { mt: 0.5 },
            }}
          >
            <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
                Basic Details
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Discount Name"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    error={Boolean(errors.name)}
                    helperText={errors.name}
                    required
                  />
                </Grid>

                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <InputLabel>Discount Type</InputLabel>
                    <Select
                      value={formData.type}
                      label="Discount Type"
                      disabled
                      size="small"
                      renderValue={(value) =>
                        discountTypes.find((type) => type.value === value)?.label ?? value
                      }
                    >
                      {discountTypes.map((type) => (
                        <MenuItem key={type.value} value={type.value}>
                          {type.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Description"
                    value={formData.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    multiline
                    rows={2}
                    placeholder="Optional description for this discount"
                  />
                </Grid>
              </Grid>

              <Divider sx={{ my: 2 }} />

              <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
                Validity
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <DatePicker
                    label="Start Date"
                    value={toDateValue(formData.startDate)}
                    onChange={(value) => handleChange('startDate', toDateString(value))}
                    format="MMM dd, yyyy"
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        size: 'small',
                        error: Boolean(errors.startDate),
                        helperText: errors.startDate,
                        required: true,
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12} md={4}>
                  <DatePicker
                    label="End Date"
                    value={toDateValue(formData.endDate)}
                    onChange={(value) => handleChange('endDate', toDateString(value))}
                    format="MMM dd, yyyy"
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        size: 'small',
                        error: Boolean(errors.endDate),
                        helperText: errors.endDate,
                        required: true,
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12} md={4}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      height: 42,
                      px: 1.5,
                      border: '1px solid',
                      borderColor: 'divider',
                      borderRadius: 1.5,
                    }}
                  >
                    <FormControlLabel
                      sx={{ m: 0 }}
                      control={
                        <Switch
                          checked={formData.isActive}
                          onChange={(e) => handleChange('isActive', e.target.checked)}
                          color="success"
                          size="small"
                        />
                      }
                      label={formData.isActive ? 'Active' : 'Inactive'}
                    />
                  </Box>
                </Grid>
              </Grid>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
                Type-Specific Settings
              </Typography>
              {renderDynamicSection()}
            </Grid>
          </Grid>

            <Box
              sx={{
                display: 'flex',
                gap: 2,
                mt: 3,
                justifyContent: 'flex-end',
                position: 'sticky',
                bottom: 0,
                pt: 2,
                pb: 1,
                bgcolor: 'background.paper',
                borderTop: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Button variant="outlined" onClick={() => navigate('/settings/discounts')}>
                Cancel
              </Button>
              <Button variant="contained" onClick={handleSubmit}>
                {isEditMode ? 'Update Discount' : 'Create Discount'}
              </Button>
            </Box>
          </Paper>
        </LocalizationProvider>
      </Box>
    </Box>
  );
};

export default AddEditDiscount;
