import { motion } from 'framer-motion';
import { ServerCrash, RefreshCw } from 'lucide-react';
import { Button } from './button';

export default function ServerError({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', duration: 0.5 }}
      >
        <div className="mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-danger-light/10 dark:bg-danger-500/10">
          <ServerCrash className="h-16 w-16 text-danger" />
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-2xl font-bold text-secondary-800 dark:text-white">
          Server Error
        </h2>
        <p className="mt-3 max-w-md text-secondary-500 dark:text-secondary-400">
          Something went wrong on our end. Our team has been notified. Please try again in a moment.
        </p>
        {onRetry && (
          <div className="mt-8">
            <Button onClick={onRetry} icon={<RefreshCw className="h-4 w-4" />}>
              Try Again
            </Button>
          </div>
        )}
      </motion.div>
    </div>
  );
}