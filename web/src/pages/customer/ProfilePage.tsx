import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { profileSchema } from '@/lib/validators';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { PageTransition } from '@/components/shared/PageTransition';
import { User, Mail, Phone, Camera, Save } from 'lucide-react';
import { toast } from 'sonner';

export default function ProfilePage() {
  const { user, setUser } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
    },
  });

  const onSubmit = async (data: any) => {
    setIsLoading(true);
    try {
      setUser({ ...user!, ...data });
      toast.success('Profile updated');
    } catch (err: any) {
      toast.error('Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageTransition>
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-8">My Profile</h1>

        <div className="flex flex-col items-center mb-8">
          <div className="relative">
            <Avatar name={user?.name} size="2xl" />
            <Button variant="primary" size="icon" className="absolute bottom-0 right-0 !rounded-full shadow-soft">
              <Camera className="h-4 w-4" />
            </Button>
          </div>
          <h2 className="mt-3 text-lg font-bold text-secondary-900 dark:text-white">{user?.name}</h2>
          <p className="text-sm text-secondary-400 capitalize">{user?.role}</p>
        </div>

        <Card className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Full Name"
              icon={<User className="h-4 w-4" />}
              error={errors.name?.message as string}
              {...register('name')}
            />
            <Input
              label="Email"
              type="email"
              icon={<Mail className="h-4 w-4" />}
              error={errors.email?.message as string}
              {...register('email')}
            />
            <Input
              label="Phone"
              type="tel"
              icon={<Phone className="h-4 w-4" />}
              error={errors.phone?.message as string}
              {...register('phone')}
            />
            <Button type="submit" loading={isLoading} className="w-full" icon={<Save className="h-4 w-4" />}>
              Save Changes
            </Button>
          </form>
        </Card>
      </div>
    </PageTransition>
  );
}
