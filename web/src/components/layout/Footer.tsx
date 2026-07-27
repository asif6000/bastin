import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import MailIcon from '@mui/icons-material/Mail';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SendIcon from '@mui/icons-material/Send';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import ChatIcon from '@mui/icons-material/Chat';

const quickLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Categories', href: '/categories' },
  { label: 'Offers', href: '/offers' },
  { label: 'About Us', href: '/about' },
];

const services = [
  { label: 'AC Repair', href: '/services' },
  { label: 'Plumbing', href: '/services' },
  { label: 'Electrical', href: '/services' },
  { label: 'Cleaning', href: '/services' },
  { label: 'Painting', href: '/services' },
];

const support = [
  { label: 'Help Center', href: '/support' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'About Us', href: '/about' },
];

export function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        position: 'relative',
        bgcolor: '#0F172A',
        borderTop: '1px solid rgba(30,41,59,0.5)',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1ucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxnIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+PGcgZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIwLjAzIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4')`,
        }}
      />

      <Container maxWidth={false} sx={{ position: 'relative', maxWidth: 1280, px: { xs: 2, sm: 3, lg: 4 } }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr 1fr' }, gap: 6, py: 8 }}>
          <Box sx={{ gridColumn: { xs: '1', md: '1 / 3', lg: '1' } }}>
            <Box
              component={RouterLink}
              to="/"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                mb: 2,
                textDecoration: 'none',
                '&:hover .footer-logo-shadow': { boxShadow: '0 0 20px rgba(37,99,235,0.4)' },
              }}
            >
              <Box
                className="footer-logo-shadow"
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #2563EB, #3B82F6, #10B981)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 14px rgba(37,99,235,0.2)',
                  transition: 'box-shadow 0.3s',
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
              </Box>
              <Typography variant="h6" sx={{ color: 'white', fontWeight: 700 }}>
                HomeServ
              </Typography>
            </Box>
            <Typography
              sx={{
                color: 'rgba(148,163,184,1)',
                fontSize: '0.875rem',
                lineHeight: 1.7,
                maxWidth: 360,
                mb: 3,
              }}
            >
              Your trusted platform for premium home services. We connect you with verified professionals for all your home service needs.
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {[
                { icon: LocationOnIcon, text: '123 Service Lane, Downtown, NY 10001' },
                { icon: PhoneIcon, text: '+1 (555) 123-4567' },
                { icon: ChatIcon, text: '+1 (555) 987-6543', href: 'https://wa.me/15559876543' },
                { icon: MailIcon, text: 'hello@homeserv.com' },
              ].map((item, i) => (
                <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      width: 32,
                      height: 32,
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: 1.5,
                      bgcolor: 'rgba(30,41,59,1)',
                      '&:hover': { bgcolor: 'rgba(37,99,235,0.2)' },
                      transition: 'background-color 0.2s',
                    }}
                  >
                    <item.icon sx={{ fontSize: 16, color: '#3B82F6' }} />
                  </Box>
                  {item.href ? (
                    <Link
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      underline="hover"
                      sx={{ color: 'rgba(148,163,184,1)', fontSize: '0.875rem', cursor: 'pointer', '&:hover': { color: 'white' } }}
                    >
                      {item.text}
                    </Link>
                  ) : (
                    <Typography sx={{ color: 'rgba(148,163,184,1)', fontSize: '0.875rem', '&:hover': { color: 'white' }, transition: 'color 0.2s' }}>
                      {item.text}
                    </Typography>
                  )}
                </Box>
              ))}
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 3 }}>
              {[
                { icon: FacebookIcon, href: '#' },
                { icon: TwitterIcon, href: '#' },
                { icon: InstagramIcon, href: '#' },
                { icon: YouTubeIcon, href: '#' },
              ].map(({ icon: Icon, href }, i) => (
                <motion.a
                  key={i}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href={href}
                  style={{
                    display: 'flex',
                    width: 40,
                    height: 40,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 16,
                    backgroundColor: 'rgba(30,41,59,1)',
                    color: 'rgba(148,163,184,1)',
                    textDecoration: 'none',
                    transition: 'all 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'linear-gradient(135deg, #2563EB, #10B981)';
                    e.currentTarget.style.color = 'white';
                    e.currentTarget.style.boxShadow = '0 4px 14px rgba(37,99,235,0.25)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(30,41,59,1)';
                    e.currentTarget.style.color = 'rgba(148,163,184,1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <Icon sx={{ fontSize: 18 }} />
                </motion.a>
              ))}
            </Box>
          </Box>

          <Box>
            <Typography
              sx={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'white',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                mb: 2.5,
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              <Box sx={{ width: 16, height: 3, borderRadius: 1, bgcolor: 'primary.main' }} />
              Quick Links
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {quickLinks.map((link) => (
                <Link
                  key={link.label}
                  component={RouterLink}
                  to={link.href}
                  underline="none"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    color: 'rgba(148,163,184,1)',
                    fontSize: '0.875rem',
                    '&:hover': { color: 'white', '& .link-arrow': { transform: 'translateX(4px)' } },
                    transition: 'color 0.2s',
                  }}
                >
                  <ArrowForwardIcon className="link-arrow" sx={{ fontSize: 12, transition: 'transform 0.2s' }} />
                  {link.label}
                </Link>
              ))}
            </Box>
          </Box>

          <Box>
            <Typography
              sx={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'white',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                mb: 2.5,
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              <Box sx={{ width: 16, height: 3, borderRadius: 1, bgcolor: 'accent.main' }} />
              Services
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {services.map((s) => (
                <Link
                  key={s.label}
                  component={RouterLink}
                  to={s.href}
                  underline="none"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    color: 'rgba(148,163,184,1)',
                    fontSize: '0.875rem',
                    '&:hover': { color: 'white', '& .link-arrow': { transform: 'translateX(4px)' } },
                    transition: 'color 0.2s',
                  }}
                >
                  <ArrowForwardIcon className="link-arrow" sx={{ fontSize: 12, transition: 'transform 0.2s' }} />
                  {s.label}
                </Link>
              ))}
            </Box>
          </Box>

          <Box>
            <Typography
              sx={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'white',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                mb: 2.5,
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              <Box sx={{ width: 16, height: 3, borderRadius: 1, bgcolor: '#F59E0B' }} />
              Support
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 4 }}>
              {support.map((s) => (
                <Link
                  key={s.label}
                  component={RouterLink}
                  to={s.href}
                  underline="none"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    color: 'rgba(148,163,184,1)',
                    fontSize: '0.875rem',
                    '&:hover': { color: 'white', '& .link-arrow': { transform: 'translateX(4px)' } },
                    transition: 'color 0.2s',
                  }}
                >
                  <ArrowForwardIcon className="link-arrow" sx={{ fontSize: 12, transition: 'transform 0.2s' }} />
                  {s.label}
                </Link>
              ))}
            </Box>
            <Typography
              sx={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'white',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                mb: 1.5,
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              <Box sx={{ width: 16, height: 3, borderRadius: 1, bgcolor: '#06B6D4' }} />
              Newsletter
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField
                placeholder="Your email"
                variant="outlined"
                size="small"
                sx={{
                  flex: 1,
                  '& .MuiOutlinedInput-root': {
                    bgcolor: 'rgba(30,41,59,0.5)',
                    borderRadius: 2,
                    fontSize: '0.875rem',
                    color: 'white',
                    '& fieldset': { borderColor: 'rgba(51,65,85,1)' },
                    '&:hover fieldset': { borderColor: 'primary.main' },
                    '&.Mui-focused fieldset': { borderColor: 'primary.main' },
                  },
                  '& input::placeholder': { color: 'rgba(100,116,139,1)', opacity: 1 },
                }}
                slotProps={{
                  input: {
                    sx: { color: 'white' },
                  },
                }}
              />
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="contained"
                  sx={{
                    minWidth: 44,
                    height: 44,
                    borderRadius: 2,
                    background: 'linear-gradient(135deg, #2563EB, #10B981)',
                    '&:hover': { background: 'linear-gradient(135deg, #1D4ED8, #16A34A)' },
                    boxShadow: '0 4px 14px rgba(37,99,235,0.25)',
                  }}
                >
                  <SendIcon sx={{ fontSize: 16 }} />
                </Button>
              </motion.div>
            </Box>
          </Box>
        </Box>

        <Divider sx={{ borderColor: 'rgba(30,41,59,0.5)' }} />

        <Box
          sx={{
            py: 3,
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Typography sx={{ color: 'rgba(148,163,184,1)', fontSize: '0.875rem' }}>
            &copy; {new Date().getFullYear()} HomeServ. All rights reserved.
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Link component={RouterLink} to="/privacy" underline="hover" sx={{ color: 'rgba(148,163,184,1)', fontSize: '0.75rem', '&:hover': { color: 'white' } }}>
              Privacy Policy
            </Link>
            <Link component={RouterLink} to="/terms" underline="hover" sx={{ color: 'rgba(148,163,184,1)', fontSize: '0.75rem', '&:hover': { color: 'white' } }}>
              Terms of Service
            </Link>
            <Link component={RouterLink} to="/about" underline="hover" sx={{ color: 'rgba(148,163,184,1)', fontSize: '0.75rem', '&:hover': { color: 'white' } }}>
              About Us
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
