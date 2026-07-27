import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { createColumnHelper } from '@tanstack/react-table';
import { Plus, Pencil, Trash2, MoveUp, MoveDown, Upload, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { miscApi } from '@/api/misc.api';
import api from '@/lib/axios';
import type { HeroSlide } from '@/types';

export default function HeroSlidesPage() {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({ title: '', subtitle: '', description: '', image: '', link: '', displayOrder: 0, isActive: true });

  useEffect(() => { loadSlides(); }, []);

  const loadSlides = async () => {
    try {
      const res = await miscApi.getHeroSlides({ active: 'all' });
      setSlides(Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : []);
    } catch { setSlides([]); }
    finally { setLoading(false); }
  };

  const resetForm = () => {
    setForm({ title: '', subtitle: '', description: '', image: '', link: '', displayOrder: 0, isActive: true });
    setEditId(null);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('image', file);
      const res = await api.post('/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      const url = res.data?.url || res.data?.data?.url;
      if (url) setForm((f) => ({ ...f, image: url }));
    } catch { toast.error('Upload failed'); }
    finally { setUploading(false); if (fileRef.current) fileRef.current.value = ''; }
  };

  const openCreate = () => { resetForm(); setDialogOpen(true); };

  const openEdit = (slide: HeroSlide) => {
    setForm({ title: slide.title, subtitle: slide.subtitle, description: slide.description, image: slide.image, link: slide.link, displayOrder: slide.displayOrder, isActive: slide.isActive });
    setEditId(slide.id);
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!form.title || !form.image) { toast.error('Title and image are required'); return; }
    try {
      if (editId) { await miscApi.updateHeroSlide(editId, form); toast.success('Hero slide updated'); }
      else { await miscApi.createHeroSlide(form); toast.success('Hero slide created'); }
      setDialogOpen(false); resetForm(); loadSlides();
    } catch { toast.error('Failed to save'); }
  };

  const handleDelete = async (id: string) => {
    try { await miscApi.deleteHeroSlide(id); setSlides((p) => p.filter((s) => s.id !== id)); toast.success('Deleted'); }
    catch { toast.error('Failed to delete'); }
  };

  const moveOrder = async (id: string, dir: 'up' | 'down') => {
    const idx = slides.findIndex((s) => s.id === id);
    if (idx === -1) return;
    const swapIdx = dir === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= slides.length) return;
    const newSlides = [...slides];
    const temp = newSlides[idx].displayOrder;
    newSlides[idx] = { ...newSlides[idx], displayOrder: newSlides[swapIdx].displayOrder };
    newSlides[swapIdx] = { ...newSlides[swapIdx], displayOrder: temp };
    setSlides(newSlides);
    await miscApi.updateHeroSlide(id, { displayOrder: newSlides[idx].displayOrder });
    await miscApi.updateHeroSlide(newSlides[swapIdx].id, { displayOrder: newSlides[swapIdx].displayOrder });
  };

  const columnHelper = createColumnHelper<HeroSlide>();
  const columns = [
    columnHelper.accessor('displayOrder', { header: 'Order', cell: (info) => (
      <div className="flex items-center gap-1">
        <span className="text-xs text-secondary-400 w-4">{info.getValue()}</span>
        <button onClick={() => moveOrder(info.row.original.id, 'up')} className="p-0.5 hover:text-primary"><MoveUp className="h-3 w-3" /></button>
        <button onClick={() => moveOrder(info.row.original.id, 'down')} className="p-0.5 hover:text-primary"><MoveDown className="h-3 w-3" /></button>
      </div>
    ) }),
    columnHelper.accessor('image', { header: 'Image', cell: (info) => (
      <img src={info.getValue()} alt="" className="h-10 w-16 rounded object-cover" />
    ) }),
    columnHelper.accessor('title', { header: 'Title', cell: (info) => <span className="font-medium">{info.getValue()}</span> }),
    columnHelper.accessor('subtitle', { header: 'Subtitle' }),
    columnHelper.accessor('isActive', { header: 'Active', cell: (info) => <Badge variant={info.getValue() ? 'success' : 'default'}>{info.getValue() ? 'Active' : 'Inactive'}</Badge> }),
    columnHelper.display({ id: 'actions', header: 'Actions', cell: (info) => (
      <div className="flex gap-2">
        <Button variant="ghost" size="sm" onClick={() => openEdit(info.row.original)}><Pencil className="h-4 w-4" /></Button>
        <Button variant="ghost" size="sm" onClick={() => handleDelete(info.row.original.id)}><Trash2 className="h-4 w-4 text-danger" /></Button>
      </div>
    ) }),
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-6">
          <div><h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Hero Slider</h1><p className="text-sm text-secondary-400">Manage homepage banner slides</p></div>
          <Button onClick={openCreate} icon={<Plus className="h-4 w-4" />}>Add Slide</Button>
        </div>
        <DataTable columns={columns} data={slides} searchColumn="title" loading={loading} />
      </motion.div>

      <Dialog open={dialogOpen} onClose={() => { setDialogOpen(false); resetForm(); }} title={editId ? 'Edit Slide' : 'Add Slide'} size="md">
        <div className="space-y-4">
          <Input label="Title *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Input label="Subtitle" value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} />
          <Textarea label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} />

          <div>
            <label className="mb-1.5 block text-sm font-medium text-secondary-700">Slide Image *</label>
            {form.image && (
              <img src={form.image} alt="Preview" className="h-32 w-full rounded-lg object-cover mb-2" />
            )}
            <div className="flex gap-2">
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={handleUpload}
                className="hidden"
              />
              <Button type="button" variant="outline" onClick={() => fileRef.current?.click()} disabled={uploading} icon={uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}>
                {uploading ? 'Uploading...' : 'Upload Image'}
              </Button>
              <Input placeholder="Or paste image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
            </div>
          </div>

          <Input label="Link (optional)" value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} placeholder="https:// or /services" />
          <div className="flex items-center gap-4">
            <Input label="Display Order" type="number" value={String(form.displayOrder)} onChange={(e) => setForm({ ...form, displayOrder: parseInt(e.target.value) || 0 })} className="w-32" />
            <Switch label="Active" checked={form.isActive} onChange={(v) => setForm({ ...form, isActive: v })} />
          </div>
          <Button className="w-full" onClick={handleSave}>{editId ? 'Update' : 'Save'}</Button>
        </div>
      </Dialog>
    </div>
  );
}
