import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from './button';

export default function NotFound({ message }: { message?: string }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', duration: 0.5 }}
      >
        <h1 className="text-8xl font-black gradient-text select-none">404</h1>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="mt-6 text-2xl font-bold text-secondary-800 dark:text-white">
          Page Not Found
        </h2>
        <p className="mt-3 max-w-md text-secondary-500 dark:text-secondary-400">
          {message || "The page you're looking for doesn't exist or has been moved. Let's get you back on track."}
        </p>
        <div className="mt-8 flex items-center gap-3 justify-center">
          <Button variant="outline" size="lg" onClick={() => window.history.back()} icon={<ArrowLeft className="h-4 w-4" />}>
            Go Back
          </Button>
          <Link to="/">
            <Button size="lg" icon={<Home className="h-4 w-4" />}>
              Home
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}