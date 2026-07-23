import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Badge } from '@/components/ui/badge';
import { createColumnHelper } from '@tanstack/react-table';
import type { User } from '@/types';

const customers: User[] = [
  { id: 'c1', name: 'John Doe', email: 'john@example.com', phone: '+1 555-1111', role: 'customer', is_active: true, created_at: '2024-01-01', updated_at: '' },
  { id: 'c2', name: 'Jane Smith', email: 'jane@example.com', phone: '+1 555-2222', role: 'customer', is_active: true, created_at: '2024-01-05', updated_at: '' },
  { id: 'c3', name: 'Bob Wilson', email: 'bob@example.com', phone: '+1 555-3333', role: 'customer', is_active: false, created_at: '2024-01-10', updated_at: '' },
];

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
