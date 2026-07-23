import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { GoogleMap } from '@/components/shared/GoogleMap';
import { Navigation, MapPin, Phone, ArrowRight } from 'lucide-react';

export default function RoutePage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Navigation</h1>
        <p className="text-sm text-secondary-400 mt-1">Get directions to customer</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <GoogleMap height="400px" address="123 Main St, New York" />
        </div>

        <div className="space-y-4">
          <Card className="p-5">
            <h2 className="font-semibold text-secondary-900 dark:text-white mb-3">Destination</h2>
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-primary-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-secondary-900 dark:text-white">123 Main St, Apt 4B</p>
                <p className="text-xs text-secondary-400">New York, NY 10001</p>
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="font-semibold text-secondary-900 dark:text-white mb-3">Customer</h2>
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-500/10 text-primary-600 font-semibold">JD</div>
              <div>
                <p className="text-sm font-semibold">John Doe</p>
                <a href="tel:+1555111111" className="text-xs text-primary-600">+1 (555) 111-1111</a>
              </div>
            </div>
            <Button className="w-full" variant="outline" icon={<Phone className="h-4 w-4" />}>
              Call Customer
            </Button>
          </Card>

          <Button className="w-full" size="lg" icon={<Navigation className="h-4 w-4" />}>
            Start Navigation
          </Button>
        </div>
      </div>
    </div>
  );
}
