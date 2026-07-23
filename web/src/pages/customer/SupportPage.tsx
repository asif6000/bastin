import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import { Accordion } from '@/components/ui/accordion';
import { PageTransition } from '@/components/shared/PageTransition';
import { MessageSquare, Phone, MessageCircle, Mail, Send } from 'lucide-react';
import { toast } from 'sonner';

const faqs = [
  { q: 'How do I book a service?', a: 'Simply browse our services, select the one you need, choose a date and time, and complete the booking.' },
  { q: 'Can I cancel a booking?', a: 'Yes, you can cancel a booking up to 2 hours before the scheduled time without any charge.' },
  { q: 'What payment methods are accepted?', a: 'We accept credit/debit cards, bKash, Nagad, SSLCommerz, and cash on delivery.' },
  { q: 'How are service professionals verified?', a: 'All our professionals undergo background checks, skill assessments, and training before joining.' },
];

export default function SupportPage() {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Message sent! We will get back to you soon.');
    setSubject('');
    setMessage('');
  };

  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-10">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary-50 dark:bg-primary-500/10">
            <MessageSquare className="h-8 w-8 text-primary-600" />
          </div>
          <h1 className="text-3xl font-bold text-secondary-900 dark:text-white">Help & Support</h1>
          <p className="text-secondary-400 mt-2">We&apos;re here to help</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <a href="tel:+15551234567" className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-dark-card border border-secondary-100 dark:border-dark-border hover:shadow-soft transition-all">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-500/10 text-primary-600">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-secondary-400">Call Us</p>
              <p className="text-sm font-semibold text-secondary-900 dark:text-white">+1 (555) 123-4567</p>
            </div>
          </a>
          <a href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-dark-card border border-secondary-100 dark:border-dark-border hover:shadow-soft transition-all">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10 text-success">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-secondary-400">WhatsApp</p>
              <p className="text-sm font-semibold text-secondary-900 dark:text-white">Chat with us</p>
            </div>
          </a>
          <a href="mailto:support@homeserv.com" className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-dark-card border border-secondary-100 dark:border-dark-border hover:shadow-soft transition-all">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-info/10 text-info">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-secondary-400">Email</p>
              <p className="text-sm font-semibold text-secondary-900 dark:text-white">support@homeserv.com</p>
            </div>
          </a>
        </div>

        <Card className="p-6 mb-10">
          <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Frequently Asked Questions</h2>
          <Accordion
            items={faqs.map((faq, i) => ({
              value: `faq-${i}`,
              title: faq.q,
              content: faq.a,
            }))}
          />
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Contact Us</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Select
              label="Subject"
              placeholder="Select a topic"
              options={[
                { value: 'booking', label: 'Booking Issue' },
                { value: 'payment', label: 'Payment Issue' },
                { value: 'service', label: 'Service Feedback' },
                { value: 'other', label: 'Other' },
              ]}
              onChange={setSubject}
            />
            <div>
              <label className="mb-1.5 block text-sm font-medium text-secondary-700">Message</label>
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your issue..."
                rows={4}
              />
            </div>
            <Button type="submit" className="w-full" icon={<Send className="h-4 w-4" />}>
              Send Message
            </Button>
          </form>
        </Card>
      </div>
    </PageTransition>
  );
}
