import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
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
  Shield,
  AlertCircle,
} from 'lucide-react';

export default function AdminLoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { user, isAuthenticated, login, logout } = useAuthStore();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    if (isAuthenticated) {
      if (user?.role === 'admin') {
        navigate('/admin');
      } else {
        // If a customer or seller is logged in, log them out to allow admin login
        logout();
      }
    }
  }, [isAuthenticated, user, navigate, logout]);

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
      if (res.user.role !== 'admin') {
        toast.error('Access Denied: Only administrators can access this panel.');
        return;
      }
      login(res.user, res.access_token, res.refresh_token);
      toast.success(`Welcome to Admin Control Panel, ${res.user.name}!`);
      navigate('/admin');
    } catch (err: any) {
      toast.error(
        err?.response?.data?.message || err?.message || 'Invalid credentials'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
        p: 3,
      }}
    >
      <Box sx={{ width: '100%', maxWidth: 450 }}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Box textAlign="center" mb={4}>
            <Box
              sx={{
                mx: 'auto',
                mb: 2,
                width: 72,
                height: 72,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, #ef4444, #b91c1c)',
                color: '#fff',
                boxShadow: '0 8px 32px rgba(239, 68, 68, 0.3)',
              }}
            >
              <Shield size={36} />
            </Box>
            <Typography variant="h4" fontWeight={800} color="white" sx={{ letterSpacing: '0.5px' }}>
              BASTIN ADMIN
            </Typography>
            <Typography
              variant="body2"
              color="grey.400"
              sx={{ mt: 1, fontWeight: 500 }}
            >
              Authorized Personnel Access Only
            </Typography>
          </Box>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <Paper
            elevation={24}
            sx={{
              p: isMobile ? 3 : 4,
              borderRadius: 4,
              backgroundColor: 'rgba(30, 41, 59, 0.7)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
            }}
          >
            <form onSubmit={handleSubmit(onSubmit)}>
              <Stack spacing={3}>
                <TextField
                  label="Admin Email"
                  type="email"
                  placeholder="admin@bastin.com"
                  fullWidth
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  {...register('email')}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <Mail size={18} color="#94a3b8" />
                        </InputAdornment>
                      ),
                    },
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: 'white',
                      '& fieldset': {
                        borderColor: 'rgba(255, 255, 255, 0.2)',
                      },
                      '&:hover fieldset': {
                        borderColor: '#ef4444',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#ef4444',
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: '#94a3b8',
                      '&.Mui-focused': {
                        color: '#ef4444',
                      },
                    },
                    '& .MuiFormHelperText-root': {
                      color: '#f87171',
                    },
                  }}
                />

                <TextField
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  fullWidth
                  error={!!errors.password}
                  helperText={errors.password?.message}
                  {...register('password')}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock size={18} color="#94a3b8" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                            size="small"
                            sx={{ color: '#94a3b8' }}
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
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: 'white',
                      '& fieldset': {
                        borderColor: 'rgba(255, 255, 255, 0.2)',
                      },
                      '&:hover fieldset': {
                        borderColor: '#ef4444',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#ef4444',
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: '#94a3b8',
                      '&.Mui-focused': {
                        color: '#ef4444',
                      },
                    },
                    '& .MuiFormHelperText-root': {
                      color: '#f87171',
                    },
                  }}
                />

                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    p: 1.5,
                    borderRadius: 2,
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    border: '1px solid rgba(239, 68, 68, 0.2)',
                  }}
                >
                  <AlertCircle size={16} color="#f87171" style={{ flexShrink: 0 }} />
                  <Typography variant="caption" color="#f87171" sx={{ fontWeight: 500 }}>
                    This is a secure system. All actions are logged and audited.
                  </Typography>
                </Box>

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  fullWidth
                  disabled={isLoading}
                  sx={{
                    background: 'linear-gradient(135deg, #ef4444, #b91c1c)',
                    color: 'white',
                    py: 1.5,
                    fontWeight: 700,
                    letterSpacing: '0.5px',
                    boxShadow: '0 4px 14px rgba(239, 68, 68, 0.4)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #f87171, #dc2626)',
                      boxShadow: '0 6px 20px rgba(239, 68, 68, 0.6)',
                    },
                    '&.Mui-disabled': {
                      background: 'rgba(239, 68, 68, 0.3)',
                      color: 'rgba(255, 255, 255, 0.5)',
                    },
                  }}
                >
                  {isLoading ? 'Authenticating...' : 'Secure Login'}
                  <ArrowRight size={18} style={{ marginLeft: 8 }} />
                </Button>
              </Stack>
            </form>
          </Paper>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Box textAlign="center" mt={3}>
            <Button
              variant="text"
              size="small"
              onClick={() => navigate('/')}
              sx={{
                color: '#94a3b8',
                '&:hover': { color: 'white' },
                textTransform: 'none',
                fontWeight: 500,
              }}
            >
              ← Back to Homepage
            </Button>
          </Box>
        </motion.div>
      </Box>
    </Box>
  );
}
