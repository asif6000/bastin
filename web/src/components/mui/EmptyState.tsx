import { type ReactNode } from 'react';
import { Stack, Typography, Button, useTheme } from '@mui/material';
import InboxIcon from '@mui/icons-material/Inbox';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  const theme = useTheme();

  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      spacing={2}
      sx={{
        py: 8,
        px: 3,
        textAlign: 'center',
      }}
    >
      <Stack
        alignItems="center"
        justifyContent="center"
        sx={{
          width: 80,
          height: 80,
          borderRadius: 3,
          backgroundColor: theme.palette.mode === 'dark'
            ? 'rgba(255,255,255,0.05)'
            : 'rgba(15,23,42,0.04)',
          color: 'text.disabled',
        }}
      >
        {icon || <InboxIcon sx={{ fontSize: 36 }} />}
      </Stack>
      <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
        {title}
      </Typography>
      {description && (
        <Typography
          variant="body2"
          sx={{ color: 'text.secondary', maxWidth: 360 }}
        >
          {description}
        </Typography>
      )}
      {action && (
        <Button variant="contained" onClick={action.onClick} sx={{ mt: 1 }}>
          {action.label}
        </Button>
      )}
    </Stack>
  );
}
