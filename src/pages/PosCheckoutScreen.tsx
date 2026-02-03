import { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  IconButton,
  TextField,
  ToggleButtonGroup,
  ToggleButton,
  Divider,
  InputAdornment,
  Chip,
} from '@mui/material';
import {
  ArrowBack,
  Add as AddIcon,
  Remove as RemoveIcon,
  Delete as DeleteIcon,
  CreditCard,
  Money,
  Backspace,
  LocalOffer as PromoIcon,
  Check as CheckIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { mockDiscounts } from '../data/discountData';

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

const PosCheckoutScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const initialItems = (location.state as { items?: OrderItem[] })?.items || [];

  const [items, setItems] = useState<OrderItem[]>(initialItems);
  const [discount, setDiscount] = useState<string>('0');
  const [paidAmount, setPaidAmount] = useState<string>('0');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card'>('cash');
  const [promoCode, setPromoCode] = useState<string>('');
  const [appliedPromo, setAppliedPromo] = useState<{
    code: string;
    discountValue: number;
    discountType: 'percentage' | 'fixed';
    originalValue: number;
  } | null>(null);
  const [promoError, setPromoError] = useState<string>('');

  // Calculations
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const manualDiscountValue = parseFloat(discount) || 0;
  const promoDiscountValue = appliedPromo
    ? appliedPromo.discountType === 'percentage'
      ? (subtotal * appliedPromo.originalValue) / 100
      : appliedPromo.originalValue
    : 0;
  const totalDiscount = manualDiscountValue + promoDiscountValue;
  const netTotal = Math.max(0, subtotal - totalDiscount);
  const paidValue = parseFloat(paidAmount) || 0;
  const balance = paidValue - netTotal;

  // Apply promo code handler
  const handleApplyPromoCode = () => {
    if (!promoCode.trim()) {
      setPromoError('Please enter a promo code');
      return;
    }

    const normalizedCode = promoCode.toUpperCase().trim();

    // Find matching active promo code discount
    const promoDiscount = mockDiscounts.find(
      (d) =>
        d.type === 'promo_code' &&
        d.isActive &&
        d.promoCodeConfig?.promoCode.toUpperCase() === normalizedCode
    );

    if (!promoDiscount || !promoDiscount.promoCodeConfig) {
      setPromoError('Invalid promo code');
      return;
    }

    // Check date validity
    const today = new Date().toISOString().split('T')[0];
    if (promoDiscount.startDate > today || promoDiscount.endDate < today) {
      setPromoError('This promo code has expired');
      return;
    }

    const config = promoDiscount.promoCodeConfig;
    setAppliedPromo({
      code: config.promoCode,
      discountValue: config.valueType === 'percentage'
        ? (subtotal * config.value) / 100
        : config.value,
      discountType: config.valueType,
      originalValue: config.value,
    });
    setPromoError('');
    setPromoCode('');
  };

  // Remove promo code handler
  const handleRemovePromoCode = () => {
    setAppliedPromo(null);
    setPromoError('');
  };

  // Item handlers
  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setItems(items.map(item => {
      if (item.id === itemId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const handleRemoveItem = (itemId: string) => {
    setItems(items.filter(item => item.id !== itemId));
  };

  // Keypad handlers
  const handleKeypadPress = (key: string) => {
    setPaidAmount(prev => {
      if (prev === '0') {
        return key === '.' ? '0.' : key;
      }
      if (key === '.' && prev.includes('.')) {
        return prev;
      }
      return prev + key;
    });
  };

  const handleBackspace = () => {
    setPaidAmount(prev => {
      if (prev.length <= 1) return '0';
      return prev.slice(0, -1);
    });
  };

  const handleClear = () => {
    setPaidAmount('0');
  };

  const handleExactAmount = () => {
    setPaidAmount(netTotal.toFixed(2));
  };

  // Validation
  const hasItems = items.length > 0;
  const hasPaymentMethod = paymentMethod !== null;
  const hasSufficientPayment = paymentMethod === 'card' || paidValue >= netTotal;
  const canCompletePayment = hasItems && hasPaymentMethod && hasSufficientPayment;

  // Generate Order ID
  const generateOrderId = () => {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `GRO-${timestamp}-${random}`;
  };

  // Handle payment completion
  const handleCompletePayment = () => {
    const orderId = generateOrderId();
    const orderDateTime = new Date();

    // Order data to save/pass to receipt
    const orderData = {
      orderId,
      dateTime: orderDateTime.toISOString(),
      items,
      subtotal,
      discount: manualDiscountValue,
      promoCode: appliedPromo?.code || null,
      promoDiscount: promoDiscountValue,
      totalDiscount,
      netTotal,
      paidAmount: paymentMethod === 'card' ? netTotal : paidValue,
      change: paymentMethod === 'card' ? 0 : Math.max(0, balance),
      paymentMethod,
    };

    // Navigate to receipt screen with order data
    navigate('/receipt', { state: { orderData } });
  };

  // Navigate back to Order Details preserving current items
  const handleBackToOrders = () => {
    navigate('/order/new/cashier', { state: { items } });
  };

  return (
    <Box sx={{ height: 'calc(100vh - 32px)', display: 'flex', flexDirection: 'column' }}>
      {/* Top App Bar */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          mb: 2,
          px: 1,
          py: 1,
        }}
      >
        <Button
          startIcon={<ArrowBack />}
          onClick={handleBackToOrders}
          sx={{
            position: 'absolute',
            left: 8,
            fontWeight: 600,
          }}
        >
          Back to Orders
        </Button>
        <Typography variant="h4" fontWeight={700}>
          Checkout
        </Typography>
      </Box>

      {/* Three Column Layout */}
      <Box sx={{ display: 'flex', gap: 2, flex: 1, overflow: 'hidden', px: 1 }}>
        {/* Left Column - Items Panel */}
        <Paper
          elevation={3}
          sx={{
            width: '38%',
            display: 'flex',
            flexDirection: 'column',
            p: 2,
            overflow: 'hidden',
          }}
        >
          <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
            Order Items
          </Typography>

          <Box
            sx={{
              flex: 1,
              overflow: 'auto',
              '&::-webkit-scrollbar': { width: '6px' },
              '&::-webkit-scrollbar-track': { background: '#f1f1f1', borderRadius: '10px' },
              '&::-webkit-scrollbar-thumb': { background: '#888', borderRadius: '10px' },
            }}
          >
            {items.length === 0 ? (
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <Typography color="text.secondary">No items in order</Typography>
              </Box>
            ) : (
              items.map((item) => (
                <Box
                  key={item.id}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    py: 1.5,
                    px: 1,
                    mb: 1,
                    bgcolor: 'background.default',
                    borderRadius: 1,
                  }}
                >
                  {/* Item Info */}
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography fontWeight={600} fontSize="0.9rem" noWrap>
                      {item.name}
                    </Typography>
                    <Typography color="text.secondary" fontSize="0.8rem">
                      ${item.price.toFixed(2)} each
                    </Typography>
                  </Box>

                  {/* Quantity Controls */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mx: 1 }}>
                    <IconButton
                      size="small"
                      onClick={() => handleUpdateQuantity(item.id, -1)}
                      disabled={item.quantity <= 1}
                      sx={{ p: 0.5, border: '1px solid', borderColor: 'divider' }}
                    >
                      <RemoveIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                    <Typography
                      sx={{
                        minWidth: 32,
                        textAlign: 'center',
                        fontWeight: 700,
                        fontSize: '0.9rem',
                      }}
                    >
                      {item.quantity}
                    </Typography>
                    <IconButton
                      size="small"
                      onClick={() => handleUpdateQuantity(item.id, 1)}
                      sx={{ p: 0.5, border: '1px solid', borderColor: 'divider' }}
                    >
                      <AddIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                  </Box>

                  {/* Subtotal */}
                  <Typography
                    fontWeight={700}
                    color="primary"
                    sx={{ minWidth: 70, textAlign: 'right' }}
                  >
                    ${(item.price * item.quantity).toFixed(2)}
                  </Typography>

                  {/* Remove Button */}
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => handleRemoveItem(item.id)}
                    sx={{ ml: 1 }}
                  >
                    <DeleteIcon sx={{ fontSize: 18 }} />
                  </IconButton>
                </Box>
              ))
            )}
          </Box>
        </Paper>

        {/* Middle Column - Bill Summary */}
        <Paper
          elevation={3}
          sx={{
            width: '30%',
            display: 'flex',
            flexDirection: 'column',
            p: 2,
          }}
        >
          <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
            Bill Summary
          </Typography>

          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            {/* Subtotal */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography fontSize="1rem">Subtotal</Typography>
              <Typography fontSize="1rem" fontWeight={600}>
                ${subtotal.toFixed(2)}
              </Typography>
            </Box>

            {/* Discount */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography fontSize="1rem">Discount</Typography>
              <TextField
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
                size="small"
                type="number"
                inputProps={{ min: 0, step: 0.01, style: { textAlign: 'right' } }}
                sx={{ width: 100 }}
                InputProps={{
                  startAdornment: <Typography sx={{ mr: 0.5 }}>$</Typography>,
                }}
              />
            </Box>

            {/* Promo Code Section */}
            <Box sx={{ mb: 2 }}>
              {appliedPromo ? (
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    bgcolor: 'success.light',
                    p: 1.5,
                    borderRadius: 1,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CheckIcon sx={{ color: 'success.dark', fontSize: 18 }} />
                    <Box>
                      <Typography fontSize="0.85rem" fontWeight={600} color="success.dark">
                        Promo: {appliedPromo.code}
                      </Typography>
                      <Typography fontSize="0.75rem" color="success.dark">
                        {appliedPromo.discountType === 'percentage'
                          ? `${appliedPromo.originalValue}% off`
                          : `$${appliedPromo.originalValue.toFixed(2)} off`}
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography fontWeight={700} color="success.dark">
                      -${promoDiscountValue.toFixed(2)}
                    </Typography>
                    <IconButton
                      size="small"
                      onClick={handleRemovePromoCode}
                      sx={{ color: 'success.dark' }}
                    >
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
              ) : (
                <Box>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <TextField
                      value={promoCode}
                      onChange={(e) => {
                        setPromoCode(e.target.value.toUpperCase());
                        setPromoError('');
                      }}
                      placeholder="Enter promo code"
                      size="small"
                      error={Boolean(promoError)}
                      sx={{ flex: 1 }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <PromoIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                          </InputAdornment>
                        ),
                      }}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          handleApplyPromoCode();
                        }
                      }}
                    />
                    <Button
                      variant="outlined"
                      onClick={handleApplyPromoCode}
                      sx={{ minWidth: 70 }}
                    >
                      Apply
                    </Button>
                  </Box>
                  {promoError && (
                    <Typography color="error" fontSize="0.75rem" sx={{ mt: 0.5 }}>
                      {promoError}
                    </Typography>
                  )}
                </Box>
              )}
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* Net Total - Emphasized */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                bgcolor: 'primary.main',
                color: 'white',
                p: 2,
                borderRadius: 2,
                mb: 2,
              }}
            >
              <Typography variant="h6" fontWeight={800}>
                NET TOTAL
              </Typography>
              <Typography variant="h5" fontWeight={800}>
                ${netTotal.toFixed(2)}
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* Paid Amount */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography fontSize="1rem">Paid Amount</Typography>
              <Typography fontSize="1.1rem" fontWeight={700} color="success.main">
                ${paidValue.toFixed(2)}
              </Typography>
            </Box>

            {/* Balance / Change */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                bgcolor: balance >= 0 ? 'success.light' : 'error.light',
                p: 1.5,
                borderRadius: 1,
              }}
            >
              <Typography fontWeight={600}>
                {balance >= 0 ? 'Change' : 'Balance Due'}
              </Typography>
              <Typography
                variant="h6"
                fontWeight={700}
                color={balance >= 0 ? 'success.dark' : 'error.dark'}
              >
                ${Math.abs(balance).toFixed(2)}
              </Typography>
            </Box>
          </Box>

          {/* Complete Payment Button */}
          <Button
            variant="contained"
            size="large"
            fullWidth
            disabled={!canCompletePayment}
            onClick={handleCompletePayment}
            sx={{
              mt: 2,
              py: 1.5,
              fontSize: '1rem',
              fontWeight: 700,
            }}
          >
            Complete Payment
          </Button>
        </Paper>

        {/* Right Column - Payment Panel */}
        <Paper
          elevation={3}
          sx={{
            width: '32%',
            display: 'flex',
            flexDirection: 'column',
            p: 2,
          }}
        >
          <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
            Payment
          </Typography>

          {/* Payment Method Selector */}
          <ToggleButtonGroup
            value={paymentMethod}
            exclusive
            onChange={(_, value) => value && setPaymentMethod(value)}
            fullWidth
            sx={{ mb: 3 }}
          >
            <ToggleButton value="cash" sx={{ py: 1.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Money />
                <Typography fontWeight={600}>Cash</Typography>
              </Box>
            </ToggleButton>
            <ToggleButton value="card" sx={{ py: 1.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CreditCard />
                <Typography fontWeight={600}>Card</Typography>
              </Box>
            </ToggleButton>
          </ToggleButtonGroup>

          {/* Paid Amount Display */}
          <Box
            sx={{
              bgcolor: 'background.default',
              p: 2,
              borderRadius: 1,
              mb: 2,
              textAlign: 'right',
            }}
          >
            <Typography color="text.secondary" fontSize="0.85rem">
              Paid Amount
            </Typography>
            <Typography variant="h4" fontWeight={700} color="primary">
              ${paidAmount}
            </Typography>
          </Box>

          {/* Numeric Keypad */}
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
            {/* Quick Amount Buttons */}
            <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
              <Button
                variant="outlined"
                fullWidth
                onClick={handleExactAmount}
                sx={{ py: 1 }}
              >
                Exact
              </Button>
              <Button
                variant="outlined"
                fullWidth
                onClick={() => setPaidAmount((Math.ceil(netTotal / 10) * 10).toString())}
                sx={{ py: 1 }}
              >
                Round Up
              </Button>
            </Box>

            {/* Number Grid */}
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, flex: 1 }}>
              {['7', '8', '9', '4', '5', '6', '1', '2', '3', '.', '0', '00'].map((key) => (
                <Button
                  key={key}
                  variant="outlined"
                  onClick={() => handleKeypadPress(key === '00' ? '00' : key)}
                  sx={{
                    fontSize: '1.3rem',
                    fontWeight: 600,
                    minHeight: 50,
                  }}
                >
                  {key}
                </Button>
              ))}
            </Box>

            {/* Clear and Backspace */}
            <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
              <Button
                variant="outlined"
                color="error"
                fullWidth
                onClick={handleClear}
                sx={{ py: 1.5, fontWeight: 600 }}
              >
                Clear
              </Button>
              <Button
                variant="outlined"
                fullWidth
                onClick={handleBackspace}
                sx={{ py: 1.5 }}
              >
                <Backspace />
              </Button>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
};

export default PosCheckoutScreen;
