import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Tabs } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { createColumnHelper } from '@tanstack/react-table';
import { toast } from 'sonner';
import type { Employee } from '@/types';

const employees: Employee[] = [
  { id: 'e1', name: 'Mike Johnson', email: 'mike@homeserv.com', phone: '+1 555-1234', role: 'technician', is_active: true, is_available: true, zone_ids: [], service_ids: [], completed_jobs: 142, rating: 4.9, total_earnings: 45000, created_at: '' },
  { id: 'e2', name: 'Sarah Wilson', email: 'sarah@homeserv.com', phone: '+1 555-5678', role: 'technician', is_active: true, is_available: true, zone_ids: [], service_ids: [], completed_jobs: 128, rating: 4.8, total_earnings: 38000, created_at: '' },
  { id: 'e3', name: 'Tom Brown', email: 'tom@homeserv.com', phone: '+1 555-9012', role: 'driver', is_active: true, is_available: false, zone_ids: [], service_ids: [], completed_jobs: 0, rating: 0, total_earnings: 0, created_at: '' },
];

export default function EmployeesPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('staff');

  const columnHelper = createColumnHelper<Employee>();
  const columns = [
    columnHelper.accessor('name', { header: 'Name', cell: (info) => (
      <div className="flex items-center gap-3">
        <Avatar name={info.getValue()} size="sm" />
        <span className="font-medium">{info.getValue()}</span>
      </div>
    ) }),
    columnHelper.accessor('email', { header: 'Email' }),
    columnHelper.accessor('phone', { header: 'Phone' }),
    columnHelper.accessor('role', { header: 'Role', cell: (info) => <Badge variant="primary" className="capitalize">{info.getValue()}</Badge> }),
    columnHelper.accessor('is_available', { header: 'Status', cell: (info) => <Badge variant={info.getValue() ? 'success' : 'danger'}>{info.getValue() ? 'Available' : 'Busy'}</Badge> }),
    columnHelper.accessor('completed_jobs', { header: 'Jobs' }),
    columnHelper.display({ id: 'actions', header: 'Actions', cell: (info) => (
      <Button variant="ghost" size="sm" onClick={() => navigate(`/admin/employees/${info.row.original.id}`)}>View</Button>
    ) }),
  ];

  const filtered = tab === 'staff' ? employees.filter((e) => e.role === 'technician')
    : tab === 'drivers' ? employees.filter((e) => e.role === 'driver')
    : employees;

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-2">Employees</h1>
        <p className="text-sm text-secondary-400 mb-6">Manage your workforce</p>
        <Tabs
          tabs={[
            { value: 'staff', label: 'Staff', count: 2 },
            { value: 'drivers', label: 'Drivers', count: 1 },
          ]}
          value={tab}
          onChange={setTab}
          variant="pills"
        >
          <DataTable columns={columns} data={filtered} searchColumn="name" searchPlaceholder="Search employees..." />
        </Tabs>
      </motion.div>
    </div>
  );
}
