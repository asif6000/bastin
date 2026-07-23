import { Link as RouterLink, useLocation } from 'react-router-dom';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import HomeIcon from '@mui/icons-material/Home';

export function BreadcrumbNav() {
  const location = useLocation();
  const paths = location.pathname.split('/').filter(Boolean);

  if (paths.length === 0) return null;

  const breadcrumbs = paths.map((path, index) => {
    const href = '/' + paths.slice(0, index + 1).join('/');
    const label = path.replace(/-/g, ' ').replace(/_/g, ' ');
    return { href, label, isLast: index === paths.length - 1 };
  });

  return (
    <Breadcrumbs
      separator={<NavigateNextIcon sx={{ fontSize: 14 }} />}
      aria-label="breadcrumb"
      sx={{ mb: 1 }}
    >
      <Link
        component={RouterLink}
        to="/"
        underline="hover"
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 0.5,
          color: 'text.secondary',
          fontSize: '0.875rem',
          '&:hover': { color: 'text.primary' },
        }}
      >
        <HomeIcon sx={{ fontSize: 14 }} />
        <Typography variant="caption" sx={{ display: { xs: 'none', sm: 'inline' }, color: 'inherit' }}>
          Home
        </Typography>
      </Link>
      {breadcrumbs.map((crumb) => (
        crumb.isLast ? (
          <Typography
            key={crumb.href}
            variant="caption"
            sx={{ fontWeight: 600, color: 'text.primary', textTransform: 'capitalize' }}
          >
            {crumb.label}
          </Typography>
        ) : (
          <Link
            key={crumb.href}
            component={RouterLink}
            to={crumb.href}
            underline="hover"
            sx={{
              textTransform: 'capitalize',
              color: 'text.secondary',
              fontSize: '0.875rem',
              '&:hover': { color: 'text.primary' },
            }}
          >
            {crumb.label}
          </Link>
        )
      ))}
    </Breadcrumbs>
  );
}
