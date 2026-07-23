import { Outlet, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useAuthStore } from '@/store/authStore';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ShieldIcon from '@mui/icons-material/Shield';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import StarIcon from '@mui/icons-material/Star';

const floatingIcons = [
  { Icon: AutoAwesomeIcon, x: '10%', y: '20%', delay: 0 },
  { Icon: ShieldIcon, x: '85%', y: '30%', delay: 0.5 },
  { Icon: AccessTimeIcon, x: '15%', y: '70%', delay: 1 },
  { Icon: StarIcon, x: '80%', y: '75%', delay: 1.5 },
];

export default function AuthLayout() {
  const { isAuthenticated } = useAuthStore();
  const theme = useTheme();
  const isLg = useMediaQuery(theme.breakpoints.up('lg'));

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {isLg && (
        <Box
          sx={{
            width: '50%',
            background: 'linear-gradient(135deg, #2563EB, #1D4ED8, #0F172A)',
            p: 6,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')`,
            }}
          />
          <motion.div
            style={{
              position: 'absolute',
              width: 288,
              height: 288,
              borderRadius: '50%',
              background: '#3B82F6',
              filter: 'blur(80px)',
              opacity: 0.3,
              top: -80,
              right: -80,
            }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            style={{
              position: 'absolute',
              width: 192,
              height: 192,
              borderRadius: '50%',
              background: '#1E293B',
              filter: 'blur(80px)',
              opacity: 0.2,
              bottom: -64,
              left: -64,
            }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          {floatingIcons.map(({ Icon, x, y, delay }) => (
            <motion.div
              key={Icon.name}
              style={{
                position: 'absolute',
                color: 'rgba(255,255,255,0.1)',
                left: x,
                top: y,
              }}
              animate={{ y: [0, -20, 0], opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay }}
            >
              <Icon sx={{ fontSize: 48 }} />
            </motion.div>
          ))}
          <Box sx={{ position: 'relative', zIndex: 10, maxWidth: 448, textAlign: 'center' }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              style={{
                display: 'inline-flex',
                width: 80,
                height: 80,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 24,
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.2)',
                boxShadow: '0 25px 50px rgba(0,0,0,0.25)',
                marginBottom: 32,
              }}
            >
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <Typography variant="h2" sx={{ color: 'white', fontWeight: 900, mb: 2, fontSize: '2.25rem' }}>
                HomeServ
              </Typography>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <Typography sx={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.125rem', lineHeight: 1.75, maxWidth: 420, mx: 'auto' }}>
                Premium home services at your doorstep. Book trusted professionals for all your home service needs.
              </Typography>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2, mt: 6 }}>
                {['AC Repair', 'Plumbing', 'Cleaning', 'Electrical', 'Painting', 'Carpentry'].map((s, i) => (
                  <motion.div
                    key={s}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.08, duration: 0.4 }}
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.15)' }}
                    style={{
                      borderRadius: 16,
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(4px)',
                      padding: '10px 12px',
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      color: 'rgba(255,255,255,0.9)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      transition: 'all 0.3s',
                      textAlign: 'center',
                    }}
                  >
                    {s}
                  </motion.div>
                ))}
              </Box>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 24,
                marginTop: 40,
                color: 'rgba(255,255,255,0.4)',
                fontSize: '0.75rem',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <ShieldIcon sx={{ fontSize: 14 }} /> Verified
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <AccessTimeIcon sx={{ fontSize: 14 }} /> 24/7 Support
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <StarIcon sx={{ fontSize: 14 }} /> 4.8 Rating
              </Box>
            </motion.div>
          </Box>
        </Box>
      )}

      <Box
        sx={{
          width: isLg ? '50%' : '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 3, sm: 4 },
          background: 'linear-gradient(to bottom, #FFFFFF, #F8FAFC)',
          ...(theme.palette.mode === 'dark' && {
            background: 'linear-gradient(to bottom, #0F172A, #020617)',
          }),
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{ width: '100%', maxWidth: 448 }}
        >
          {!isLg && (
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Box
                sx={{
                  display: 'inline-flex',
                  width: 56,
                  height: 56,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 2,
                  bgcolor: 'primary.main',
                  color: 'white',
                  mb: 2,
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 700, color: 'secondary.main' }}>
                HomeServ
              </Typography>
            </Box>
          )}
          <Outlet />
        </motion.div>
      </Box>
    </Box>
  );
}
