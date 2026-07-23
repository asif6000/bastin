import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { profileSchema } from '@/lib/validators';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Mail, Phone, Camera, Save, Wrench } from 'lucide-react';
import { toast } from 'sonner';

export default function ProfilePage() {
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: 'Mike Johnson', email: 'mike@homeserv.com', phone: '+1 555-1234' },
  });

  const onSubmit = async () => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    toast.success('Profile updated');
    setIsLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">My Profile</h1>
        <p className="text-sm text-secondary-400 mt-1">Manage your profile information</p>
      </motion.div>

      <div className="flex flex-col items-center mb-6">
        <div className="relative">
          <Avatar name="Mike Johnson" size="2xl" />
          <button className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary-500 text-white shadow-soft hover:bg-primary-600 transition-colors">
            <Camera className="h-4 w-4" />
          </button>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <h2 className="text-lg font-bold text-secondary-900 dark:text-white">Mike Johnson</h2>
          <Badge variant="success">Available</Badge>
        </div>
        <div className="flex items-center gap-1 text-sm text-secondary-400 mt-1">
          <Wrench className="h-4 w-4" /> HVAC Specialist • 5 years exp
        </div>
      </div>

      <Card className="p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Full Name" icon={<User className="h-4 w-4" />} error={errors.name?.message as string} {...register('name')} />
          <Input label="Email" type="email" icon={<Mail className="h-4 w-4" />} error={errors.email?.message as string} {...register('email')} />
          <Input label="Phone" type="tel" icon={<Phone className="h-4 w-4" />} error={errors.phone?.message as string} {...register('phone')} />
          <div>
            <label className="mb-1.5 block text-sm font-medium text-secondary-700 dark:text-secondary-300">Specializations</label>
            <div className="flex flex-wrap gap-2">
              {['AC Repair', 'HVAC', 'Ventilation'].map((s) => (
                <Badge key={s} variant="primary" removable onRemove={() => {}}>{s}</Badge>
              ))}
              <button className="px-3 py-1 rounded-full text-xs font-medium border border-dashed border-secondary-300 text-secondary-400 hover:border-primary-300 hover:text-primary-600">+ Add</button>
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-secondary-700 dark:text-secondary-300">Bio</label>
            <Textarea placeholder="Tell us about yourself..." rows={3} defaultValue="Experienced HVAC technician with 5+ years in residential AC repair and installation." />
          </div>
          <Button type="submit" loading={isLoading} className="w-full" icon={<Save className="h-4 w-4" />}>
            Save Changes
          </Button>
        </form>
      </Card>
    </div>
  );
}
