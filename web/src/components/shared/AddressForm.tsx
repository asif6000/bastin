import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { addressSchema, type Address } from '@/lib/validators';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { MapPin, Home, Building2, Navigation } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AddressFormProps {
  onSubmit: (data: any) => void;
  defaultValues?: Partial<any>;
  isLoading?: boolean;
  className?: string;
}

const addressLabels = [
  { value: 'home', label: 'Home', icon: Home },
  { value: 'office', label: 'Office', icon: Building2 },
  { value: 'other', label: 'Other', icon: MapPin },
];

export function AddressForm({ onSubmit, defaultValues, isLoading, className }: AddressFormProps) {
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      label: 'home',
      address_line: '',
      city: '',
      zone: '',
      pincode: '',
      is_default: false,
      ...defaultValues,
    },
  });

  const selectedLabel = watch('label');

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={cn('space-y-5', className)}>
      <div>
        <label className="mb-2 block text-sm font-medium text-secondary-700 dark:text-secondary-300">
          Address Label
        </label>
        <div className="flex gap-2">
          {addressLabels.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              onClick={() => setValue('label', value)}
              className={cn(
                'flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all',
                selectedLabel === value
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10 text-primary-700 dark:text-primary-400'
                  : 'border-secondary-200 dark:border-dark-border text-secondary-500 hover:border-primary-300'
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <Input
        label="Full Address"
        placeholder="House/Flat No., Street, Area"
        error={errors.address_line?.message as string}
        icon={<MapPin className="h-4 w-4" />}
        {...register('address_line')}
      />

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="City"
          placeholder="Enter city"
          error={errors.city?.message as string}
          {...register('city')}
        />
        <Input
          label="Zone/Area"
          placeholder="Enter zone"
          error={errors.zone?.message as string}
          {...register('zone')}
        />
      </div>

      <Input
        label="Pincode"
        placeholder="Enter pincode"
        error={errors.pincode?.message as string}
        {...register('pincode')}
      />

      <Switch
        label="Set as default address"
        checked={watch('is_default')}
        onChange={(checked) => setValue('is_default', checked)}
      />

      <Button type="submit" loading={isLoading} className="w-full">
        Save Address
      </Button>
    </form>
  );
}
