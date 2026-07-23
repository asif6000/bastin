import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ChevronLeft, Calendar, Clock, User, Wrench } from 'lucide-react';
import { toast } from 'sonner';

export default function NewBookingPage() {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Booking created successfully');
    navigate('/admin/bookings');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-secondary-500 hover:text-secondary-700 mb-4">
          <ChevronLeft className="h-4 w-4" /> Back
        </button>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-6">New Booking</h1>

        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Select label="Customer" options={[
              { value: 'c1', label: 'John Doe' },
              { value: 'c2', label: 'Jane Smith' },
              { value: 'c3', label: 'Bob Wilson' },
            ]} placeholder="Select customer" onChange={() => {}} />

            <Select label="Service" options={[
              { value: '1', label: 'AC Repair - $999' },
              { value: '2', label: 'Plumbing - $599' },
              { value: '3', label: 'Deep Cleaning - $2999' },
            ]} placeholder="Select service" onChange={() => {}} />

            <div className="grid grid-cols-2 gap-4">
              <Input label="Date" type="date" icon={<Calendar className="h-4 w-4" />} />
              <Input label="Time" type="time" icon={<Clock className="h-4 w-4" />} />
            </div>

            <Input label="Address" placeholder="Full service address" icon={<User className="h-4 w-4" />} />

            <Textarea label="Special Notes" placeholder="Any special instructions..." rows={3} />

            <Select label="Payment Method" options={[
              { value: 'card', label: 'Credit/Debit Card' },
              { value: 'wallet', label: 'Wallet' },
              { value: 'cod', label: 'Cash on Delivery' },
            ]} placeholder="Select payment" onChange={() => {}} />

            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1">Create Booking</Button>
              <Button type="button" variant="outline" className="flex-1" onClick={() => navigate('/admin/bookings')}>Cancel</Button>
            </div>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}
