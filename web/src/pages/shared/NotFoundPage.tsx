import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Home, Search } from 'lucide-react';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg dark:bg-dark-bg p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-lg"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          className="mx-auto mb-8 flex h-32 w-32 items-center justify-center rounded-3xl bg-primary-50 dark:bg-primary-500/10"
        >
          <Search className="h-16 w-16 text-primary-500" />
        </motion.div>
        <h1 className="text-6xl font-black text-secondary-900 dark:text-white mb-4">404</h1>
        <p className="text-xl font-semibold text-secondary-700 dark:text-secondary-300 mb-2">Page Not Found</p>
        <p className="text-secondary-500 dark:text-secondary-400 mb-8 leading-relaxed">
          Oops! The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Button onClick={() => navigate('/')} size="lg" icon={<Home className="h-4 w-4" />}>
          Go Home
        </Button>
      </motion.div>
    </div>
  );
}
