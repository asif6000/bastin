import { PageTransition } from '@/components/shared/PageTransition';
import { Card } from '@/components/ui/card';
import { Shield } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-10">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary-50 dark:bg-primary-500/10">
            <Shield className="h-8 w-8 text-primary-600" />
          </div>
          <h1 className="text-3xl font-bold text-secondary-900 dark:text-white">Privacy Policy</h1>
          <p className="text-secondary-400 mt-2">Last updated: January 2025</p>
        </div>

        <Card className="p-6 space-y-6">
          <section>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">1. Information We Collect</h2>
            <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
              We collect information you provide directly, including your name, email address, phone number, billing address, and payment information. We also automatically collect certain data when you use our platform, such as IP address, browser type, device information, and usage patterns.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">2. How We Use Your Information</h2>
            <ul className="list-disc pl-6 space-y-2 text-secondary-600 dark:text-secondary-400 leading-relaxed">
              <li>Process and manage your bookings and payments</li>
              <li>Communicate with you about your account and services</li>
              <li>Improve and personalize your experience</li>
              <li>Send promotional offers and updates (with your consent)</li>
              <li>Detect and prevent fraudulent activities</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">3. Information Sharing</h2>
            <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
              We do not sell your personal information. We may share your data with service providers to fulfill bookings, payment processors to complete transactions, and law enforcement when required by law. Service providers receive only the information necessary to perform their services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">4. Data Security</h2>
            <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
              We implement industry-standard security measures including SSL encryption, secure data storage, and regular security audits. However, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security of your data.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">5. Your Rights</h2>
            <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
              You have the right to access, correct, or delete your personal data. You may opt out of marketing communications at any time. To exercise these rights, contact us at privacy@homeserv.com. We will respond to your request within 30 days.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">6. Cookies</h2>
            <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
              We use cookies and similar tracking technologies to enhance your experience, analyze usage, and serve targeted advertisements. You can control cookie preferences through your browser settings. Disabling cookies may affect certain platform features.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">7. Third-Party Services</h2>
            <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
              Our platform may contain links to third-party websites and services. We are not responsible for the privacy practices of these third parties. We encourage you to review their privacy policies before providing any personal information.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">8. Changes to This Policy</h2>
            <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
              We may update this privacy policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the &quot;Last updated&quot; date.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">9. Contact Us</h2>
            <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
              If you have any questions about this privacy policy, please contact our Data Protection Officer at privacy@homeserv.com or through our Support page.
            </p>
          </section>
        </Card>
      </div>
    </PageTransition>
  );
}
