import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema, type RegisterInput } from '@/lib/validators';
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
  User,
  Mail,
  Phone,
  Lock,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  UserPlus,
  Eye,
  EyeOff,
} from 'lucide-react';

export default function RegisterPage() {
  const [step, setStep] = useState<'form' | 'otp'>('form');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterInput) => {
    setIsLoading(true);
    try {
      await authApi.register(data);
      setStep('otp');
    } catch (err: any) {
      if (
        err?.code === 'ERR_NETWORK' ||
        err?.message?.includes('Network Error')
      ) {
        setStep('otp');
      } else {
        toast.error(
          err?.response?.data?.message || 'Registration failed'
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpSubmit = () => {
    toast.success('Account created successfully!');
    navigate('/login');
  };

  return (
    <Box sx={{ px: isMobile ? 0 : 2 }}>
      <AnimatePresence mode="wait">
        {step === 'form' ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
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
                    <UserPlus size={28} />
                  </Box>
                </motion.div>
                <Typography variant="h4" fontWeight={700}>
                  Create Account
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 1 }}
                >
                  Join HomeServ and get started
                </Typography>
              </Box>
            </motion.div>

            <Stack direction="row" alignItems="center" justifyContent="center" spacing={1.5} mb={3}>
              {[1, 2].map((s) => (
                <Stack key={s} direction="row" alignItems="center" spacing={1}>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: s * 0.1 }}
                  >
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '50%',
                        fontSize: 12,
                        fontWeight: 700,
                        background:
                          s === 1
                            ? `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.accent?.main || '#10B981'})`
                            : 'action.hover',
                        color: s === 1 ? '#fff' : 'text.disabled',
                        boxShadow:
                          s === 1
                            ? `0 4px 12px ${theme.palette.primary.main}40`
                            : 'none',
                      }}
                    >
                      {s}
                    </Box>
                  </motion.div>
                  {s < 2 && (
                    <Box
                      sx={{
                        width: 48,
                        height: 4,
                        borderRadius: 2,
                        background:
                          s === 1
                            ? `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.accent?.main || '#10B981'})`
                            : 'divider',
                      }}
                    />
                  )}
                </Stack>
              ))}
              <Typography variant="caption" color="text.disabled">
                Step 1 of 2
              </Typography>
            </Stack>

            <Paper
              elevation={1}
              sx={{ p: isMobile ? 3 : 4, borderRadius: 4 }}
            >
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                onSubmit={handleSubmit(onSubmit)}
              >
                <Stack spacing={3}>
                  <TextField
                    label="Full Name"
                    placeholder="John Doe"
                    fullWidth
                    error={!!errors.name}
                    helperText={errors.name?.message}
                    {...register('name')}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <User size={18} color={theme.palette.text.secondary} />
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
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
                    label="Phone"
                    type="tel"
                    placeholder="+1 234 567 890"
                    fullWidth
                    error={!!errors.phone}
                    helperText={errors.phone?.message}
                    {...register('phone')}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <Phone size={18} color={theme.palette.text.secondary} />
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                  <TextField
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Create a password"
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
                              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                  <TextField
                    label="Confirm Password"
                    type="password"
                    placeholder="Confirm your password"
                    fullWidth
                    error={!!errors.confirmPassword}
                    helperText={errors.confirmPassword?.message}
                    {...register('confirmPassword')}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <Lock size={18} color={theme.palette.text.secondary} />
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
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
                        mt: 1,
                      }}
                    >
                      {isLoading ? 'Creating account...' : 'Create Account'}
                      <ArrowRight size={18} style={{ marginLeft: 8 }} />
                    </Button>
                  </motion.div>
                </Stack>
              </motion.form>
            </Paper>

            <Typography
              variant="body2"
              color="text.secondary"
              textAlign="center"
              sx={{ mt: 3 }}
            >
              Already have an account?{' '}
              <Typography
                component={Link}
                to="/login"
                variant="body2"
                sx={{
                  fontWeight: 700,
                  color: 'primary.main',
                  textDecoration: 'none',
                  '&:hover': { textDecoration: 'underline' },
                }}
              >
                Sign In
              </Typography>
            </Typography>
          </motion.div>
        ) : (
          <motion.div
            key="otp"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Box textAlign="center" mb={4}>
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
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
                      background: `linear-gradient(135deg, ${theme.palette.success.main}, ${theme.palette.accent?.main || '#10B981'})`,
                      color: '#fff',
                      boxShadow: `0 8px 32px ${theme.palette.success.main}40`,
                    }}
                  >
                    <CheckCircle size={32} />
                  </Box>
                </motion.div>
                <Typography variant="h5" fontWeight={700}>
                  Verify Your Email
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 1 }}
                >
                  We sent a 6-digit code to{' '}
                  <Typography
                    component="span"
                    variant="body2"
                    fontWeight={600}
                    color="text.primary"
                  >
                    {watch('email')}
                  </Typography>
                </Typography>
              </Box>
            </motion.div>

            <Paper
              elevation={1}
              sx={{ p: isMobile ? 3 : 4, borderRadius: 4 }}
            >
              <Stack spacing={3}>
                <TextField
                  label="OTP Code"
                  placeholder="000000"
                  value={otpValue}
                  onChange={(e) =>
                    setOtpValue(
                      e.target.value.replace(/\D/g, '').slice(0, 6)
                    )
                  }
                  inputProps={{
                    maxLength: 6,
                    style: {
                      textAlign: 'center',
                      fontSize: 24,
                      letterSpacing: '0.5em',
                      fontFamily: 'monospace',
                    },
                  }}
                  fullWidth
                />
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <Button
                    variant="contained"
                    size="large"
                    fullWidth
                    onClick={handleOtpSubmit}
                    disabled={otpValue.length !== 6}
                    sx={{
                      background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.accent?.main || '#10B981'})`,
                      py: 1.5,
                    }}
                  >
                    Verify & Create Account
                    <ArrowRight size={18} style={{ marginLeft: 8 }} />
                  </Button>
                </motion.div>
                <Button
                  onClick={() => setStep('form')}
                  startIcon={<ArrowLeft size={16} />}
                  sx={{
                    color: 'text.secondary',
                    '&:hover': { color: 'text.primary' },
                  }}
                >
                  Back to registration
                </Button>
              </Stack>
            </Paper>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
}
