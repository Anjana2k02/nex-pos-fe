import {
  Paper,
  Box,
  Typography,
  List,
  ListItem,
  IconButton,
  Button,
  Divider,
  TextField,
  ToggleButtonGroup,
  ToggleButton,
} from '@mui/material';
import {
  Add as AddIcon,
  Remove as RemoveIcon,
  Delete as DeleteIcon,
  Payment,
  AccountBalance,
  CreditCard,
  Money,
} from '@mui/icons-material';
import { useState } from 'react';

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface PaymentPanelProps {
  items: OrderItem[];
  onUpdateQuantity?: (id: string, quantity: number) => void;
  onRemoveItem?: (id: string) => void;
  onPayment?: (method: string) => void;
  onClear?: () => void;
  onCheckout?: () => void;
  orderType?: 'walking' | 'delivery' | 'table' | 'grocery';
  isOccupiedTable?: boolean;
}

const PaymentPanel = ({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onPayment,
  onClear,
  onCheckout,
  orderType = 'table',
  isOccupiedTable = false,
}: PaymentPanelProps) => {
  const [paymentMethod, setPaymentMethod] = useState('cash');

  // Determine if payment is required before placing order
  const requiresPayment = orderType === 'walking' || orderType === 'delivery';

  // Determine if this is closing a bill for an occupied table
  const isClosingBill = isOccupiedTable;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <Paper
      elevation={3}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        p: 1.5,
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
        <Typography variant="subtitle1" fontWeight={700} fontSize="0.95rem">
          Order Details
        </Typography>
        {items.length > 0 && (
          <Button
            size="small"
            color="error"
            variant="outlined"
            onClick={onClear}
            sx={{ py: 0.3, px: 1, fontWeight: 600, fontSize: '0.75rem' }}
          >
            Clear
          </Button>
        )}
      </Box>

      <Divider sx={{ mb: 1.5 }} />

      {items.length === 0 ? (
        <Box
          sx={{
            flexGrow: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'text.secondary',
          }}
        >
          <Typography>No items added</Typography>
        </Box>
      ) : (
        <>
          <List sx={{ flexGrow: 1, overflow: 'auto', mb: 1.5 }}>
            {items.map((item) => (
              <ListItem
                key={item.id}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'stretch',
                  mb: 0.8,
                  p: 1,
                  backgroundColor: 'background.default',
                  borderRadius: 1,
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.8 }}>
                  <Typography fontWeight={600} fontSize="0.85rem">{item.name}</Typography>
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => onRemoveItem?.(item.id)}
                    sx={{ p: 0.3 }}
                  >
                    <DeleteIcon sx={{ fontSize: 16 }} />
                  </IconButton>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                    <IconButton
                      size="small"
                      onClick={() => onUpdateQuantity?.(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      sx={{
                        p: 0.5,
                        border: '1px solid',
                        borderColor: 'divider',
                        minWidth: 'auto'
                      }}
                    >
                      <RemoveIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                    <TextField
                      value={item.quantity}
                      size="small"
                      sx={{
                        width: 40,
                        '& .MuiInputBase-input': {
                          fontSize: '0.85rem',
                          fontWeight: 700,
                          padding: '4px'
                        }
                      }}
                      inputProps={{
                        style: { textAlign: 'center' },
                        readOnly: true,
                      }}
                    />
                    <IconButton
                      size="small"
                      onClick={() => onUpdateQuantity?.(item.id, item.quantity + 1)}
                      sx={{
                        p: 0.5,
                        border: '1px solid',
                        borderColor: 'divider',
                        minWidth: 'auto'
                      }}
                    >
                      <AddIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                  </Box>
                  <Typography fontWeight={700} fontSize="0.85rem" color="primary">
                    ${(item.price * item.quantity).toFixed(2)}
                  </Typography>
                </Box>
              </ListItem>
            ))}
          </List>

          <Divider sx={{ mb: 1.5 }} />

          <Box sx={{ mb: 1.5 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.8 }}>
              <Typography fontWeight={600} fontSize="0.85rem">
                Subtotal
              </Typography>
              <Typography fontWeight={600} fontSize="0.85rem">
                ${subtotal.toFixed(2)}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.8 }}>
              <Typography fontWeight={600} fontSize="0.85rem">
                Tax (10%)
              </Typography>
              <Typography fontWeight={600} fontSize="0.85rem">
                ${tax.toFixed(2)}
              </Typography>
            </Box>
            <Divider sx={{ my: 1 }} />
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                bgcolor: 'primary.main',
                color: 'white',
                p: 1.2,
                borderRadius: 1,
                mt: 1
              }}
            >
              <Typography variant="subtitle1" fontWeight={800} fontSize="1rem">
                TOTAL
              </Typography>
              <Typography variant="h6" fontWeight={800}>
                ${total.toFixed(2)}
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ mb: 1.5 }} />

          {(requiresPayment || isClosingBill) && orderType !== 'grocery' && (
            <>
              <Typography fontWeight={700} fontSize="0.85rem" sx={{ mb: 1 }}>
                Payment Method
              </Typography>
              <ToggleButtonGroup
                value={paymentMethod}
                exclusive
                onChange={(e, value) => value && setPaymentMethod(value)}
                fullWidth
                sx={{ mb: 1.5 }}
              >
                <ToggleButton value="cash" sx={{ py: 0.8 }}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <Money sx={{ fontSize: 20 }} />
                    <Typography variant="caption" fontWeight={600} sx={{ mt: 0.3, fontSize: '0.7rem' }}>
                      Cash
                    </Typography>
                  </Box>
                </ToggleButton>
                <ToggleButton value="card" sx={{ py: 0.8 }}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <CreditCard sx={{ fontSize: 20 }} />
                    <Typography variant="caption" fontWeight={600} sx={{ mt: 0.3, fontSize: '0.7rem' }}>
                      Card
                    </Typography>
                  </Box>
                </ToggleButton>
                <ToggleButton value="bank" sx={{ py: 0.8 }}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <AccountBalance sx={{ fontSize: 20 }} />
                    <Typography variant="caption" fontWeight={600} sx={{ mt: 0.3, fontSize: '0.7rem' }}>
                      Bank
                    </Typography>
                  </Box>
                </ToggleButton>
              </ToggleButtonGroup>
            </>
          )}

          {orderType === 'grocery' ? (
            <Button
              variant="contained"
              size="large"
              fullWidth
              startIcon={<Payment sx={{ fontSize: 20 }} />}
              onClick={() => onCheckout?.()}
              sx={{
                py: 1.3,
                fontSize: '0.9rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: 0.5
              }}
            >
              Checkout
            </Button>
          ) : (
            <Button
              variant="contained"
              size="large"
              fullWidth
              startIcon={<Payment sx={{ fontSize: 20 }} />}
              onClick={() => {
                if (isClosingBill) {
                  // For occupied tables, pass the selected payment method
                  onPayment?.(paymentMethod);
                } else if (requiresPayment) {
                  onPayment?.(paymentMethod);
                } else {
                  onPayment?.('deferred');
                }
              }}
              sx={{
                py: 1.3,
                fontSize: '0.9rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: 0.5
              }}
            >
              {isClosingBill ? 'Complete Payment' : requiresPayment ? 'Process Payment' : 'Place Order'}
            </Button>
          )}
        </>
      )}
    </Paper>
  );
};

export default PaymentPanel;
