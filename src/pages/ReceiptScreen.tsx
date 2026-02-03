import { Box, Typography, Paper, Button, Divider } from '@mui/material';
import { Print, AddCircleOutline, ArrowBack } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface OrderData {
  orderId: string;
  dateTime: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  netTotal: number;
  paidAmount: number;
  change: number;
  paymentMethod: 'cash' | 'card';
}

const ReceiptScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const orderData = (location.state as { orderData?: OrderData })?.orderData;

  if (!orderData) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h5" sx={{ color: '#000' }}>
          No order data found
        </Typography>
        <Button
          variant="outlined"
          onClick={() => navigate('/order/new/cashier')}
          sx={{ mt: 2, color: '#000', borderColor: '#000' }}
        >
          Start New Order
        </Button>
      </Box>
    );
  }

  const formattedDate = new Date(orderData.dateTime).toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const formattedTime = new Date(orderData.dateTime).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const handlePrint = () => {
    window.print();
  };

  const handleNewOrder = () => {
    navigate('/order/new/cashier');
  };

  const handleBack = () => {
    navigate('/pos');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        justifyContent: 'center',
        alignItems: 'flex-start',
        gap: 3,
        p: 2,
        bgcolor: '#f5f5f5',
      }}
    >
      {/* Back Button - Left of Receipt */}
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          alignItems: 'flex-start',
          pt: 2,
          '@media print': { display: 'none' },
        }}
      >
        <Button
          variant="outlined"
          startIcon={<ArrowBack sx={{ color: '#000' }} />}
          onClick={handleBack}
          sx={{
            py: 1.5,
            px: 3,
            color: '#000',
            borderColor: '#000',
            '&:hover': {
              borderColor: '#333',
              bgcolor: 'rgba(0,0,0,0.04)',
            },
          }}
        >
          Back
        </Button>
      </Box>

      {/* Thermal Receipt Paper */}
      <Paper
        elevation={2}
        sx={{
          width: 300,
          maxWidth: '100%',
          p: 2.5,
          bgcolor: '#fff',
          fontFamily: 'monospace',
          '@media print': {
            boxShadow: 'none',
            width: '100%',
          },
        }}
      >
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 2 }}>
          <Typography
            sx={{
              fontSize: '1.1rem',
              fontWeight: 800,
              color: '#000',
              letterSpacing: 1,
            }}
          >
            GROCERY STORE
          </Typography>
          <Typography sx={{ fontSize: '0.75rem', color: '#000', mt: 0.5 }}>
            Thank you for shopping with us!
          </Typography>
        </Box>

        <Divider sx={{ borderStyle: 'dashed', borderColor: '#000', mb: 1.5 }} />

        {/* Order Info */}
        <Box sx={{ mb: 1.5 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.3 }}>
            <Typography sx={{ fontSize: '0.75rem', color: '#000' }}>
              Order ID:
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', fontWeight: 700, color: '#000' }}>
              {orderData.orderId}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.3 }}>
            <Typography sx={{ fontSize: '0.75rem', color: '#000' }}>
              Date:
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: '#000' }}>
              {formattedDate}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography sx={{ fontSize: '0.75rem', color: '#000' }}>
              Time:
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: '#000' }}>
              {formattedTime}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ borderStyle: 'dashed', borderColor: '#000', mb: 1.5 }} />

        {/* Items Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
          <Typography sx={{ fontSize: '0.7rem', fontWeight: 700, color: '#000', flex: 1 }}>
            ITEM
          </Typography>
          <Typography sx={{ fontSize: '0.7rem', fontWeight: 700, color: '#000', width: 30, textAlign: 'center' }}>
            QTY
          </Typography>
          <Typography sx={{ fontSize: '0.7rem', fontWeight: 700, color: '#000', width: 60, textAlign: 'right' }}>
            AMOUNT
          </Typography>
        </Box>

        <Divider sx={{ borderColor: '#000', mb: 1 }} />

        {/* Items */}
        <Box sx={{ mb: 1.5 }}>
          {orderData.items.map((item) => (
            <Box
              key={item.id}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                py: 0.5,
              }}
            >
              <Box sx={{ flex: 1, pr: 1 }}>
                <Typography sx={{ fontSize: '0.75rem', color: '#000', lineHeight: 1.3 }}>
                  {item.name}
                </Typography>
                <Typography sx={{ fontSize: '0.65rem', color: '#000' }}>
                  @ ${item.price.toFixed(2)}
                </Typography>
              </Box>
              <Typography sx={{ fontSize: '0.75rem', color: '#000', width: 30, textAlign: 'center' }}>
                {item.quantity}
              </Typography>
              <Typography sx={{ fontSize: '0.75rem', fontWeight: 600, color: '#000', width: 60, textAlign: 'right' }}>
                ${(item.price * item.quantity).toFixed(2)}
              </Typography>
            </Box>
          ))}
        </Box>

        <Divider sx={{ borderStyle: 'dashed', borderColor: '#000', mb: 1.5 }} />

        {/* Totals */}
        <Box sx={{ mb: 1.5 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography sx={{ fontSize: '0.75rem', color: '#000' }}>
              Subtotal:
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: '#000' }}>
              ${orderData.subtotal.toFixed(2)}
            </Typography>
          </Box>

          {orderData.discount > 0 && (
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography sx={{ fontSize: '0.75rem', color: '#000' }}>
                Discount:
              </Typography>
              <Typography sx={{ fontSize: '0.75rem', color: '#000' }}>
                -${orderData.discount.toFixed(2)}
              </Typography>
            </Box>
          )}

          <Divider sx={{ borderColor: '#000', my: 1 }} />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography sx={{ fontSize: '0.85rem', fontWeight: 800, color: '#000' }}>
              NET TOTAL:
            </Typography>
            <Typography sx={{ fontSize: '0.85rem', fontWeight: 800, color: '#000' }}>
              ${orderData.netTotal.toFixed(2)}
            </Typography>
          </Box>

          <Divider sx={{ borderColor: '#000', my: 1 }} />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography sx={{ fontSize: '0.75rem', color: '#000' }}>
              Paid ({orderData.paymentMethod.toUpperCase()}):
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: '#000' }}>
              ${orderData.paidAmount.toFixed(2)}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: '#000' }}>
              Change:
            </Typography>
            <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: '#000' }}>
              ${orderData.change.toFixed(2)}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ borderStyle: 'dashed', borderColor: '#000', mb: 1.5 }} />

        {/* Footer */}
        <Box sx={{ textAlign: 'center' }}>
          <Typography sx={{ fontSize: '0.7rem', color: '#000', mb: 0.5 }}>
            --------------------------------
          </Typography>
          <Typography sx={{ fontSize: '0.7rem', color: '#000', fontWeight: 600 }}>
            Thank you for your purchase!
          </Typography>
          <Typography sx={{ fontSize: '0.65rem', color: '#000', mt: 0.3 }}>
            Please keep this receipt for your records
          </Typography>
          <Typography sx={{ fontSize: '0.7rem', color: '#000', mt: 0.5 }}>
            --------------------------------
          </Typography>
        </Box>
      </Paper>

      {/* Print and New Order - Right of Receipt */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'row', md: 'column' },
          gap: 2,
          pt: { md: 2 },
          '@media print': { display: 'none' },
        }}
      >
        <Button
          variant="outlined"
          onClick={handlePrint}
          sx={{
            width: 100,
            height: 100,
            flexDirection: 'column',
            gap: 1,
            color: '#000',
            borderColor: '#000',
            '&:hover': {
              borderColor: '#333',
              bgcolor: 'rgba(0,0,0,0.04)',
            },
          }}
        >
          <Print sx={{ fontSize: 32, color: '#000' }} />
          <Typography sx={{ fontWeight: 600, fontSize: '0.85rem', color: '#000' }}>
            Print
          </Typography>
        </Button>
        <Button
          variant="outlined"
          onClick={handleNewOrder}
          sx={{
            width: 100,
            height: 100,
            flexDirection: 'column',
            gap: 1,
            color: '#000',
            borderColor: '#000',
            '&:hover': {
              borderColor: '#333',
              bgcolor: 'rgba(0,0,0,0.04)',
            },
          }}
        >
          <AddCircleOutline sx={{ fontSize: 32, color: '#000' }} />
          <Typography sx={{ fontWeight: 700, fontSize: '0.85rem', color: '#000' }}>
            New Order
          </Typography>
        </Button>
      </Box>

      {/* Back Button - Mobile Only (shown at bottom) */}
      <Box
        sx={{
          display: { xs: 'flex', md: 'none' },
          width: '100%',
          maxWidth: 300,
          '@media print': { display: 'none' },
        }}
      >
        <Button
          variant="outlined"
          startIcon={<ArrowBack sx={{ color: '#000' }} />}
          onClick={handleBack}
          fullWidth
          sx={{
            py: 1.5,
            color: '#000',
            borderColor: '#000',
            '&:hover': {
              borderColor: '#333',
              bgcolor: 'rgba(0,0,0,0.04)',
            },
          }}
        >
          Back
        </Button>
      </Box>
    </Box>
  );
};

export default ReceiptScreen;
