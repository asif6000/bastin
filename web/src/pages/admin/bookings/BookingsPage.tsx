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

const bookings: Booking[] = [];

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
