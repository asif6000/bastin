import { useState } from 'react';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { categorySchema, type ServiceInput } from '@/lib/validators';
import { createColumnHelper } from '@tanstack/react-table';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Category } from '@/types';

const categories: Category[] = [];

export default function CategoriesPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [data, setData] = useState(categories);

  const { register, handleSubmit, reset, formState: { errors }, watch } = useForm({
    resolver: zodResolver(categorySchema),
    defaultValues: { name: '', is_active: true },
  });

  const openCreate = () => {
    setEditing(null);
    reset({ name: '', is_active: true });
    setDialogOpen(true);
  };

  const openEdit = (cat: Category) => {
    setEditing(cat);
    reset({ name: cat.name, is_active: cat.is_active });
    setDialogOpen(true);
  };

  const onSubmit = (formData: any) => {
    if (editing) {
      setData((prev) => prev.map((c) => c.id === editing.id ? { ...c, ...formData } : c));
      toast.success('Category updated');
    } else {
      const newCat: Category = { id: String(Date.now()), ...formData, service_count: 0, created_at: new Date().toISOString() };
      setData((prev) => [...prev, newCat]);
      toast.success('Category created');
    }
    setDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    setData((prev) => prev.filter((c) => c.id !== id));
    toast.success('Category deleted');
  };

  const columnHelper = createColumnHelper<Category>();
  const columns = [
    columnHelper.accessor('name', { header: 'Name', cell: (info) => <span className="font-medium">{info.getValue()}</span> }),
    columnHelper.accessor('service_count', { header: 'Services', cell: (info) => <Badge variant="primary">{info.getValue()}</Badge> }),
    columnHelper.accessor('is_active', {
      header: 'Status',
      cell: (info) => <Badge variant={info.getValue() ? 'success' : 'danger'}>{info.getValue() ? 'Active' : 'Inactive'}</Badge>,
    }),
    columnHelper.display({
      id: 'actions',
      header: 'Actions',
      cell: (info) => (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => openEdit(info.row.original)}><Pencil className="h-4 w-4" /></Button>
          <Button variant="ghost" size="sm" onClick={() => handleDelete(info.row.original.id)}><Trash2 className="h-4 w-4 text-danger" /></Button>
        </div>
      ),
    }),
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Categories</h1>
            <p className="text-sm text-secondary-400">Manage service categories</p>
          </div>
          <Button onClick={openCreate} icon={<Plus className="h-4 w-4" />}>Add Category</Button>
        </div>
        <DataTable columns={columns} data={data} searchColumn="name" searchPlaceholder="Search categories..." />
      </motion.div>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title={editing ? 'Edit Category' : 'Create Category'} size="md">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Name" error={errors.name?.message as string} {...register('name')} />
          <Switch label="Active" checked={watch('is_active')} onChange={(v) => reset({ ...watch(), is_active: v })} />
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" type="button" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button type="submit">{editing ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
