import { Stack, CircularProgress, Typography, useTheme } from '@mui/material';

interface LoadingScreenProps {
  text?: string;
  fullScreen?: boolean;
  size?: number;
}

export function LoadingScreen({ text, fullScreen, size = 48 }: LoadingScreenProps) {
  const theme = useTheme();

  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      spacing={2}
      sx={{
        ...(fullScreen && {
          position: 'fixed',
          inset: 0,
          zIndex: theme.zIndex.modal + 1,
          backgroundColor: theme.palette.background.default,
        }),
        ...(!fullScreen && { minHeight: 300 }),
      }}
    >
      <CircularProgress
        size={size}
        thickness={4}
        sx={{
          color: theme.palette.primary.main,
          animationDuration: '1.2s',
        }}
      />
      {text && (
        <Typography
          variant="body2"
          sx={{
            color: 'text.secondary',
            fontWeight: 500,
            animation: 'pulse 1.5s ease-in-out infinite',
            '@keyframes pulse': {
              '0%, 100%': { opacity: 1 },
              '50%': { opacity: 0.5 },
            },
          }}
        >
          {text}
        </Typography>
      )}
    </Stack>
  );
}
