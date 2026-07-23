import { type ReactNode } from 'react';
import { Paper, type PaperProps, useTheme, keyframes } from '@mui/material';

interface GlassCardProps extends Omit<PaperProps, 'sx'> {
  children: ReactNode;
  blur?: number;
  sx?: PaperProps['sx'];
}

const borderGlow = keyframes`
  0%, 100% { border-color: rgba(37,99,235,0.2); }
  50% { border-color: rgba(37,99,235,0.6); }
`;

export function GlassCard({ children, blur = 20, sx, ...props }: GlassCardProps) {
  const theme = useTheme();

  return (
    <Paper
      elevation={0}
      sx={{
        backgroundColor: theme.palette.glass.light,
        backdropFilter: `blur(${blur}px)`,
        WebkitBackdropFilter: `blur(${blur}px)`,
        border: `1px solid ${theme.palette.glass.border}`,
        borderRadius: theme.shape.borderRadius,
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.4s ease',
        '&:hover': {
          animation: `${borderGlow} 2s ease-in-out infinite`,
          boxShadow: '0 8px 32px rgba(37,99,235,0.15)',
          transform: 'translateY(-4px)',
        },
        ...sx,
      }}
      {...props}
    >
      {children}
    </Paper>
  );
}
