import { Link as RouterLink, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import Paper from '@mui/material/Paper';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import { styled, useTheme } from '@mui/material/styles';
import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Search';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import PersonIcon from '@mui/icons-material/Person';

const navItems = [
  { label: 'Home', icon: HomeIcon, href: '/' },
  { label: 'Services', icon: SearchIcon, href: '/services' },
  { label: 'Bookings', icon: CalendarMonthIcon, href: '/bookings' },
  { label: 'Wallet', icon: AccountBalanceWalletIcon, href: '/wallet' },
  { label: 'Profile', icon: PersonIcon, href: '/profile' },
];

export function MobileNav() {
  const location = useLocation();
  const { isAuthenticated } = useAuthStore();
  const theme = useTheme();

  if (!isAuthenticated) return null;

  const currentValue = navItems.findIndex(
    (item) => location.pathname === item.href ||
      (item.href !== '/' && location.pathname.startsWith(item.href))
  );

  return (
    <Paper
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1100,
        display: { lg: 'none' },
        boxShadow: '0 -4px 20px rgba(0,0,0,0.05)',
        bgcolor: 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(24px)',
        borderTop: '1px solid rgba(226,232,240,0.5)',
        ...(theme.palette.mode === 'dark' && {
          bgcolor: 'rgba(15,23,42,0.8)',
          borderTop: '1px solid rgba(30,41,59,0.5)',
        }),
      }}
      elevation={0}
    >
      <BottomNavigation
        value={currentValue >= 0 ? currentValue : false}
        showLabels
        sx={{
          background: 'transparent',
          height: 64,
        }}
      >
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          const active = currentValue === idx;

          return (
            <BottomNavigationAction
              key={item.href}
              component={RouterLink}
              to={item.href}
              label={item.label}
              icon={
                <Icon
                  sx={{
                    fontSize: 20,
                    color: active ? 'primary.main' : 'text.disabled',
                  }}
                />
              }
              sx={{
                minWidth: 60,
                padding: '6px 12px',
                borderRadius: 2,
                margin: '4px 2px',
                transition: 'all 0.2s',
                color: active ? 'primary.main' : 'text.disabled',
                bgcolor: active ? 'rgba(37,99,235,0.08)' : 'transparent',
                '& .MuiBottomNavigationAction-label': {
                  fontSize: '0.625rem',
                  fontWeight: active ? 700 : 500,
                  marginTop: 2,
                },
              }}
            />
          );
        })}
      </BottomNavigation>
    </Paper>
  );
}
