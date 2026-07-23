import { Button, type ButtonProps, useTheme } from '@mui/material';

interface PremiumButtonProps extends ButtonProps {
  gradient?: boolean;
}

export function PremiumButton({ gradient, sx, children, ...props }: PremiumButtonProps) {
  const theme = useTheme();

  return (
    <Button
      {...props}
      sx={{
        ...(gradient && {
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.accent?.main || '#10B981'} 100%)`,
          color: '#fff',
          border: 'none',
          '&:hover': {
            background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${(theme.palette.accent as any)?.dark || '#059669'} 100%)`,
            boxShadow: '0 8px 25px rgba(37,99,235,0.35)',
          },
        }),
        ...sx,
      }}
    >
      {children}
    </Button>
  );
}
