import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '@/components/shared/PageTransition';
import { Pagination } from '@/components/shared/Pagination';
import { InvoiceCard } from '@/components/shared/InvoiceCard';
import { EmptyState } from '@/components/ui/empty-state';
import { FileText, Download, Printer, Search } from 'lucide-react';
import { toast } from 'sonner';
import type { Invoice } from '@/types';

const initialInvoices: Invoice[] = [
  { id: 'inv1', booking_id: 'b1', invoice_number: 'INV-2024-001', customer_id: 'c1', subtotal: 1499, discount: 0, tax: 75, total: 1574, status: 'paid', created_at: '2024-01-10', paid_at: '2024-01-10' },
  { id: 'inv2', booking_id: 'b2', invoice_number: 'INV-2024-002', customer_id: 'c1', subtotal: 799, discount: 0, tax: 40, total: 839, status: 'unpaid', created_at: '2024-01-18' },
  { id: 'inv3', booking_id: 'b3', invoice_number: 'INV-2024-003', customer_id: 'c1', subtotal: 2999, discount: 0, tax: 150, total: 3149, status: 'paid', created_at: '2024-01-25', paid_at: '2024-01-26' },
  { id: 'inv4', booking_id: 'b4', invoice_number: 'INV-2024-004', customer_id: 'c1', subtotal: 4999, discount: 0, tax: 250, total: 5249, status: 'unpaid', created_at: '2024-02-01' },
  { id: 'inv5', booking_id: 'b5', invoice_number: 'INV-2024-005', customer_id: 'c1', subtotal: 1299, discount: 0, tax: 65, total: 1364, status: 'unpaid', created_at: '2024-01-08' },
];

const ITEMS_PER_PAGE = 4;

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState(initialInvoices);
  const [filter, setFilter] = useState<'all' | 'paid' | 'unpaid'>('all');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (filter === 'all') return invoices;
    return invoices.filter((inv) => inv.status === filter);
  }, [invoices, filter]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleDownload = (inv: Invoice) => {
    toast.success(`Downloading ${inv.invoice_number}...`);
  };

  const handlePrint = (inv: Invoice) => {
    toast.success(`Printing ${inv.invoice_number}...`);
  };

  const handlePay = (inv: Invoice) => {
    toast.success(`Redirecting to payment for ${inv.invoice_number}...`);
  };

  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Invoices</h1>
            <p className="text-sm text-secondary-400">{filtered.length} invoice{filtered.length !== 1 && 's'}</p>
          </div>
          <div className="flex gap-1 rounded-xl bg-secondary-100 dark:bg-secondary-800 p-1">
            {(['all', 'paid', 'unpaid'] as const).map((f) => (
              <button
                key={f}
                onClick={() => { setFilter(f); setPage(1); }}
                className={`px-4 py-1.5 text-sm font-medium rounded-lg capitalize transition-all ${
                  filter === f
                    ? 'bg-white dark:bg-dark-card text-secondary-900 dark:text-white shadow-sm'
                    : 'text-secondary-500 hover:text-secondary-700 dark:hover:text-secondary-300'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {paginated.length > 0 ? (
          <>
            <AnimatePresence mode="wait">
              <motion.div
                key={filter + page}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {paginated.map((inv, i) => (
                  <motion.div
                    key={inv.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                  >
                    <InvoiceCard
                      invoice={inv}
                      onDownload={inv.status === 'paid' ? () => handleDownload(inv) : undefined}
                      onPrint={inv.status === 'paid' ? () => handlePrint(inv) : undefined}
                      onPay={inv.status === 'unpaid' ? () => handlePay(inv) : undefined}
                    />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        ) : (
          <EmptyState
            icon={<FileText className="h-8 w-8" />}
            title="No invoices found"
            description={
              filter !== 'all'
                ? `No ${filter} invoices available.`
                : 'You have no invoices yet. Invoices will appear here after you book a service.'
            }
          />
        )}
      </div>
    </PageTransition>
  );
}
