import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  CardActionArea,
  Typography,
  Container,
  Grid,
} from '@mui/material';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import LocalBarIcon from '@mui/icons-material/LocalBar';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { BusinessType, useBusinessType } from '../context/BusinessTypeContext';

interface BusinessTypeOption {
  type: BusinessType;
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
}

const businessTypes: BusinessTypeOption[] = [
  {
    type: 'restaurant',
    title: 'Restaurant',
    description: 'Full-service dining with kitchen operations',
    icon: <RestaurantIcon sx={{ fontSize: 80 }} />,
    features: ['POS System', 'Kitchen Display'],
  },
  {
    type: 'restaurant-bar',
    title: 'Restaurant with Bar',
    description: 'Complete dining and bar service',
    icon: <LocalBarIcon sx={{ fontSize: 80 }} />,
    features: ['POS System', 'Kitchen Display', 'Bar Display'],
  },
  {
    type: 'grocery',
    title: 'Grocery',
    description: 'Retail point of sale with cashier interface',
    icon: <ShoppingCartIcon sx={{ fontSize: 80 }} />,
    features: ['Cashier Interface', 'Direct Checkout'],
  },
];

const TypeSelection: React.FC = () => {
  const navigate = useNavigate();
  const { setBusinessType } = useBusinessType();

  const handleSelect = (type: BusinessType) => {
    setBusinessType(type);
    // Grocery redirects to cashier order page, others to POS main
    if (type === 'grocery') {
      navigate('/order/new/cashier');
    } else {
      navigate('/pos');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        py: 4,
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 700,
              color: 'white',
              mb: 2,
              textShadow: '0 2px 4px rgba(0,0,0,0.2)',
            }}
          >
            Welcome to Your POS System
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: 'rgba(255, 255, 255, 0.9)',
              fontWeight: 400,
            }}
          >
            Select your business type to get started
          </Typography>
        </Box>

        <Grid container spacing={4} justifyContent="center">
          {businessTypes.map((option) => (
            <Grid item xs={12} sm={6} md={4} key={option.type}>
              <Card
                sx={{
                  height: '100%',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 24px rgba(0,0,0,0.15)',
                  },
                }}
              >
                <CardActionArea
                  onClick={() => handleSelect(option.type)}
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'stretch',
                    p: 3,
                  }}
                >
                  <CardContent
                    sx={{
                      textAlign: 'center',
                      flexGrow: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 2,
                    }}
                  >
                    <Box
                      sx={{
                        color: 'primary.main',
                        mb: 2,
                      }}
                    >
                      {option.icon}
                    </Box>

                    <Typography
                      variant="h5"
                      component="h2"
                      sx={{
                        fontWeight: 600,
                        color: 'text.primary',
                        mb: 1,
                      }}
                    >
                      {option.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 3 }}
                    >
                      {option.description}
                    </Typography>

                    <Box
                      sx={{
                        width: '100%',
                        borderTop: '1px solid',
                        borderColor: 'divider',
                        pt: 2,
                      }}
                    >
                      {option.features.map((feature, index) => (
                        <Typography
                          key={index}
                          variant="body2"
                          sx={{
                            color: 'text.secondary',
                            py: 0.5,
                            fontSize: '0.875rem',
                          }}
                        >
                          ✓ {feature}
                        </Typography>
                      ))}
                    </Box>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default TypeSelection;
