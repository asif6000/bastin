import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Tabs } from '@/components/ui/tabs';
import { Save, Upload, Mail, Phone, Globe, Building2, CreditCard, MessageSquare, Settings2 } from 'lucide-react';
import { toast } from 'sonner';

export default function SettingsPage() {
  const [tab, setTab] = useState('general');

  const handleSave = () => toast.success('Settings saved');

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-6">Settings</h1>

        <Tabs
          tabs={[
            { value: 'general', label: 'General', icon: <Settings2 className="h-4 w-4" /> },
            { value: 'business', label: 'Business', icon: <Building2 className="h-4 w-4" /> },
            { value: 'payment', label: 'Payment', icon: <CreditCard className="h-4 w-4" /> },
            { value: 'email', label: 'Email/SMS', icon: <Mail className="h-4 w-4" /> },
          ]}
          value={tab}
          onChange={setTab}
          variant="underline"
        >
          {tab === 'general' && (
            <Card className="p-6">
              <div className="space-y-4">
                <Input label="Site Name" defaultValue="HomeServ" />
                <Input label="Site Description" defaultValue="Premium Home Services Platform" />
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-secondary-700">Logo</label>
                  <Button variant="outline" icon={<Upload className="h-4 w-4" />}>Upload Logo</Button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Currency" defaultValue="USD" />
                  <Input label="Timezone" defaultValue="America/New_York" />
                </div>
                <Input label="Tax Percentage (%)" type="number" defaultValue="5" />
                <Input label="Commission Percentage (%)" type="number" defaultValue="15" />
                <Button onClick={handleSave} icon={<Save className="h-4 w-4" />}>Save Settings</Button>
              </div>
            </Card>
          )}

          {tab === 'business' && (
            <Card className="p-6">
              <div className="space-y-4">
                <Input label="Business Name" defaultValue="HomeServ LLC" />
                <Input label="Contact Email" type="email" defaultValue="hello@homeserv.com" icon={<Mail className="h-4 w-4" />} />
                <Input label="Contact Phone" defaultValue="+1 (555) 123-4567" icon={<Phone className="h-4 w-4" />} />
                <Textarea label="Address" rows={2} defaultValue="123 Service Lane, New York, NY 10001" />
                <div className="grid grid-cols-3 gap-4">
                  <Input label="Facebook" placeholder="URL" />
                  <Input label="Twitter" placeholder="URL" />
                  <Input label="Instagram" placeholder="URL" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Booking Lead Time (hours)" type="number" defaultValue="2" />
                  <Input label="Max Booking Days" type="number" defaultValue="30" />
                </div>
                <Button onClick={handleSave} icon={<Save className="h-4 w-4" />}>Save Settings</Button>
              </div>
            </Card>
          )}

          {tab === 'payment' && (
            <Card className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div><p className="font-medium text-secondary-900 dark:text-white">Stripe</p><p className="text-xs text-secondary-400">Accept credit/debit cards</p></div>
                  <Switch checked={true} onChange={() => {}} />
                </div>
                <Input label="Publishable Key" type="password" defaultValue="pk_test_..." />
                <Input label="Secret Key" type="password" defaultValue="sk_test_..." />
                <div className="flex items-center justify-between pt-4 border-t">
                  <div><p className="font-medium text-secondary-900 dark:text-white">SSLCommerz</p><p className="text-xs text-secondary-400">Bangladesh payment gateway</p></div>
                  <Switch checked={false} onChange={() => {}} />
                </div>
                <div className="flex items-center justify-between">
                  <div><p className="font-medium text-secondary-900 dark:text-white">Cash on Delivery</p><p className="text-xs text-secondary-400">Pay when service is delivered</p></div>
                  <Switch checked={true} onChange={() => {}} />
                </div>
                <Button onClick={handleSave} icon={<Save className="h-4 w-4" />}>Save Settings</Button>
              </div>
            </Card>
          )}

          {tab === 'email' && (
            <Card className="p-6">
              <div className="space-y-4">
                <Input label="SMTP Host" defaultValue="smtp.sendgrid.net" />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="SMTP Port" defaultValue="587" />
                  <Input label="SMTP Username" defaultValue="apikey" />
                </div>
                <Input label="SMTP Password" type="password" />
                <div className="pt-4 border-t">
                  <Input label="Twilio Account SID" type="password" />
                  <div className="mt-4">
                    <Input label="Twilio Auth Token" type="password" />
                  </div>
                </div>
                <Button onClick={handleSave} icon={<Save className="h-4 w-4" />}>Save Settings</Button>
              </div>
            </Card>
          )}
        </Tabs>
      </motion.div>
    </div>
  );
}
