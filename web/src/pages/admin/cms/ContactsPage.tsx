import { useState } from 'react';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog } from '@/components/ui/dialog';
import { createColumnHelper } from '@tanstack/react-table';
import { Mail, Check, X } from 'lucide-react';
import { toast } from 'sonner';
import type { Contact } from '@/types';

const messages: Contact[] = [
  { id: 'm1', name: 'John Doe', email: 'john@example.com', subject: 'Booking Issue', message: 'I cannot complete my booking. Please help.', status: 'pending', created_at: '2024-01-15' },
  { id: 'm2', name: 'Jane Smith', email: 'jane@example.com', subject: 'Payment Question', message: 'How can I get a refund?', status: 'resolved', created_at: '2024-01-14' },
];

export default function ContactsPage() {
  const [data, setData] = useState(messages);
  const [selected, setSelected] = useState<Contact | null>(null);

  const handleStatus = (id: string, status: 'resolved' | 'closed') => {
    setData((p) => p.map((m) => m.id === id ? { ...m, status } : m));
    toast.success(`Marked as ${status}`);
  };

  const columnHelper = createColumnHelper<Contact>();
  const columns = [
    columnHelper.accessor('name', { header: 'Name', cell: (info) => <span className="font-medium">{info.getValue()}</span> }),
    columnHelper.accessor('email', { header: 'Email' }),
    columnHelper.accessor('subject', { header: 'Subject' }),
    columnHelper.accessor('status', { header: 'Status', cell: (info) => <Badge variant={info.getValue() === 'pending' ? 'warning' : info.getValue() === 'resolved' ? 'success' : 'default'}>{info.getValue()}</Badge> }),
    columnHelper.accessor('created_at', { header: 'Date', cell: (info) => new Date(info.getValue()).toLocaleDateString() }),
    columnHelper.display({ id: 'actions', header: 'Actions', cell: (info) => (
      <div className="flex gap-2">
        <Button variant="ghost" size="sm" onClick={() => setSelected(info.row.original)}><Mail className="h-4 w-4" /></Button>
        {info.row.original.status === 'pending' && (
          <>
            <Button variant="ghost" size="sm" onClick={() => handleStatus(info.row.original.id, 'resolved')}><Check className="h-4 w-4 text-success" /></Button>
            <Button variant="ghost" size="sm" onClick={() => handleStatus(info.row.original.id, 'closed')}><X className="h-4 w-4 text-danger" /></Button>
          </>
        )}
      </div>
    ) }),
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-2">Contact Messages</h1>
        <p className="text-sm text-secondary-400 mb-6">Manage support messages</p>
        <DataTable columns={columns} data={data} searchColumn="name" />
      </motion.div>
      <Dialog open={!!selected} onClose={() => setSelected(null)} title={`Message from ${selected?.name}`} size="md">
        <div className="space-y-3">
          <p className="text-sm text-secondary-400">From: {selected?.email}</p>
          <p className="text-sm text-secondary-400">Subject: {selected?.subject}</p>
          <div className="p-4 rounded-2xl bg-secondary-50 dark:bg-secondary-800/50">
            <p className="text-sm">{selected?.message}</p>
          </div>
          <Button className="w-full" onClick={() => { toast.success('Reply sent'); setSelected(null); }}>Mark as Resolved</Button>
        </div>
      </Dialog>
    </div>
  );
}
