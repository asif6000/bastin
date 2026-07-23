import { useAuthStore } from '@/store/authStore';
import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

interface RoleGuardProps {
  children: React.ReactNode;
  allowedRoles: string[];
}

export default function RoleGuard({ children, allowedRoles }: RoleGuardProps) {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  if (!user || !allowedRoles.includes(user.role)) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center justify-center min-h-screen bg-bg dark:bg-dark-bg p-8"
      >
        <div className="text-center max-w-md">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-danger/10">
            <ShieldAlert className="h-12 w-12 text-danger" />
          </div>
          <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-3">
            Access Denied
          </h1>
          <p className="text-secondary-500 dark:text-secondary-400 mb-8 leading-relaxed">
            You don&apos;t have permission to access this area. Please contact your administrator if you believe this is a mistake.
          </p>
          <div className="flex gap-3 justify-center">
            <Button variant="outline" onClick={() => navigate(-1)}>
              Go Back
            </Button>
            <Button onClick={() => navigate('/')}>
              Home
            </Button>
          </div>
        </div>
      </motion.div>
    );
  }

  return <>{children}</>;
}
