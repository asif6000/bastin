import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Badge } from '@/components/ui/badge';
import { createColumnHelper } from '@tanstack/react-table';
import type { User } from '@/types';

const customers: User[] = [];

export default function CustomersPage() {
  const navigate = useNavigate();

  const columnHelper = createColumnHelper<User>();
  const columns = [
    columnHelper.accessor('name', { header: 'Name', cell: (info) => <span className="font-medium">{info.getValue()}</span> }),
    columnHelper.accessor('email', { header: 'Email' }),
    columnHelper.accessor('phone', { header: 'Phone' }),
    columnHelper.accessor('is_active', { header: 'Status', cell: (info) => <Badge variant={info.getValue() ? 'success' : 'danger'}>{info.getValue() ? 'Active' : 'Inactive'}</Badge> }),
    columnHelper.accessor('created_at', { header: 'Joined', cell: (info) => new Date(info.getValue()).toLocaleDateString() }),
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-2">Customers</h1>
        <p className="text-sm text-secondary-400 mb-6">Manage all customers</p>
        <DataTable columns={columns} data={customers} searchColumn="name" searchPlaceholder="Search customers..." onRowClick={(row) => navigate(`/admin/customers/${row.id}`)} />
      </motion.div>
    </div>
  );
}
