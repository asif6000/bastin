import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import { Navbar } from './Navbar';
import { MobileNav } from './MobileNav';
import { BackToTop } from '@/components/shared/BackToTop';
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';

const noNavbarPaths = ['/login', '/register', '/otp', '/forgot-password', '/reset-password'];

export default function CustomerLayout() {
  const location = useLocation();
  const showNavbar = !noNavbarPaths.some(p => location.pathname.startsWith(p));

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', flexDirection: 'column', bgcolor: 'background.default' }}>
      {showNavbar && <Navbar />}
      <Box component="main" sx={{ flex: 1 }}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          <Outlet />
        </motion.div>
      </Box>
      <MobileNav />
      <BackToTop />
      <WhatsAppButton />
    </Box>
  );
}
