import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import Box from '@mui/material/Box';
import Sidebar from './Sidebar';
import { Header } from './Header';
import { BreadcrumbNav } from './BreadcrumbNav';
import { useSocketContext } from '@/providers/SocketProvider';

function AdminRealtimeListener() {
  const { on } = useSocketContext();

  useEffect(() => {
    const unsubNewBooking = on('booking:new', (data: any) => {
      const service = data?.service?.name || 'Service';
      toast.success(`New booking: ${service}`, { id: 'new-booking' });
    });

    const unsubStatusChange = on('booking:status-change', (data: any) => {
      const status = data?.status || 'updated';
      const id = data?.bookingId || '';
      toast(`Booking #${id.slice(-6)} is now ${status}`, { icon: '🔄' });
    });

    const unsubNotification = on('notification', (data: any) => {
      const title = data?.title || 'Notification';
      const message = data?.message || '';
      toast(message || title, { icon: '🔔' });
    });

    return () => {
      unsubNewBooking();
      unsubStatusChange();
      unsubNotification();
    };
  }, [on]);

  return null;
}

export default function AdminLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const location = useLocation();

  return (
    <>
      <AdminRealtimeListener />
      <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden', bgcolor: 'background.default' }}>
        <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
        <Box sx={{ display: 'flex', flex: 1, flexDirection: 'column', overflow: 'hidden' }}>
          <Header onMenuClick={() => setSidebarCollapsed(!sidebarCollapsed)} />
          <Box component="main" sx={{ flex: 1, overflowY: 'auto', p: 3 }}>
            <BreadcrumbNav />
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              style={{ marginTop: '16px' }}
            >
              <Outlet />
            </motion.div>
          </Box>
        </Box>
      </Box>
    </>
  );
}
