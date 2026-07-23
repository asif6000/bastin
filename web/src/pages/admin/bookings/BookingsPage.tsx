import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { StatusBadge } from '@/components/ui/status-badge';
import { Dialog } from '@/components/ui/dialog';
import { Select } from '@/components/ui/select';
import { formatCurrency } from '@/lib/utils';
import { createColumnHelper } from '@tanstack/react-table';
import { Plus, Eye, X, UserCog } from 'lucide-react';
import { toast } from 'sonner';
import type { Booking } from '@/types';

const bookings: Booking[] = [
  { id: 'b1', booking_code: 'BK-001', service_id: '1', customer_id: 'c1', customer: { id: 'c1', name: 'John Doe', email: '', phone: '', role: 'customer', is_active: true, created_at: '', updated_at: '' }, status: 'pending', payment_status: 'unpaid', scheduled_date: '2024-01-15', scheduled_time: '10:00', address: { id: 'a1', user_id: 'c1', label: 'Home', address_line: '123 Main St', city: 'NY', pincode: '10001', is_default: true }, add_ons: [], coupon_discount: 0, subtotal: 999, tax: 50, total: 1049, payment_method: 'card', service: { id: '1', name: 'AC Repair', category_id: '1', price: 999, duration: 60, image_urls: [], tags: [], is_active: true, rating: 4.8, review_count: 100, booking_count: 500, description: '', created_at: '' }, created_at: '2024-01-14', updated_at: '' },
  { id: 'b2', booking_code: 'BK-002', service_id: '2', customer_id: 'c2', customer: { id: 'c2', name: 'Jane Smith', email: '', phone: '', role: 'customer', is_active: true, created_at: '', updated_at: '' }, status: 'completed', payment_status: 'paid', scheduled_date: '2024-01-14', scheduled_time: '14:00', address: { id: 'a2', user_id: 'c2', label: 'Office', address_line: '456 Park Ave', city: 'NY', pincode: '10002', is_default: false }, add_ons: [], coupon_discount: 0, subtotal: 599, tax: 30, total: 629, payment_method: 'wallet', service: { id: '2', name: 'Plumbing', category_id: '2', price: 599, duration: 45, image_urls: [], tags: [], is_active: true, rating: 4.6, review_count: 50, booking_count: 200, description: '', created_at: '' }, created_at: '2024-01-13', updated_at: '' },
];

export default function BookingsPage() {
  const navigate = useNavigate();
  const [data] = useState(bookings);
  const [assignDialog, setAssignDialog] = useState<string | null>(null);

  const handleCancel = (id: string) => {
    toast.success('Booking cancelled');
  };

  const columnHelper = createColumnHelper<Booking>();
  const columns = [
    columnHelper.accessor('booking_code', { header: 'Booking ID', cell: (info) => <span className="font-mono font-medium">{info.getValue()}</span> }),
    columnHelper.accessor('customer', { header: 'Customer', cell: (info) => info.getValue()?.name || 'N/A' }),
    columnHelper.accessor('service', { header: 'Service', cell: (info) => info.getValue()?.name || 'N/A' }),
    columnHelper.accessor('scheduled_date', { header: 'Date' }),
    columnHelper.accessor('total', { header: 'Amount', cell: (info) => formatCurrency(info.getValue()) }),
    columnHelper.accessor('status', { header: 'Status', cell: (info) => <StatusBadge status={info.getValue()} /> }),
    columnHelper.display({
      id: 'actions',
      header: 'Actions',
      cell: (info) => (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => navigate(`/admin/bookings/${info.row.original.id}`)}><Eye className="h-4 w-4" /></Button>
          {info.row.original.status === 'pending' && (
            <>
              <Button variant="ghost" size="sm" onClick={() => setAssignDialog(info.row.original.id)}><UserCog className="h-4 w-4 text-primary-500" /></Button>
              <Button variant="ghost" size="sm" onClick={() => handleCancel(info.row.original.id)}><X className="h-4 w-4 text-danger" /></Button>
            </>
          )}
        </div>
      ),
    }),
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Bookings</h1>
            <p className="text-sm text-secondary-400">Manage all bookings</p>
          </div>
          <Button onClick={() => navigate('/admin/bookings/new')} icon={<Plus className="h-4 w-4" />}>New Booking</Button>
        </div>
        <DataTable columns={columns} data={data} searchColumn="customer.name" searchPlaceholder="Search by customer..." />
      </motion.div>

      <Dialog open={!!assignDialog} onClose={() => setAssignDialog(null)} title="Assign Staff" size="sm">
        <div className="space-y-4">
          <Select
            label="Select Staff Member"
            options={[
              { value: 'e1', label: 'Mike Johnson - Technician' },
              { value: 'e2', label: 'Sarah Wilson - Plumber' },
              { value: 'e3', label: 'Tom Brown - Electrician' },
            ]}
            placeholder="Choose staff"
            onChange={() => {}}
          />
          <Button className="w-full" onClick={() => { toast.success('Staff assigned'); setAssignDialog(null); }}>Assign</Button>
        </div>
      </Dialog>
    </div>
  );
}
