import { useState, useRef } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/providers/ThemeProvider';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Badge from '@mui/material/Badge';
import Avatar from '@mui/material/Avatar';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Divider from '@mui/material/Divider';
import Fade from '@mui/material/Fade';
import Button from '@mui/material/Button';
import { useTheme as useMuiTheme } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import SettingsIcon from '@mui/icons-material/Settings';
import PersonIcon from '@mui/icons-material/Person';
import LogoutIcon from '@mui/icons-material/Logout';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const muiTheme = useMuiTheme();
  const [profileOpen, setProfileOpen] = useState(false);
  const profileAnchorRef = useRef<HTMLButtonElement>(null);
  const [notifications] = useState(3);
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <Box
      component="header"
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        display: 'flex',
        alignItems: 'center',
        height: 64,
        gap: 2,
        borderBottom: '1px solid',
        borderColor: 'divider',
        bgcolor: 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(20px)',
        px: { xs: 2, lg: 3 },
        ...(muiTheme.palette.mode === 'dark' && {
          bgcolor: 'rgba(15,23,42,0.8)',
        }),
      }}
    >
      {onMenuClick && (
        <IconButton onClick={onMenuClick} sx={{ display: { lg: 'none' }, borderRadius: 1.5 }}>
          <MenuIcon />
        </IconButton>
      )}

      <Box sx={{ flex: 1 }} />

      {/* Search */}
      <Box
        sx={{
          display: { xs: 'none', sm: 'flex' },
          alignItems: 'center',
          gap: 1,
          px: 2,
          py: 1,
          bgcolor: 'action.hover',
          borderRadius: 2,
          transition: 'all 0.2s',
          border: '1px solid',
          borderColor: searchFocused ? 'primary.main' : 'transparent',
          boxShadow: searchFocused ? '0 0 0 3px rgba(37,99,235,0.15)' : 'none',
        }}
      >
        <SearchIcon sx={{ fontSize: 16, color: 'text.disabled' }} />
        <Box
          component="input"
          type="text"
          placeholder="Search..."
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          sx={{
            bgcolor: 'transparent',
            border: 'none',
            outline: 'none',
            fontSize: '0.875rem',
            width: 192,
            color: 'text.primary',
            '&::placeholder': { color: 'text.disabled' },
          }}
        />
      </Box>

      {/* Theme Toggle */}
      <IconButton onClick={toggleTheme} sx={{ borderRadius: 1.5, color: 'text.secondary' }}>
        {theme === 'dark' ? <LightModeIcon sx={{ fontSize: 18 }} /> : <DarkModeIcon sx={{ fontSize: 18 }} />}
      </IconButton>

      {/* Notifications */}
      <IconButton sx={{ borderRadius: 1.5, color: 'text.secondary' }}>
        <Badge
          variant="dot"
          color="error"
          invisible={notifications === 0}
          sx={{ '& .MuiBadge-dot': { width: 8, height: 8, borderRadius: '50%', top: 2, right: 2 } }}
        >
          <NotificationsIcon sx={{ fontSize: 18 }} />
        </Badge>
      </IconButton>

      {/* Profile */}
      {user && (
        <Box>
          <Button
            ref={profileAnchorRef}
            onClick={() => setProfileOpen(!profileOpen)}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              p: 0.75,
              borderRadius: 2,
              textTransform: 'none',
              color: 'text.primary',
              '&:hover': { bgcolor: 'action.hover' },
            }}
          >
            <Avatar
              sx={{
                width: 32,
                height: 32,
                bgcolor: 'primary.main',
                fontSize: '0.8125rem',
                fontWeight: 600,
              }}
            >
              {user.name?.charAt(0) || 'U'}
            </Avatar>
            <Box sx={{ display: { xs: 'none', md: 'block' }, textAlign: 'left' }}>
              <Typography variant="body2" fontWeight={600} lineHeight={1.2}>
                {user.name}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
                {user.role}
              </Typography>
            </Box>
            <ExpandMoreIcon sx={{ display: { xs: 'none', md: 'block' }, fontSize: 16, color: 'text.disabled' }} />
          </Button>
          <Menu
            open={profileOpen}
            anchorEl={profileAnchorRef.current}
            onClose={() => setProfileOpen(false)}
            TransitionComponent={Fade}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            slotProps={{
              paper: {
                sx: {
                  mt: 0.5,
                  minWidth: 180,
                  borderRadius: 2,
                  border: '1px solid',
                  borderColor: 'divider',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
                },
              },
            }}
          >
            <MenuItem onClick={() => setProfileOpen(false)} sx={{ borderRadius: 1.5, mx: 0.5 }}>
              <PersonIcon sx={{ fontSize: 18, mr: 1.5 }} /> Profile
            </MenuItem>
            <MenuItem onClick={() => setProfileOpen(false)} sx={{ borderRadius: 1.5, mx: 0.5 }}>
              <SettingsIcon sx={{ fontSize: 18, mr: 1.5 }} /> Settings
            </MenuItem>
            <Divider sx={{ mx: 1, my: 0.5 }} />
            <MenuItem onClick={() => { setProfileOpen(false); logout(); }} sx={{ borderRadius: 1.5, mx: 0.5, color: 'error.main' }}>
              <LogoutIcon sx={{ fontSize: 18, mr: 1.5 }} /> Logout
            </MenuItem>
          </Menu>
        </Box>
      )}
    </Box>
  );
}
