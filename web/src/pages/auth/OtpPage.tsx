import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import {
  Box,
  Typography,
  TextField,
  Button,
  Stack,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { Smartphone, Shield, ArrowLeft, RotateCcw } from 'lucide-react';

export default function OtpPage() {
  const [otp, setOtp] = useState('');
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const identifier =
    searchParams.get('identifier') || 'your registered email/phone';

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
    setCanResend(true);
  }, [timer]);

  const handleResend = () => {
    setTimer(60);
    setCanResend(false);
    toast.success('OTP resent successfully');
  };

  const handleVerify = () => {
    if (otp.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP');
      return;
    }
    toast.success('OTP verified successfully');
    navigate('/');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Box textAlign="center" mb={4}>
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
            bgcolor: theme.palette.mode === 'dark'
              ? 'rgba(59,130,246,0.1)'
              : '#EFF6FF',
            color: 'primary.main',
          }}
        >
          <Shield size={40} />
        </Box>
        <Typography variant="h4" fontWeight={700}>
          Verify OTP
        </Typography>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="center"
          spacing={1}
          sx={{ mt: 1 }}
        >
          <Smartphone size={16} />
          <Typography variant="body2" color="text.secondary">
            Code sent to {identifier}
          </Typography>
        </Stack>
      </Box>

      <Stack spacing={3}>
        <TextField
          value={otp}
          onChange={(e) =>
            setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))
          }
          placeholder="000000"
          inputProps={{
            maxLength: 6,
            style: {
              textAlign: 'center',
              fontSize: isMobile ? 28 : 32,
              letterSpacing: '0.5em',
              fontWeight: 700,
              fontFamily: 'monospace',
            },
          }}
          sx={{
            maxWidth: 320,
            mx: 'auto',
            '& .MuiOutlinedInput-root': {
              borderRadius: 3,
            },
          }}
          fullWidth
        />

        <Button
          variant="contained"
          size="large"
          fullWidth
          onClick={handleVerify}
          disabled={otp.length !== 6}
          sx={{ py: 1.5 }}
        >
          Verify OTP
        </Button>

        <Box textAlign="center">
          {!canResend ? (
            <Typography variant="body2" color="text.disabled">
              Resend code in{' '}
              <Typography
                component="span"
                variant="body2"
                fontWeight={600}
                color="text.primary"
              >
                {timer}s
              </Typography>
            </Typography>
          ) : (
            <Button
              onClick={handleResend}
              startIcon={<RotateCcw size={16} />}
              sx={{ fontWeight: 600 }}
            >
              Resend OTP
            </Button>
          )}
        </Box>

        <Button
          onClick={() => navigate('/login')}
          startIcon={<ArrowLeft size={16} />}
          sx={{ color: 'text.secondary' }}
        >
          Back to Sign In
        </Button>
      </Stack>
    </motion.div>
  );
}
