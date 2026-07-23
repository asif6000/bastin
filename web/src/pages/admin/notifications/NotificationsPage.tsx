import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { DataTable } from '@/components/ui/data-table';
import { Badge } from '@/components/ui/badge';
import { createColumnHelper } from '@tanstack/react-table';
import { Send, Bell } from 'lucide-react';
import { toast } from 'sonner';
import type { Notification } from '@/types';

const notifications: Notification[] = [
  { id: 'n1', title: 'Welcome to HomeServ', body: 'Thank you for joining!', type: 'all', is_read: true, created_at: '2024-01-15' },
  { id: 'n2', title: 'Maintenance Notice', body: 'System maintenance tonight', type: 'all', is_read: false, created_at: '2024-01-14' },
];

export default function NotificationsPage() {
  const [data, setData] = useState(notifications);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [target, setTarget] = useState('all');

  const handleSend = () => {
    if (!title || !body) return toast.error('Please fill all fields');
    const newNotif: Notification = { id: String(Date.now()), title, body, type: target, is_read: false, created_at: new Date().toISOString() };
    setData((p) => [newNotif, ...p]);
    toast.success('Notification sent!');
    setTitle('');
    setBody('');
  };

  const columnHelper = createColumnHelper<Notification>();
  const columns = [
    columnHelper.accessor('title', { header: 'Title', cell: (info) => <span className="font-medium">{info.getValue()}</span> }),
    columnHelper.accessor('body', { header: 'Message' }),
    columnHelper.accessor('type', { header: 'Target', cell: (info) => <Badge variant="primary">{info.getValue()}</Badge> }),
    columnHelper.accessor('created_at', { header: 'Sent', cell: (info) => new Date(info.getValue()).toLocaleDateString() }),
  ];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-6">Notifications</h1>

        <Card className="p-6 mb-6">
          <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Send Notification</h2>
          <div className="space-y-4">
            <Select label="Target Audience" options={[
              { value: 'all', label: 'All Users' },
              { value: 'customers', label: 'All Customers' },
              { value: 'employees', label: 'All Employees' },
              { value: 'specific', label: 'Specific Users' },
            ]} placeholder="Select target" value={target} onChange={setTarget} />
            <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Notification title" icon={<Bell className="h-4 w-4" />} />
            <Textarea label="Message" value={body} onChange={(e) => setBody(e.target.value)} placeholder="Enter notification message..." rows={3} />
            <Button onClick={handleSend} icon={<Send className="h-4 w-4" />}>Send Notification</Button>
          </div>
        </Card>

        <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Notification History</h2>
        <DataTable columns={columns} data={data} showSearch={false} />
      </motion.div>
    </div>
  );
}
