import { Card } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { PageTransition } from '@/components/shared/PageTransition';
import { useThemeStore } from '@/store/themeStore';
import { Sun, Moon, Globe, Bell, Trash2, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';

export default function SettingsPage() {
  const { theme, direction, setTheme, setDirection, toggleTheme } = useThemeStore();

  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-8">Settings</h1>

        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Appearance</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {theme === 'dark' ? <Moon className="h-5 w-5 text-secondary-400" /> : <Sun className="h-5 w-5 text-secondary-400" />}
                  <div>
                    <p className="text-sm font-medium text-secondary-900 dark:text-white">Dark Mode</p>
                    <p className="text-xs text-secondary-400">Toggle dark/light theme</p>
                  </div>
                </div>
                <Switch checked={theme === 'dark'} onChange={toggleTheme} />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Globe className="h-5 w-5 text-secondary-400" />
                  <div>
                    <p className="text-sm font-medium text-secondary-900 dark:text-white">Direction</p>
                    <p className="text-xs text-secondary-400">RTL / LTR</p>
                  </div>
                </div>
                <Select
                  value={direction}
                  onChange={(v) => setDirection(v as 'ltr' | 'rtl')}
                  options={[
                    { value: 'ltr', label: 'LTR' },
                    { value: 'rtl', label: 'RTL' },
                  ]}
                  className="w-24"
                />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Notifications</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="h-5 w-5 text-secondary-400" />
                  <div>
                    <p className="text-sm font-medium text-secondary-900 dark:text-white">Push Notifications</p>
                    <p className="text-xs text-secondary-400">Receive booking updates</p>
                  </div>
                </div>
                <Switch checked={true} onChange={() => toast.success('Push notifications updated')} />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="h-5 w-5 text-secondary-400" />
                  <div>
                    <p className="text-sm font-medium text-secondary-900 dark:text-white">Email Notifications</p>
                    <p className="text-xs text-secondary-400">Receive promotional emails</p>
                  </div>
                </div>
                <Switch checked={false} onChange={() => toast.success('Email preferences updated')} />
              </div>
            </div>
          </Card>

          <Card className="p-6 border-danger/20">
            <h2 className="font-semibold text-danger mb-4">Danger Zone</h2>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-danger" />
                <div>
                  <p className="text-sm font-medium text-secondary-900 dark:text-white">Delete Account</p>
                  <p className="text-xs text-secondary-400">Permanently delete your account</p>
                </div>
              </div>
              <Button variant="danger" size="sm" icon={<Trash2 className="h-4 w-4" />}
                onClick={() => toast.error('This action is irreversible')}>
                Delete
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </PageTransition>
  );
}
