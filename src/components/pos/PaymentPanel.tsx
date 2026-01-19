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
}

const PaymentPanel = ({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onPayment,
  onClear,
}: PaymentPanelProps) => {
  const [paymentMethod, setPaymentMethod] = useState('cash');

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
        p: 2,
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6" fontWeight={700}>
          Order Details
        </Typography>
        {items.length > 0 && (
          <Button size="small" color="error" onClick={onClear}>
            Clear
          </Button>
        )}
      </Box>

      <Divider sx={{ mb: 2 }} />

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
          <List sx={{ flexGrow: 1, overflow: 'auto', mb: 2 }}>
            {items.map((item) => (
              <ListItem
                key={item.id}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'stretch',
                  mb: 1,
                  p: 2,
                  backgroundColor: 'background.default',
                  borderRadius: 2,
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography fontWeight={600}>{item.name}</Typography>
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => onRemoveItem?.(item.id)}
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <IconButton
                      size="small"
                      onClick={() => onUpdateQuantity?.(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      <RemoveIcon fontSize="small" />
                    </IconButton>
                    <TextField
                      value={item.quantity}
                      size="small"
                      sx={{ width: 50 }}
                      inputProps={{
                        style: { textAlign: 'center', padding: '4px' },
                        readOnly: true,
                      }}
                    />
                    <IconButton
                      size="small"
                      onClick={() => onUpdateQuantity?.(item.id, item.quantity + 1)}
                    >
                      <AddIcon fontSize="small" />
                    </IconButton>
                  </Box>
                  <Typography fontWeight={600} color="primary">
                    ${(item.price * item.quantity).toFixed(2)}
                  </Typography>
                </Box>
              </ListItem>
            ))}
          </List>

          <Divider sx={{ mb: 2 }} />

          <Box sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography>Subtotal</Typography>
              <Typography>${subtotal.toFixed(2)}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography>Tax (10%)</Typography>
              <Typography>${tax.toFixed(2)}</Typography>
            </Box>
            <Divider sx={{ my: 1 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="h6" fontWeight={700}>
                Total
              </Typography>
              <Typography variant="h5" fontWeight={700} color="primary">
                ${total.toFixed(2)}
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ mb: 2 }} />

          <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1 }}>
            Payment Method
          </Typography>
          <ToggleButtonGroup
            value={paymentMethod}
            exclusive
            onChange={(e, value) => value && setPaymentMethod(value)}
            fullWidth
            sx={{ mb: 2 }}
          >
            <ToggleButton value="cash">
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 1 }}>
                <Money />
                <Typography variant="caption" sx={{ mt: 0.5 }}>
                  Cash
                </Typography>
              </Box>
            </ToggleButton>
            <ToggleButton value="card">
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 1 }}>
                <CreditCard />
                <Typography variant="caption" sx={{ mt: 0.5 }}>
                  Card
                </Typography>
              </Box>
            </ToggleButton>
            <ToggleButton value="bank">
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 1 }}>
                <AccountBalance />
                <Typography variant="caption" sx={{ mt: 0.5 }}>
                  Bank
                </Typography>
              </Box>
            </ToggleButton>
          </ToggleButtonGroup>

          <Button
            variant="contained"
            size="large"
            fullWidth
            startIcon={<Payment />}
            onClick={() => onPayment?.(paymentMethod)}
            sx={{ py: 1.5 }}
          >
            Process Payment
          </Button>
        </>
      )}
    </Paper>
  );
};

export default PaymentPanel;
