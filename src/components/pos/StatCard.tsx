import { Card, CardContent, Typography, Box, SvgIconProps } from '@mui/material';
import { TrendingUp, TrendingDown } from '@mui/icons-material';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactElement<SvgIconProps>;
  change?: number;
  changeLabel?: string;
  color?: string;
}

const StatCard = ({ title, value, icon, change, changeLabel, color = 'primary.main' }: StatCardProps) => {
  const isPositive = change && change > 0;
  const isNegative = change && change < 0;

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Typography variant="body2" color="text.secondary" fontWeight={600}>
            {title}
          </Typography>
          <Box
            sx={{
              backgroundColor: `${color}15`,
              p: 1,
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {React.cloneElement(icon, { sx: { color, fontSize: 28 } })}
          </Box>
        </Box>
        <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>
          {value}
        </Typography>
        {change !== undefined && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            {isPositive && <TrendingUp sx={{ fontSize: 18, color: 'success.main' }} />}
            {isNegative && <TrendingDown sx={{ fontSize: 18, color: 'error.main' }} />}
            <Typography
              variant="body2"
              sx={{
                color: isPositive ? 'success.main' : isNegative ? 'error.main' : 'text.secondary',
                fontWeight: 600,
              }}
            >
              {isPositive && '+'}{change}% {changeLabel}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default StatCard;
