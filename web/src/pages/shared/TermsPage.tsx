import { PageTransition } from '@/components/shared/PageTransition';
import { Card } from '@/components/ui/card';
import { FileText } from 'lucide-react';

export default function TermsPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-10">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary-50 dark:bg-primary-500/10">
            <FileText className="h-8 w-8 text-primary-600" />
          </div>
          <h1 className="text-3xl font-bold text-secondary-900 dark:text-white">Terms & Conditions</h1>
          <p className="text-secondary-400 mt-2">Last updated: January 2025</p>
        </div>

        <Card className="p-6 space-y-6">
          <section>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">1. Acceptance of Terms</h2>
            <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
              By accessing or using HomeServ&apos;s platform, you agree to be bound by these Terms & Conditions. If you do not agree with any part, you must not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">2. Services Description</h2>
            <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
              HomeServ connects customers with verified service professionals for home services including but not limited to AC repair, plumbing, electrical work, cleaning, and painting. We facilitate bookings, payments, and communication between parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">3. User Responsibilities</h2>
            <ul className="list-disc pl-6 space-y-2 text-secondary-600 dark:text-secondary-400 leading-relaxed">
              <li>Provide accurate and complete information during registration and booking</li>
              <li>Maintain the confidentiality of your account credentials</li>
              <li>Use the platform in compliance with all applicable laws</li>
              <li>Not engage in fraudulent or abusive activities</li>
              <li>Communicate respectfully with service professionals</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">4. Booking & Cancellation</h2>
            <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
              Bookings are confirmed upon payment or deposit. Cancellation policies vary by service. Customers may cancel within 24 hours of booking for a full refund. Cancellations after 24 hours may incur a fee. Service providers may cancel bookings due to unforeseen circumstances with full refund to the customer.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">5. Payments & Pricing</h2>
            <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
              All prices are listed in the applicable currency and are inclusive of applicable taxes unless stated otherwise. Payment methods include credit/debit cards, SSLCommerz, bKash, Nagad, wallet balance, and cash on delivery. Prices are subject to change without prior notice.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">6. Limitation of Liability</h2>
            <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
              HomeServ acts as an intermediary platform. We are not liable for any direct, indirect, incidental, or consequential damages arising from services provided by third-party professionals. Our liability is limited to the amount paid for the specific service in question.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">7. Intellectual Property</h2>
            <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
              All content, logos, trademarks, and software on this platform are the property of HomeServ and are protected by intellectual property laws. You may not reproduce, distribute, or create derivative works without our express permission.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">8. Modifications</h2>
            <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
              We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting. Continued use of the platform after changes constitutes acceptance of the new terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">9. Contact</h2>
            <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
              For questions about these terms, please contact us at legal@homeserv.com or visit our Support page.
            </p>
          </section>
        </Card>
      </div>
    </PageTransition>
  );
}
