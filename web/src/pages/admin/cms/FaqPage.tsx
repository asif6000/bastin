import { useState } from 'react';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { createColumnHelper } from '@tanstack/react-table';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Faq } from '@/types';

const faqs: Faq[] = [
  { id: 'f1', question: 'How do I book a service?', answer: 'Simply browse services, select one, choose date/time, and complete booking.', category: 'Booking', display_order: 1, is_active: true },
  { id: 'f2', question: 'Can I cancel?', answer: 'Yes, up to 2 hours before scheduled time.', category: 'Booking', display_order: 2, is_active: true },
];

export default function FaqPage() {
  const [data, setData] = useState(faqs);
  const [dialogOpen, setDialogOpen] = useState(false);

  const columnHelper = createColumnHelper<Faq>();
  const columns = [
    columnHelper.accessor('question', { header: 'Question', cell: (info) => <span className="font-medium">{info.getValue()}</span> }),
    columnHelper.accessor('category', { header: 'Category' }),
    columnHelper.accessor('display_order', { header: 'Order' }),
    columnHelper.accessor('is_active', { header: 'Status', cell: (info) => <Badge variant={info.getValue() ? 'success' : 'danger'}>{info.getValue() ? 'Active' : 'Inactive'}</Badge> }),
    columnHelper.display({ id: 'actions', header: 'Actions', cell: (info) => (
      <div className="flex gap-2">
        <Button variant="ghost" size="sm"><Pencil className="h-4 w-4" /></Button>
        <Button variant="ghost" size="sm" onClick={() => { setData((p) => p.filter((f) => f.id !== info.row.original.id)); toast.success('FAQ deleted'); }}><Trash2 className="h-4 w-4 text-danger" /></Button>
      </div>
    ) }),
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-6">
          <div><h1 className="text-2xl font-bold text-secondary-900 dark:text-white">FAQ</h1><p className="text-sm text-secondary-400">Manage frequently asked questions</p></div>
          <Button onClick={() => setDialogOpen(true)} icon={<Plus className="h-4 w-4" />}>Add FAQ</Button>
        </div>
        <DataTable columns={columns} data={data} searchColumn="question" />
      </motion.div>
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title="Add FAQ" size="md">
        <div className="space-y-4">
          <Input label="Question" />
          <Textarea label="Answer" rows={3} />
          <Input label="Category" placeholder="e.g. Booking, Payment" />
          <Input label="Display Order" type="number" />
          <Switch label="Active" checked={true} onChange={() => {}} />
          <Button className="w-full" onClick={() => { toast.success('FAQ added'); setDialogOpen(false); }}>Save</Button>
        </div>
      </Dialog>
    </div>
  );
}
