import { useEffect, useState, type ReactNode } from 'react';
import { Card, CardContent, Typography, Box, useTheme } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';

type StatVariant = 'primary' | 'success' | 'warning' | 'error' | 'info' | 'default';

interface StatCardProps {
  icon?: ReactNode;
  value: number;
  label: string;
  trend?: number;
  trendLabel?: string;
  variant?: StatVariant;
  animate?: boolean;
  duration?: number;
  prefix?: string;
  suffix?: string;
}

const variantAccent: Record<StatVariant, string> = {
  primary: '#2563EB',
  success: '#22C55E',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#06B6D4',
  default: '#475569',
};

function useCountUp(end: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, start]);

  return count;
}

export function StatCard({
  icon,
  value,
  label,
  trend,
  trendLabel,
  variant = 'default',
  animate,
  duration = 1000,
  prefix = '',
  suffix = '',
}: StatCardProps) {
  const theme = useTheme();
  const accent = variantAccent[variant];
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (animate) setMounted(true);
    else setMounted(true);
  }, [animate]);

  const displayValue = animate ? useCountUp(value, duration, mounted) : value;

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: `1px solid ${theme.palette.divider}`,
        transition: 'all 0.3s ease',
        '&:hover': {
          boxShadow: '0 8px 32px rgba(37,99,235,0.1)',
          transform: 'translateY(-2px)',
          borderColor: accent,
        },
      }}
    >
      <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500, mb: 0.5 }}>
              {label}
            </Typography>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: 'text.primary',
                letterSpacing: '-0.02em',
              }}
            >
              {prefix}{displayValue.toLocaleString()}{suffix}
            </Typography>
          </Box>
          {icon && (
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: `${accent}15`,
                color: accent,
                flexShrink: 0,
              }}
            >
              {icon}
            </Box>
          )}
        </Box>
        {trend !== undefined && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 2 }}>
            {trend >= 0 ? (
              <TrendingUpIcon sx={{ fontSize: 16, color: '#22C55E' }} />
            ) : (
              <TrendingDownIcon sx={{ fontSize: 16, color: '#EF4444' }} />
            )}
            <Typography
              variant="caption"
              sx={{
                fontWeight: 700,
                color: trend >= 0 ? '#22C55E' : '#EF4444',
              }}
            >
              {trend >= 0 ? '+' : ''}{trend}%
            </Typography>
            {trendLabel && (
              <Typography variant="caption" sx={{ color: 'text.disabled', ml: 0.5 }}>
                {trendLabel}
              </Typography>
            )}
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
