import { Link as RouterLink, useLocation } from 'react-router-dom';
import { useState } from 'react';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ContentCutIcon from '@mui/icons-material/ContentCut';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PeopleIcon from '@mui/icons-material/People';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import DiamondIcon from '@mui/icons-material/Diamond';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import ReceiptIcon from '@mui/icons-material/Receipt';
import BarChartIcon from '@mui/icons-material/BarChart';
import StarIcon from '@mui/icons-material/Star';
import NotificationsIcon from '@mui/icons-material/Notifications';
import ArticleIcon from '@mui/icons-material/Article';
import SecurityIcon from '@mui/icons-material/Security';
import TimelineIcon from '@mui/icons-material/Timeline';
import SettingsIcon from '@mui/icons-material/Settings';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

interface MenuItem {
  label: string;
  icon: React.ElementType;
  href?: string;
  children?: { label: string; href: string }[];
}

const menuItems: MenuItem[] = [
  { label: 'Dashboard', icon: DashboardIcon, href: '/admin' },
  {
    label: 'Services', icon: ContentCutIcon, children: [
      { label: 'Categories', href: '/admin/categories' },
      { label: 'Sub Categories', href: '/admin/sub-categories' },
      { label: 'All Services', href: '/admin/services' },
    ]
  },
  {
    label: 'Bookings', icon: CalendarMonthIcon, children: [
      { label: 'All Bookings', href: '/admin/bookings' },
      { label: 'New Booking', href: '/admin/bookings/new' },
    ]
  },
  {
    label: 'Customers', icon: PeopleIcon, children: [
      { label: 'All Customers', href: '/admin/customers' },
    ]
  },
  {
    label: 'Employees', icon: ManageAccountsIcon, children: [
      { label: 'All Employees', href: '/admin/employees' },
      { label: 'Attendance', href: '/admin/employees/attendance' },
      { label: 'Salary', href: '/admin/employees/salary' },
    ]
  },
  {
    label: 'Areas', icon: LocationOnIcon, children: [
      { label: 'Cities', href: '/admin/cities' },
      { label: 'Zones', href: '/admin/zones' },
      { label: 'Coverage', href: '/admin/coverage' },
    ]
  },
  { label: 'Coupons', icon: LocalOfferIcon, href: '/admin/coupons' },
  { label: 'Offers', icon: CardGiftcardIcon, href: '/admin/offers' },
  { label: 'Subscriptions', icon: DiamondIcon, href: '/admin/subscriptions' },
  {
    label: 'Payments', icon: CreditCardIcon, children: [
      { label: 'Transactions', href: '/admin/payments' },
      { label: 'Wallet', href: '/admin/wallet' },
    ]
  },
  { label: 'Invoices', icon: ReceiptIcon, href: '/admin/invoices' },
  { label: 'Reports', icon: BarChartIcon, href: '/admin/reports' },
  { label: 'Reviews', icon: StarIcon, href: '/admin/reviews' },
  { label: 'Notifications', icon: NotificationsIcon, href: '/admin/notifications' },
  {
    label: 'CMS', icon: ArticleIcon, children: [
      { label: 'Hero Slider', href: '/admin/hero-slides' },
      { label: 'Blogs', href: '/admin/blogs' },
      { label: 'FAQ', href: '/admin/faq' },
      { label: 'Testimonials', href: '/admin/testimonials' },
      { label: 'Contacts', href: '/admin/contacts' },
    ]
  },
  { label: 'Roles', icon: SecurityIcon, href: '/admin/roles' },
  { label: 'Activity Logs', icon: TimelineIcon, href: '/admin/logs' },
  { label: 'Settings', icon: SettingsIcon, href: '/admin/settings' },
];

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const location = useLocation();
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['Services', 'Bookings']);

  const toggleExpand = (label: string) => {
    setExpandedMenus((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
    );
  };

  const isActive = (href: string) => location.pathname === href;
  const isParentActive = (item: MenuItem) => {
    if (item.href) return isActive(item.href);
    if (item.children) return item.children.some((c) => isActive(c.href));
    return false;
  };

  const sidebarWidth = collapsed ? 80 : 280;

  return (
    <Box
      sx={{
        width: sidebarWidth,
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        borderRight: '1px solid',
        borderColor: 'divider',
        bgcolor: 'background.paper',
        flexShrink: 0,
        position: 'relative',
        transition: 'width 0.3s ease',
      }}
    >
      {/* Logo */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          height: 64,
          px: collapsed ? 1 : 2,
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        {collapsed ? (
          <Box
            sx={{
              mx: 'auto',
              width: 36,
              height: 36,
              borderRadius: 2,
              background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
          </Box>
        ) : (
          <Box
            component={RouterLink}
            to="/admin"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              textDecoration: 'none',
              color: 'inherit',
            }}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: 2,
                background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </Box>
            <Box sx={{ fontSize: '1.125rem', fontWeight: 700, color: 'text.primary' }}>
              HomeServ
            </Box>
          </Box>
        )}
      </Box>

      {/* Menu Items */}
      <Box sx={{ flex: 1, overflowY: 'auto', py: 1.5, px: collapsed ? 1 : 1.5 }}>
        <List disablePadding sx={{ '& > .MuiListItemButton-root': { mb: 0.25 } }}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isParentActive(item);
            const expanded = expandedMenus.includes(item.label);

            if (item.children) {
              return (
                <Box key={item.label}>
                  <Tooltip title={collapsed ? item.label : ''} placement="right" disableHoverListener={!collapsed}>
                    <ListItemButton
                      selected={active}
                      onClick={() => {
                        if (collapsed) onToggle();
                        toggleExpand(item.label);
                      }}
                      sx={{
                        borderRadius: 2,
                        mx: 0.5,
                        mb: 0.25,
                        minHeight: 44,
                        px: collapsed ? 1.5 : 1.5,
                        '&.Mui-selected': {
                          bgcolor: 'primary.main',
                          color: 'white',
                          '&:hover': { bgcolor: 'primary.dark' },
                          '& .MuiListItemIcon-root': { color: 'white' },
                        },
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: collapsed ? 0 : 40, color: active ? 'inherit' : 'text.secondary' }}>
                        <Icon sx={{ fontSize: 20 }} />
                      </ListItemIcon>
                      {!collapsed && (
                        <>
                          <ListItemText
                            primary={item.label}
                            primaryTypographyProps={{ variant: 'body2', fontWeight: 500 }}
                          />
                          <ChevronRightIcon
                            sx={{
                              fontSize: 16,
                              color: active ? 'inherit' : 'text.disabled',
                              transition: 'transform 0.2s',
                              transform: expanded ? 'rotate(90deg)' : 'rotate(0deg)',
                            }}
                          />
                        </>
                      )}
                    </ListItemButton>
                  </Tooltip>
                  <Collapse in={!collapsed && expanded} timeout="auto" unmountOnExit>
                    <List disablePadding sx={{ pl: 4, pr: 1 }}>
                      {item.children.map((child) => (
                        <ListItemButton
                          key={child.href}
                          component={RouterLink}
                          to={child.href}
                          selected={isActive(child.href)}
                          sx={{
                            borderRadius: 1.5,
                            mb: 0.25,
                            py: 0.75,
                            '&.Mui-selected': {
                              bgcolor: 'primary.main',
                              color: 'white',
                              '&:hover': { bgcolor: 'primary.dark' },
                            },
                          }}
                        >
                          <ListItemText
                            primary={child.label}
                            primaryTypographyProps={{ variant: 'body2', fontWeight: isActive(child.href) ? 600 : 400 }}
                          />
                        </ListItemButton>
                      ))}
                    </List>
                  </Collapse>
                </Box>
              );
            }

            return (
              <Tooltip key={item.href} title={collapsed ? item.label : ''} placement="right" disableHoverListener={!collapsed}>
                <ListItemButton
                  component={RouterLink}
                  to={item.href!}
                  selected={active}
                  sx={{
                    borderRadius: 2,
                    mx: 0.5,
                    mb: 0.25,
                    minHeight: 44,
                    px: collapsed ? 1.5 : 1.5,
                    '&.Mui-selected': {
                      bgcolor: 'primary.main',
                      color: 'white',
                      '&:hover': { bgcolor: 'primary.dark' },
                      '& .MuiListItemIcon-root': { color: 'white' },
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: collapsed ? 0 : 40, color: active ? 'inherit' : 'text.secondary' }}>
                    <Icon sx={{ fontSize: 20 }} />
                  </ListItemIcon>
                  {!collapsed && (
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{ variant: 'body2', fontWeight: 500 }}
                    />
                  )}
                </ListItemButton>
              </Tooltip>
            );
          })}
        </List>
      </Box>

      {/* Toggle Button */}
      <IconButton
        onClick={onToggle}
        size="small"
        sx={{
          position: 'absolute',
          right: -14,
          top: '50%',
          transform: 'translateY(-50%)',
          width: 28,
          height: 28,
          bgcolor: 'background.paper',
          border: '1px solid',
          borderColor: 'divider',
          boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
          '&:hover': { bgcolor: 'action.hover' },
          zIndex: 1,
          '& .MuiSvgIcon-root': { fontSize: 16 },
        }}
      >
        {collapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
      </IconButton>
    </Box>
  );
}
