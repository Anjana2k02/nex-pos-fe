import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  FormGroup,
  Divider,
  Chip,
} from '@mui/material';
import { useState, useEffect } from 'react';
import { MenuItem, SizeOption, Topping } from '../../data/posData';

interface CustomizationDialogProps {
  open: boolean;
  item: MenuItem | null;
  onClose: () => void;
  onAdd: (item: MenuItem, customization: {
    size?: string;
    toppings?: string[];
    finalPrice: number;
  }) => void;
}

const CustomizationDialog = ({ open, item, onClose, onAdd }: CustomizationDialogProps) => {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [finalPrice, setFinalPrice] = useState<number>(0);

  useEffect(() => {
    if (item) {
      // Set default size to first option if sizes exist
      if (item.sizes && item.sizes.length > 0) {
        setSelectedSize(item.sizes[0].name);
      } else {
        setSelectedSize('');
      }
      setSelectedToppings([]);
      calculatePrice();
    }
  }, [item]);

  useEffect(() => {
    calculatePrice();
  }, [selectedSize, selectedToppings, item]);

  const calculatePrice = () => {
    if (!item) return;

    let price = item.price;

    // Add size adjustment
    if (item.sizes && selectedSize) {
      const size = item.sizes.find(s => s.name === selectedSize);
      if (size) {
        price += size.priceAdjustment;
      }
    }

    // Add toppings prices
    if (item.toppings && selectedToppings.length > 0) {
      selectedToppings.forEach(toppingName => {
        const topping = item.toppings?.find(t => t.name === toppingName);
        if (topping) {
          price += topping.price;
        }
      });
    }

    setFinalPrice(price);
  };

  const handleToppingToggle = (toppingName: string) => {
    if (selectedToppings.includes(toppingName)) {
      setSelectedToppings(selectedToppings.filter(t => t !== toppingName));
    } else {
      setSelectedToppings([...selectedToppings, toppingName]);
    }
  };

  const handleAdd = () => {
    if (!item) return;

    onAdd(item, {
      size: selectedSize || undefined,
      toppings: selectedToppings.length > 0 ? selectedToppings : undefined,
      finalPrice,
    });
    onClose();
  };

  if (!item) return null;

  const hasCustomization = (item.sizes && item.sizes.length > 0) || (item.toppings && item.toppings.length > 0);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Typography variant="h5" fontWeight={700}>
          Customize {item.name}
        </Typography>
      </DialogTitle>
      <DialogContent>
        <Box sx={{ py: 2 }}>
          {/* Size Selection */}
          {item.sizes && item.sizes.length > 0 && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
                Select Size
              </Typography>
              <RadioGroup
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
              >
                {item.sizes.map((size) => (
                  <FormControlLabel
                    key={size.name}
                    value={size.name}
                    control={<Radio />}
                    label={
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                        <Typography>{size.name}</Typography>
                        {size.priceAdjustment > 0 && (
                          <Chip
                            label={`+$${size.priceAdjustment.toFixed(2)}`}
                            size="small"
                            color="primary"
                            sx={{ ml: 2 }}
                          />
                        )}
                      </Box>
                    }
                    sx={{ width: '100%', m: 0, mb: 1, p: 1, border: 1, borderColor: 'divider', borderRadius: 1 }}
                  />
                ))}
              </RadioGroup>
            </Box>
          )}

          {/* Toppings Selection */}
          {item.toppings && item.toppings.length > 0 && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
                Add Toppings (Optional)
              </Typography>
              <FormGroup>
                {item.toppings.map((topping) => (
                  <FormControlLabel
                    key={topping.name}
                    control={
                      <Checkbox
                        checked={selectedToppings.includes(topping.name)}
                        onChange={() => handleToppingToggle(topping.name)}
                      />
                    }
                    label={
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                        <Typography>{topping.name}</Typography>
                        <Chip
                          label={`+$${topping.price.toFixed(2)}`}
                          size="small"
                          color="secondary"
                          sx={{ ml: 2 }}
                        />
                      </Box>
                    }
                    sx={{ width: '100%', m: 0, mb: 1, p: 1, border: 1, borderColor: 'divider', borderRadius: 1 }}
                  />
                ))}
              </FormGroup>
            </Box>
          )}

          <Divider sx={{ my: 2 }} />

          {/* Price Summary */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" fontWeight={600}>
              Total Price
            </Typography>
            <Typography variant="h5" fontWeight={700} color="primary">
              ${finalPrice.toFixed(2)}
            </Typography>
          </Box>
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 3, pt: 0 }}>
        <Button onClick={onClose} size="large">
          Cancel
        </Button>
        <Button onClick={handleAdd} variant="contained" size="large" sx={{ px: 4 }}>
          Add to Order
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CustomizationDialog;
