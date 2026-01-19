import { Box, Chip } from '@mui/material';

interface Category {
  id: string;
  name: string;
  count?: number;
}

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

const CategoryFilter = ({ categories, selectedCategory, onSelectCategory }: CategoryFilterProps) => {
  return (
    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 3 }}>
      <Chip
        label="All"
        onClick={() => onSelectCategory('all')}
        color={selectedCategory === 'all' ? 'primary' : 'default'}
        sx={{
          fontWeight: 600,
          cursor: 'pointer',
          '&:hover': {
            backgroundColor: selectedCategory === 'all' ? 'primary.dark' : 'action.hover',
          },
        }}
      />
      {categories.map((category) => (
        <Chip
          key={category.id}
          label={`${category.name}${category.count ? ` (${category.count})` : ''}`}
          onClick={() => onSelectCategory(category.id)}
          color={selectedCategory === category.id ? 'primary' : 'default'}
          sx={{
            fontWeight: 600,
            cursor: 'pointer',
            '&:hover': {
              backgroundColor: selectedCategory === category.id ? 'primary.dark' : 'action.hover',
            },
          }}
        />
      ))}
    </Box>
  );
};

export default CategoryFilter;
