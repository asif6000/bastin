import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '@/components/shared/PageTransition';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import { NotificationItem } from '@/components/shared/NotificationItem';
import { Bell, BellOff, CheckCheck } from 'lucide-react';
import { toast } from 'sonner';
import type { Notification } from '@/types';

const initialNotifications: Notification[] = [
  { id: 'n1', type: 'success', title: 'Booking Confirmed', body: 'Your AC installation has been confirmed for Jan 15 at 10:00 AM', is_read: false, created_at: '2024-01-10T08:00:00' },
  { id: 'n2', type: 'info', title: 'Service Reminder', body: 'Your plumber will arrive in 30 minutes for pipe repair service', is_read: false, created_at: '2024-01-20T13:30:00' },
  { id: 'n3', type: 'info', title: 'Payment Successful', body: 'Your payment of $1,499 for AC Installation was successful', is_read: true, created_at: '2024-01-09T12:00:00' },
  { id: 'n4', type: 'success', title: 'Review Received', body: 'You received a 5-star review on your recent service!', is_read: true, created_at: '2024-01-08T10:00:00' },
  { id: 'n5', type: 'info', title: 'New Offer Available', body: 'Summer Special: 20% off on all AC services. Limited time!', is_read: false, created_at: '2024-01-07T09:00:00' },
  { id: 'n6', type: 'success', title: 'Referral Bonus', body: 'Your friend used your referral code. You earned $10 credit!', is_read: true, created_at: '2024-01-06T15:00:00' },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
    toast.success('All notifications marked as read');
  };

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, is_read: true } : n))
    );
  };

  const clearAll = () => {
    setNotifications([]);
    toast.success('All notifications cleared');
  };

  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Notifications</h1>
              {unreadCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex items-center justify-center h-6 min-w-[24px] px-1.5 rounded-full bg-primary-600 text-white text-xs font-bold"
                >
                  {unreadCount}
                </motion.span>
              )}
            </div>
            <p className="text-sm text-secondary-400">
              {notifications.length} notification{notifications.length !== 1 && 's'}
              {unreadCount > 0 && ` (${unreadCount} unread)`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <Button variant="ghost" size="sm" onClick={markAllRead}>
                <CheckCheck className="h-4 w-4 mr-1.5" />
                Mark All Read
              </Button>
            )}
            {notifications.length > 0 && (
              <Button variant="ghost" size="sm" onClick={clearAll}>
                Clear All
              </Button>
            )}
          </div>
        </div>

        {notifications.length > 0 ? (
          <AnimatePresence mode="popLayout">
            <motion.div className="space-y-3" layout>
              {notifications.map((notif, i) => (
                <motion.div
                  key={notif.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -100, scale: 0.95 }}
                  transition={{
                    duration: 0.3,
                    delay: i * 0.03,
                    layout: { duration: 0.3 },
                  }}
                  onClick={() => markAsRead(notif.id)}
                  className={notif.is_read ? '' : 'cursor-pointer'}
                >
                  <NotificationItem
                    notification={notif}
                    onMarkRead={() => markAsRead(notif.id)}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        ) : (
          <EmptyState
            icon={<BellOff className="h-8 w-8" />}
            title="No notifications"
            description="You're all caught up! We'll notify you when something new arrives."
          />
        )}
      </div>
    </PageTransition>
  );
}
