import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

export default function ErrorPage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg dark:bg-dark-bg p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-lg"
      >
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="mx-auto mb-8 flex h-32 w-32 items-center justify-center rounded-3xl bg-danger/10"
        >
          <AlertTriangle className="h-16 w-16 text-danger" />
        </motion.div>
        <h1 className="text-6xl font-black text-secondary-900 dark:text-white mb-4">500</h1>
        <p className="text-xl font-semibold text-secondary-700 dark:text-secondary-300 mb-2">Something Went Wrong</p>
        <p className="text-secondary-500 dark:text-secondary-400 mb-8 leading-relaxed">
          An unexpected error occurred. Please try again later.
        </p>
        <div className="flex gap-3 justify-center">
          <Button onClick={() => window.location.reload()} variant="outline" icon={<RotateCcw className="h-4 w-4" />}>
            Retry
          </Button>
          <Button onClick={() => navigate('/')} icon={<Home className="h-4 w-4" />}>
            Go Home
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
