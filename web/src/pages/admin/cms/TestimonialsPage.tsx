import { useState } from 'react';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Avatar } from '@/components/ui/avatar';
import { StarRating } from '@/components/shared/StarRating';
import { createColumnHelper } from '@tanstack/react-table';
import { Plus, Pencil, Trash2, Star } from 'lucide-react';
import { toast } from 'sonner';
import type { Testimonial } from '@/types';

const testimonials: Testimonial[] = [
  { id: 't1', customer_name: 'John Doe', rating: 5, comment: 'Excellent service! Very professional team.', is_featured: true, created_at: '2024-01-15' },
  { id: 't2', customer_name: 'Jane Smith', rating: 4, comment: 'Great service, on time and quality work.', is_featured: true, created_at: '2024-01-10' },
];

export default function TestimonialsPage() {
  const [data, setData] = useState(testimonials);
  const [dialogOpen, setDialogOpen] = useState(false);

  const columnHelper = createColumnHelper<Testimonial>();
  const columns = [
    columnHelper.accessor('customer_name', { header: 'Customer', cell: (info) => (
      <div className="flex items-center gap-2"><Avatar name={info.getValue()} size="xs" /><span className="font-medium">{info.getValue()}</span></div>
    ) }),
    columnHelper.accessor('rating', { header: 'Rating', cell: (info) => (
      <div className="flex items-center gap-1"><Star className="h-3.5 w-3.5 text-warning fill-current" /><span>{info.getValue()}</span></div>
    ) }),
    columnHelper.accessor('comment', { header: 'Comment' }),
    columnHelper.accessor('is_featured', { header: 'Featured', cell: (info) => <Badge variant={info.getValue() ? 'success' : 'default'}>{info.getValue() ? 'Yes' : 'No'}</Badge> }),
    columnHelper.display({ id: 'actions', header: 'Actions', cell: (info) => (
      <div className="flex gap-2">
        <Button variant="ghost" size="sm"><Pencil className="h-4 w-4" /></Button>
        <Button variant="ghost" size="sm" onClick={() => { setData((p) => p.filter((t) => t.id !== info.row.original.id)); toast.success('Deleted'); }}><Trash2 className="h-4 w-4 text-danger" /></Button>
      </div>
    ) }),
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-6">
          <div><h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Testimonials</h1><p className="text-sm text-secondary-400">Manage customer testimonials</p></div>
          <Button onClick={() => setDialogOpen(true)} icon={<Plus className="h-4 w-4" />}>Add Testimonial</Button>
        </div>
        <DataTable columns={columns} data={data} searchColumn="customer_name" />
      </motion.div>
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title="Add Testimonial" size="md">
        <div className="space-y-4">
          <Input label="Customer Name" />
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-secondary-700">Rating</span>
            <StarRating value={5} onChange={() => {}} />
          </div>
          <Textarea label="Comment" rows={3} />
          <Switch label="Show as Featured" checked={true} onChange={() => {}} />
          <Button className="w-full" onClick={() => { toast.success('Testimonial added'); setDialogOpen(false); }}>Save</Button>
        </div>
      </Dialog>
    </div>
  );
}
