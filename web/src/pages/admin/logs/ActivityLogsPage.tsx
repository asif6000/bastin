import { useState } from 'react';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Badge } from '@/components/ui/badge';
import { createColumnHelper } from '@tanstack/react-table';
import type { ActivityLog } from '@/types';

const logs: ActivityLog[] = [];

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
