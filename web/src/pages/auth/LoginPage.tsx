import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, type LoginInput } from '@/lib/validators';
import { useAuthStore } from '@/store/authStore';
import { authApi } from '@/api/auth.api';
import { toast } from 'sonner';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Checkbox,
  FormControlLabel,
  Divider,
  Stack,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  LogIn,
} from 'lucide-react';

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginInput) => {
    setIsLoading(true);
    try {
      const res = await authApi.login(data);
      login(res.user, res.access_token, res.refresh_token);
      toast.success(`Welcome back, ${res.user.name}!`);
      const roleRedirect: Record<string, string> = {
        admin: '/admin',
        seller: '/seller',
        customer: '/',
      };
      navigate(roleRedirect[res.user.role] || '/');
    } catch (err: any) {
      toast.error(
        err?.response?.data?.message || err?.message || 'Invalid credentials'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box sx={{ px: isMobile ? 0 : 2 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Box textAlign="center" mb={4}>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              delay: 0.2,
              type: 'spring',
              stiffness: 200,
            }}
          >
            <Box
              sx={{
                mx: 'auto',
                mb: 2,
                width: 64,
                height: 64,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '16px',
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.accent?.main || '#10B981'})`,
                color: '#fff',
                boxShadow: `0 8px 32px ${theme.palette.primary.main}40`,
              }}
            >
              <LogIn size={28} />
            </Box>
          </motion.div>
          <Typography variant="h4" fontWeight={700}>
            Welcome Back
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 1 }}
          >
            Sign in to your account to continue
          </Typography>
        </Box>
      </motion.div>

      <Paper
        elevation={1}
        sx={{
          p: isMobile ? 3 : 4,
          borderRadius: 4,
        }}
      >
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          onSubmit={handleSubmit(onSubmit)}
        >
          <Stack spacing={3}>
            <TextField
              label="Email"
              type="email"
              placeholder="you@example.com"
              fullWidth
              error={!!errors.email}
              helperText={errors.email?.message}
              {...register('email')}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Mail size={18} color={theme.palette.text.secondary} />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <TextField
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              fullWidth
              error={!!errors.password}
              helperText={errors.password?.message}
              {...register('password')}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock size={18} color={theme.palette.text.secondary} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        size="small"
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
            >
              <FormControlLabel
                control={<Checkbox size="small" />}
                label={
                  <Typography variant="body2" color="text.secondary">
                    Remember me
                  </Typography>
                }
              />
              <Typography
                variant="body2"
                component={Link}
                to="/forgot-password"
                sx={{
                  fontWeight: 600,
                  color: 'primary.main',
                  textDecoration: 'none',
                  '&:hover': { textDecoration: 'underline' },
                }}
              >
                Forgot password?
              </Typography>
            </Stack>

            <motion.div
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                disabled={isLoading}
                sx={{
                  background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.accent?.main || '#10B981'})`,
                  py: 1.5,
                }}
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
                <ArrowRight size={18} style={{ marginLeft: 8 }} />
              </Button>
            </motion.div>
          </Stack>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Stack
            direction="row"
            alignItems="center"
            sx={{ my: 3 }}
          >
            <Divider sx={{ flex: 1 }} />
            <Typography
              variant="caption"
              color="text.disabled"
              sx={{ px: 2, textTransform: 'uppercase', letterSpacing: 1 }}
            >
              or continue with
            </Typography>
            <Divider sx={{ flex: 1 }} />
          </Stack>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
        >
          <Stack direction="row" spacing={2}>
            {[
              { icon: 'google', label: 'Google' },
              { icon: 'apple', label: 'Apple' },
            ].map(({ icon, label }) => (
              <motion.div
                key={label}
                style={{ flex: 1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={
                    icon === 'apple' ? (
                      <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                      </svg>
                    ) : (
                      <Mail size={18} />
                    )
                  }
                  sx={{ py: 1.25 }}
                >
                  {label}
                </Button>
              </motion.div>
            ))}
          </Stack>
        </motion.div>
      </Paper>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45, duration: 0.5 }}
      >
        <Typography
          variant="body2"
          color="text.secondary"
          textAlign="center"
          sx={{ mt: 3 }}
        >
          Don&apos;t have an account?{' '}
          <Typography
            component={Link}
            to="/register"
            variant="body2"
            sx={{
              fontWeight: 700,
              color: 'primary.main',
              textDecoration: 'none',
              '&:hover': { textDecoration: 'underline' },
            }}
          >
            Sign Up
          </Typography>
        </Typography>
      </motion.div>
    </Box>
  );
}
