import React, { useState } from 'react';
import { Box, Card, CardActionArea, Typography, IconButton, Grid } from '@mui/material';
import {
  Restaurant,
  Fastfood,
  LocalDining,
  LocalPizza,
  LocalBar,
  Cake,
  ArrowBack,
} from '@mui/icons-material';
import { Category } from '../../data/posData';

interface CategoryPanelProps {
  categories: Category[];
  selectedCategory: string | null;
  selectedSubCategory: string | null;
  onCategorySelect: (categoryId: string) => void;
  onSubCategorySelect: (subCategoryId: string) => void;
}

const categoryIcons: { [key: string]: React.ReactNode } = {
  all: <Fastfood sx={{ fontSize: 48 }} />,
  'rice-curry': <Restaurant sx={{ fontSize: 48 }} />,
  noodles: <LocalDining sx={{ fontSize: 48 }} />,
  starters: <LocalDining sx={{ fontSize: 48 }} />,
  pizza: <LocalPizza sx={{ fontSize: 48 }} />,
  drinks: <LocalBar sx={{ fontSize: 48 }} />,
  desserts: <Cake sx={{ fontSize: 48 }} />,
};

const CategoryPanel: React.FC<CategoryPanelProps> = ({
  categories,
  selectedCategory,
  selectedSubCategory,
  onCategorySelect,
  onSubCategorySelect,
}) => {
  const [viewingSubCategoriesOf, setViewingSubCategoriesOf] = useState<string | null>(null);

  const handleCategoryClick = (category: Category) => {
    if (category.subCategories && category.subCategories.length > 0) {
      // Show subcategories
      setViewingSubCategoriesOf(category.id);
      onCategorySelect(category.id);
    } else {
      // Select category directly
      onCategorySelect(category.id);
      setViewingSubCategoriesOf(null);
    }
  };

  const handleSubCategoryClick = (subCategoryId: string) => {
    onSubCategorySelect(subCategoryId);
  };

  const handleBackClick = () => {
    setViewingSubCategoriesOf(null);
    // Keep the parent category selected but show main categories
  };

  // Determine what to display
  const currentCategory = categories.find((c) => c.id === viewingSubCategoriesOf);
  const displayItems = viewingSubCategoriesOf && currentCategory
    ? currentCategory.subCategories || []
    : categories;

  const isMainCategoryView = !viewingSubCategoriesOf;

  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto',
        pr: 1,
        '&::-webkit-scrollbar': {
          width: '6px',
        },
        '&::-webkit-scrollbar-track': {
          background: '#f1f1f1',
          borderRadius: '10px',
        },
        '&::-webkit-scrollbar-thumb': {
          background: '#888',
          borderRadius: '10px',
          '&:hover': {
            background: '#555',
          },
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          mb: 2,
          position: 'sticky',
          top: 0,
          bgcolor: 'background.default',
          pb: 1,
          zIndex: 1,
        }}
      >
        {!isMainCategoryView && (
          <IconButton
            onClick={handleBackClick}
            size="small"
            sx={{
              bgcolor: 'action.hover',
              '&:hover': {
                bgcolor: 'action.selected',
              },
            }}
          >
            <ArrowBack />
          </IconButton>
        )}
        <Typography variant="h6" fontWeight={700} color="text.primary">
          {isMainCategoryView ? 'Categories' : currentCategory?.name}
        </Typography>
      </Box>

      {/* Grid of Categories or Subcategories */}
      <Grid container spacing={2}>
        {isMainCategoryView ? (
          // Main Categories
          categories.map((category) => (
            <Grid item xs={6} key={category.id}>
              <Card
                sx={{
                  height: 120,
                  transition: 'all 0.2s',
                  cursor: 'pointer',
                  border: 2,
                  borderColor:
                    selectedCategory === category.id && !selectedSubCategory
                      ? 'primary.main'
                      : 'transparent',
                  bgcolor:
                    selectedCategory === category.id && !selectedSubCategory
                      ? 'primary.main'
                      : 'background.paper',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4,
                  },
                }}
              >
                <CardActionArea
                  onClick={() => handleCategoryClick(category)}
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 1,
                    p: 2,
                  }}
                >
                  <Box
                    sx={{
                      color:
                        selectedCategory === category.id && !selectedSubCategory
                          ? 'white'
                          : 'primary.main',
                    }}
                  >
                    {categoryIcons[category.id] || <Fastfood sx={{ fontSize: 48 }} />}
                  </Box>
                  <Typography
                    variant="body1"
                    fontWeight={700}
                    align="center"
                    sx={{
                      color:
                        selectedCategory === category.id && !selectedSubCategory
                          ? 'white'
                          : 'text.primary',
                      fontSize: '0.95rem',
                    }}
                  >
                    {category.name}
                  </Typography>
                </CardActionArea>
              </Card>
            </Grid>
          ))
        ) : (
          // Subcategories
          displayItems.map((subCategory) => (
            <Grid item xs={6} key={subCategory.id}>
              <Card
                sx={{
                  height: 100,
                  transition: 'all 0.2s',
                  cursor: 'pointer',
                  border: 2,
                  borderColor:
                    selectedSubCategory === subCategory.id ? 'primary.main' : 'transparent',
                  bgcolor:
                    selectedSubCategory === subCategory.id ? 'primary.main' : 'background.paper',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4,
                  },
                }}
              >
                <CardActionArea
                  onClick={() => handleSubCategoryClick(subCategory.id)}
                  sx={{
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    p: 2,
                  }}
                >
                  <Typography
                    variant="h6"
                    fontWeight={700}
                    align="center"
                    sx={{
                      color:
                        selectedSubCategory === subCategory.id ? 'white' : 'text.primary',
                    }}
                  >
                    {subCategory.name}
                  </Typography>
                </CardActionArea>
              </Card>
            </Grid>
          ))
        )}
      </Grid>
    </Box>
  );
};

export default CategoryPanel;
