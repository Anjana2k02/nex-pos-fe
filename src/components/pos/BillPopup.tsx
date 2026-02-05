import { useRef } from 'react';
import {
  Dialog,
  Box,
  Typography,
  Button,
  IconButton,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import { Close, Print, Download } from '@mui/icons-material';

interface BillItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface BillPopupProps {
  open: boolean;
  onClose: () => void;
  orderNumber: string;
  orderType: 'dining' | 'takeaway' | 'delivery';
  items: BillItem[];
  paymentMethod: string;
  deliveryPartner?: string;
  tableInfo?: string;
}

const BillPopup = ({
  open,
  onClose,
  orderNumber,
  orderType,
  items,
  paymentMethod,
  deliveryPartner,
  tableInfo,
}: BillPopupProps) => {
  const billRef = useRef<HTMLDivElement>(null);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const handlePrint = () => {
    const printContent = billRef.current;
    if (!printContent) return;

    const printWindow = window.open('', '', 'width=800,height=600');
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Bill - ${orderNumber}</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              padding: 20px;
              margin: 0;
            }
            @media print {
              body { padding: 10px; }
            }
          </style>
        </head>
        <body>
          ${printContent.innerHTML}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();

    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 250);
  };

  const handleDownloadPDF = () => {
    // Use browser's print dialog with save as PDF option
    handlePrint();
  };

  const getCurrentDateTime = () => {
    const now = new Date();
    const date = now.toLocaleDateString('en-AE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
    const time = now.toLocaleTimeString('en-AE', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
    return { date, time };
  };

  const { date, time } = getCurrentDateTime();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          maxWidth: '400px',
        },
      }}
      sx={{
        '& .MuiBackdrop-root': {
          backdropFilter: 'blur(8px)',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
        },
      }}
    >
      <Box sx={{ position: 'relative' }}>
        {/* Close Button */}
        <IconButton
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            zIndex: 1,
            bgcolor: 'background.paper',
            '&:hover': { bgcolor: 'grey.100' },
          }}
        >
          <Close />
        </IconButton>

        {/* Bill Content */}
        <Box
          ref={billRef}
          sx={{
            p: 3,
            bgcolor: 'white',
            color: 'black',
            '@media print': {
              p: 2,
            },
          }}
        >
          {/* Restaurant Header */}
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Typography variant="h5" fontWeight={700} sx={{ mb: 0.5 }}>
              RESTAURANT NAME
            </Typography>
            <Typography variant="caption" sx={{ display: 'block', fontSize: '0.75rem' }}>
              Dubai, United Arab Emirates
            </Typography>
            <Typography variant="caption" sx={{ display: 'block', fontSize: '0.75rem' }}>
              Tel: +971 4 XXX XXXX
            </Typography>
            <Typography variant="caption" sx={{ display: 'block', fontSize: '0.75rem', mb: 1 }}>
              TRN: XXXXXXXXXXXXXXX
            </Typography>
          </Box>

          <Divider sx={{ mb: 2, borderStyle: 'dashed' }} />

          {/* Order Information */}
          <Box sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography variant="body2" fontWeight={600}>
                Bill No:
              </Typography>
              <Typography variant="body2">{orderNumber}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography variant="body2" fontWeight={600}>
                Date:
              </Typography>
              <Typography variant="body2">{date}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography variant="body2" fontWeight={600}>
                Time:
              </Typography>
              <Typography variant="body2">{time}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography variant="body2" fontWeight={600}>
                Order Type:
              </Typography>
              <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                {orderType}
              </Typography>
            </Box>
            {tableInfo && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                <Typography variant="body2" fontWeight={600}>
                  Table:
                </Typography>
                <Typography variant="body2">{tableInfo}</Typography>
              </Box>
            )}
            {deliveryPartner && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                <Typography variant="body2" fontWeight={600}>
                  Delivery Partner:
                </Typography>
                <Typography variant="body2">{deliveryPartner}</Typography>
              </Box>
            )}
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" fontWeight={600}>
                Payment:
              </Typography>
              <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                {paymentMethod}
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ mb: 2, borderStyle: 'dashed' }} />

          {/* Items Table */}
          <TableContainer component={Paper} elevation={0} sx={{ mb: 2 }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700, fontSize: '0.75rem', p: 0.5 }}>Item</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700, fontSize: '0.75rem', p: 0.5 }}>
                    Qty
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, fontSize: '0.75rem', p: 0.5 }}>
                    Price
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, fontSize: '0.75rem', p: 0.5 }}>
                    Total
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell sx={{ fontSize: '0.75rem', p: 0.5, border: 'none' }}>
                      {item.name}
                    </TableCell>
                    <TableCell align="center" sx={{ fontSize: '0.75rem', p: 0.5, border: 'none' }}>
                      {item.quantity}
                    </TableCell>
                    <TableCell align="right" sx={{ fontSize: '0.75rem', p: 0.5, border: 'none' }}>
                      {item.price.toFixed(2)}
                    </TableCell>
                    <TableCell align="right" sx={{ fontSize: '0.75rem', p: 0.5, border: 'none' }}>
                      {(item.price * item.quantity).toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Divider sx={{ mb: 2, borderStyle: 'dashed' }} />

          {/* Totals */}
          <Box sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography variant="body2">Subtotal:</Typography>
              <Typography variant="body2">AED {subtotal.toFixed(2)}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2">VAT (10%):</Typography>
              <Typography variant="body2">AED {tax.toFixed(2)}</Typography>
            </Box>
            <Divider sx={{ mb: 1 }} />
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                bgcolor: 'grey.100',
                p: 1,
                borderRadius: 1,
              }}
            >
              <Typography variant="body1" fontWeight={700}>
                TOTAL:
              </Typography>
              <Typography variant="body1" fontWeight={700}>
                AED {total.toFixed(2)}
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ mb: 2, borderStyle: 'dashed' }} />

          {/* Footer */}
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="caption" sx={{ display: 'block', fontSize: '0.7rem', mb: 0.5 }}>
              Thank you for dining with us!
            </Typography>
            <Typography variant="caption" sx={{ display: 'block', fontSize: '0.7rem' }}>
              Please visit us again
            </Typography>
          </Box>
        </Box>

        {/* Action Button */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            p: 1.5,
            borderTop: '1px solid',
            borderColor: 'divider',
            '@media print': {
              display: 'none',
            },
          }}
        >
          <Button
            variant="contained"
            startIcon={<Print sx={{ fontSize: 14 }} />}
            onClick={handlePrint}
            size="small"
            sx={{
              fontWeight: 600,
              fontSize: '0.75rem',
              py: 0.5,
              px: 2,
              textTransform: 'uppercase',
            }}
          >
            Print
          </Button>
        </Box>
      </Box>
    </Dialog>
  );
};

export default BillPopup;
