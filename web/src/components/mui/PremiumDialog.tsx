import { type ReactNode } from 'react';
import {
  Dialog,
  type DialogProps,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  useTheme,
  Slide,
  type SlideProps,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const Transition = (props: SlideProps) => <Slide direction="up" {...props} />;

interface PremiumDialogProps extends Omit<DialogProps, 'sx'> {
  title?: string;
  onClose: () => void;
  children: ReactNode;
  actions?: ReactNode;
  glass?: boolean;
}

export function PremiumDialog({
  title,
  onClose,
  children,
  actions,
  glass,
  ...props
}: PremiumDialogProps) {
  const theme = useTheme();

  return (
    <Dialog
      onClose={onClose}
      TransitionComponent={Transition}
      TransitionProps={{ timeout: 300 }}
      sx={{
        '& .MuiDialog-paper': {
          borderRadius: 3,
          ...(glass && {
            backgroundColor: theme.palette.glass.light,
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: `1px solid ${theme.palette.glass.border}`,
          }),
        },
        '& .MuiBackdrop-root': {
          backdropFilter: 'blur(4px)',
          backgroundColor: 'rgba(0,0,0,0.3)',
        },
      }}
      {...props}
    >
      {title && (
        <DialogTitle sx={{ m: 0, p: 3, pb: 1, fontWeight: 700, fontSize: '1.25rem' }}>
          {title}
          <IconButton
            aria-label="close"
            onClick={onClose}
            sx={{ position: 'absolute', right: 12, top: 12, color: 'text.secondary' }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
      )}
      <DialogContent sx={{ p: 3, pt: title ? 1 : 3 }}>{children}</DialogContent>
      {actions && (
        <DialogActions sx={{ p: 3, pt: 0, gap: 1 }}>
          {actions}
        </DialogActions>
      )}
    </Dialog>
  );
}
