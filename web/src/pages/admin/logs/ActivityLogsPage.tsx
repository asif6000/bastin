import { useState } from 'react';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Badge } from '@/components/ui/badge';
import { createColumnHelper } from '@tanstack/react-table';
import type { ActivityLog } from '@/types';

const logs: ActivityLog[] = [
  { id: 'l1', user_id: 'u1', user: { id: 'u1', name: 'Admin User', email: '', phone: '', role: 'admin', is_active: true, created_at: '', updated_at: '' }, action: 'Booking Created', module: 'bookings', details: 'Created booking BK-001 for John Doe', ip_address: '192.168.1.1', created_at: '2024-01-15T10:00:00Z' },
  { id: 'l2', user_id: 'u2', user: { id: 'u2', name: 'Manager', email: '', phone: '', role: 'admin', is_active: true, created_at: '', updated_at: '' }, action: 'Service Updated', module: 'services', details: 'Updated AC Repair pricing', ip_address: '192.168.1.2', created_at: '2024-01-15T09:30:00Z' },
  { id: 'l3', user_id: 'u1', user: { id: 'u1', name: 'Admin User', email: '', phone: '', role: 'admin', is_active: true, created_at: '', updated_at: '' }, action: 'Staff Assigned', module: 'bookings', details: 'Assigned Mike J. to BK-002', ip_address: '192.168.1.1', created_at: '2024-01-14T15:00:00Z' },
];

export default function ActivityLogsPage() {
  const [data] = useState(logs);

  const columnHelper = createColumnHelper<ActivityLog>();
  const columns = [
    columnHelper.accessor('user', { header: 'User', cell: (info) => info.getValue()?.name || 'N/A' }),
    columnHelper.accessor('action', { header: 'Action', cell: (info) => <span className="font-medium">{info.getValue()}</span> }),
    columnHelper.accessor('details', { header: 'Details' }),
    columnHelper.accessor('ip_address', { header: 'IP Address', cell: (info) => <span className="font-mono text-xs">{info.getValue()}</span> }),
    columnHelper.accessor('created_at', { header: 'Timestamp', cell: (info) => new Date(info.getValue()).toLocaleString() }),
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-2">Activity Logs</h1>
        <p className="text-sm text-secondary-400 mb-6">Track all system activity</p>
        <DataTable columns={columns} data={data} searchColumn="user.name" searchPlaceholder="Search logs..." />
      </motion.div>
    </div>
  );
}
