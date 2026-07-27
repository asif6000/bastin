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
import { Plus, Pencil, Trash2, Image } from 'lucide-react';
import { toast } from 'sonner';
import type { Blog } from '@/types';

const blogs: Blog[] = [];

export default function BlogsPage() {
  const [data, setData] = useState(blogs);
  const [dialogOpen, setDialogOpen] = useState(false);

  const columnHelper = createColumnHelper<Blog>();
  const columns = [
    columnHelper.accessor('title', { header: 'Title', cell: (info) => <span className="font-medium">{info.getValue()}</span> }),
    columnHelper.accessor('excerpt', { header: 'Excerpt' }),
    columnHelper.accessor('is_published', { header: 'Status', cell: (info) => <Badge variant={info.getValue() ? 'success' : 'warning'}>{info.getValue() ? 'Published' : 'Draft'}</Badge> }),
    columnHelper.accessor('created_at', { header: 'Date', cell: (info) => new Date(info.getValue()).toLocaleDateString() }),
    columnHelper.display({ id: 'actions', header: 'Actions', cell: (info) => (
      <div className="flex gap-2">
        <Button variant="ghost" size="sm"><Pencil className="h-4 w-4" /></Button>
        <Button variant="ghost" size="sm" onClick={() => { setData((p) => p.filter((b) => b.id !== info.row.original.id)); toast.success('Blog deleted'); }}><Trash2 className="h-4 w-4 text-danger" /></Button>
      </div>
    ) }),
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-6">
          <div><h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Blogs</h1><p className="text-sm text-secondary-400">Manage blog posts</p></div>
          <Button onClick={() => setDialogOpen(true)} icon={<Plus className="h-4 w-4" />}>New Post</Button>
        </div>
        <DataTable columns={columns} data={data} searchColumn="title" />
      </motion.div>
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title="Create Blog Post" size="lg">
        <div className="space-y-4">
          <Input label="Title" />
          <Input label="Slug" placeholder="url-friendly-slug" />
          <Textarea label="Excerpt" rows={2} />
          <div>
            <label className="mb-1.5 block text-sm font-medium text-secondary-700">Content</label>
            <div className="h-48 rounded-2xl border border-secondary-200 bg-white dark:bg-dark-card p-4">
              <textarea className="w-full h-full resize-none outline-none text-sm bg-transparent" placeholder="Write your content here..." />
            </div>
          </div>
          <Button variant="outline" className="w-full" icon={<Image className="h-4 w-4" />}>Upload Featured Image</Button>
          <Switch label="Published" checked={true} onChange={() => {}} />
          <Button className="w-full" onClick={() => { toast.success('Blog created'); setDialogOpen(false); }}>Publish</Button>
        </div>
      </Dialog>
    </div>
  );
}
