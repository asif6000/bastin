import { type ReactNode } from 'react';
import { Card, type CardProps, useTheme } from '@mui/material';

interface PremiumCardProps extends Omit<CardProps, 'sx'> {
  glass?: boolean;
  gradient?: boolean;
  sx?: CardProps['sx'];
}

export function PremiumCard({ children, glass, gradient, onClick, sx, ...props }: PremiumCardProps) {
  const theme = useTheme();

  return (
    <Card
      onClick={onClick}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        ...(glass && {
          backgroundColor: theme.palette.glass.light,
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: `1px solid ${theme.palette.glass.border}`,
        }),
        ...(gradient && {
          background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.accent?.main || '#10B981'})`,
          color: '#fff',
          '& .MuiTypography-root': { color: '#fff' },
        }),
        ...(onClick && { cursor: 'pointer' }),
        transition: 'all 0.3s ease',
        '&:hover': {
          ...(glass && {
            boxShadow: '0 8px 32px rgba(37,99,235,0.12)',
            borderColor: theme.palette.primary.main,
          }),
          ...(gradient && {
            boxShadow: '0 8px 32px rgba(37,99,235,0.3)',
            transform: 'translateY(-2px)',
          }),
          ...(!glass && !gradient && {
            boxShadow: '0 8px 32px rgba(37,99,235,0.12)',
          }),
        },
        ...sx,
      }}
      {...props}
    >
      {children}
    </Card>
  );
}
