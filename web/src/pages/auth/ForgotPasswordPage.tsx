import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { forgotPasswordSchema } from '@/lib/validators';
import { authApi } from '@/api/auth.api';
import { toast } from 'sonner';
import {
  Box,
  Typography,
  TextField,
  Button,
  InputAdornment,
  Stack,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { z } from 'zod';
import { Mail, ArrowLeft, SendHorizonal, CheckCircle } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof forgotPasswordSchema>>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: z.infer<typeof forgotPasswordSchema>) => {
    setIsLoading(true);
    try {
      await authApi.forgotPassword(data);
      setSent(true);
      toast.success('Reset link sent to your email');
    } catch (err: any) {
      toast.error(
        err?.response?.data?.message || 'Failed to send reset email'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {sent ? (
        <Box textAlign="center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <Box
              sx={{
                mx: 'auto',
                mb: 3,
                width: 80,
                height: 80,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 4,
                bgcolor: `${theme.palette.success.main}18`,
                color: 'success.main',
              }}
            >
              <CheckCircle size={40} />
            </Box>
          </motion.div>
          <Typography variant="h4" fontWeight={700} mb={1}>
            Check Your Email
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={4}>
            We sent a password reset link to your email. Please check your
            inbox.
          </Typography>
          <Button
            component={Link}
            to="/login"
            startIcon={<ArrowLeft size={16} />}
            sx={{ fontWeight: 600 }}
          >
            Back to Sign In
          </Button>
        </Box>
      ) : (
        <>
          <Box textAlign="center" mb={4}>
            <Typography variant="h4" fontWeight={700}>
              Forgot Password?
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 1 }}
            >
              No worries, we&apos;ll send you a reset link
            </Typography>
          </Box>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={3}>
              <TextField
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                fullWidth
                error={!!errors.email}
                helperText={errors.email?.message as string}
                {...register('email')}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <Mail
                          size={18}
                          color={theme.palette.text.secondary}
                        />
                      </InputAdornment>
                    ),
                  },
                }}
              />
              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                disabled={isLoading}
                startIcon={<SendHorizonal size={18} />}
                sx={{ py: 1.5 }}
              >
                Send Reset Link
              </Button>
            </Stack>
          </form>
          <Button
            component={Link}
            to="/login"
            startIcon={<ArrowLeft size={16} />}
            fullWidth
            sx={{ mt: 3, color: 'text.secondary', fontWeight: 500 }}
          >
            Back to Sign In
          </Button>
        </>
      )}
    </motion.div>
  );
}
