import { useNavigate } from 'react-router-dom';
import { PageTransition } from '@/components/shared/PageTransition';
import { Button } from '@/components/ui/button';
import { GoogleMap } from '@/components/shared/GoogleMap';
import { LiveTracking } from '@/components/shared/LiveTracking';
import { BookingTimeline } from '@/components/shared/BookingTimeline';
import { ArrowLeft, Phone, MessageCircle } from 'lucide-react';
import type { Employee } from '@/types';

const staff: Employee = { id: 'p1', name: 'Ahmed Khan', email: '', phone: '+971501234567', avatar_url: '', role: 'employee', zone_ids: [], service_ids: [], is_active: true, is_available: true, rating: 4.9, total_earnings: 0, completed_jobs: 0, created_at: '' };
const address = '123 Main St, Dubai Marina, Dubai';

export default function TrackBookingPage() {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(-1)}
          icon={<ArrowLeft className="h-4 w-4" />}
        >
          Back
        </Button>

        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-1">Track Booking</h1>
        <p className="text-sm text-secondary-400 mb-6">BK-2024-002 • Live tracking</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map + Tracking */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl overflow-hidden border border-secondary-100 dark:border-dark-border h-[400px]">
              <GoogleMap address={address} />
            </div>
            <LiveTracking staff={staff} estimatedArrival="15 mins" distance="3.2 km" />
            <div className="flex gap-3">
              <Button className="flex-1" icon={<Phone className="h-4 w-4" />}>
                Call Staff
              </Button>
              <Button variant="outline" className="flex-1" icon={<MessageCircle className="h-4 w-4" />}>
                Message
              </Button>
            </div>
          </div>

          {/* Timeline Sidebar */}
          <div>
            <BookingTimeline currentStatus="in_progress" />
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
