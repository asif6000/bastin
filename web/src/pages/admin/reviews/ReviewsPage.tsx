import { useState } from 'react';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { createColumnHelper } from '@tanstack/react-table';
import { Star, Check, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Review } from '@/types';

const reviews: Review[] = [
  { id: 'r1', booking_id: 'b1', customer_id: 'c1', customer: { id: 'c1', name: 'John Doe', email: '', phone: '', role: 'customer', is_active: true, created_at: '', updated_at: '' }, rating: 5, comment: 'Excellent service! Very professional.', created_at: '2024-01-15' },
  { id: 'r2', booking_id: 'b2', customer_id: 'c2', customer: { id: 'c2', name: 'Jane Smith', email: '', phone: '', role: 'customer', is_active: true, created_at: '', updated_at: '' }, rating: 4, comment: 'Good service, but a bit late.', created_at: '2024-01-14' },
];

export default function ReviewsPage() {
  const [data, setData] = useState(reviews);

  const handleDelete = (id: string) => { setData((p) => p.filter((r) => r.id !== id)); toast.success('Review deleted'); };
  const handleApprove = (id: string) => { toast.success('Review approved'); };

  const columnHelper = createColumnHelper<Review>();
  const columns = [
    columnHelper.accessor('customer', { header: 'Customer', cell: (info) => (
      <div className="flex items-center gap-2">
        <Avatar name={info.getValue()?.name} size="xs" />
        <span>{info.getValue()?.name}</span>
      </div>
    ) }),
    columnHelper.accessor('rating', { header: 'Rating', cell: (info) => (
      <div className="flex items-center gap-1">
        <Star className="h-3.5 w-3.5 text-warning fill-current" />
        <span className="font-medium">{info.getValue()}</span>
      </div>
    ) }),
    columnHelper.accessor('comment', { header: 'Comment', cell: (info) => <span className="text-sm text-secondary-500 truncate max-w-[200px] block">{info.getValue()}</span> }),
    columnHelper.accessor('created_at', { header: 'Date', cell: (info) => new Date(info.getValue()).toLocaleDateString() }),
    columnHelper.display({ id: 'actions', header: 'Actions', cell: (info) => (
      <div className="flex gap-2">
        <Button variant="ghost" size="sm" onClick={() => handleApprove(info.row.original.id)}><Check className="h-4 w-4 text-success" /></Button>
        <Button variant="ghost" size="sm" onClick={() => handleDelete(info.row.original.id)}><Trash2 className="h-4 w-4 text-danger" /></Button>
      </div>
    ) }),
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-2">Reviews</h1>
        <p className="text-sm text-secondary-400 mb-6">Manage customer reviews</p>
        <DataTable columns={columns} data={data} searchColumn="customer.name" />
      </motion.div>
    </div>
  );
}
