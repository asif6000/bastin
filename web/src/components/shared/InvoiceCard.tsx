import { cn } from '@/lib/utils';
import { formatCurrency } from '@/lib/utils';
import { StatusBadge } from '@/components/ui/status-badge';
import { Button } from '@/components/ui/button';
import { FileText, Download, Printer } from 'lucide-react';
import type { Invoice } from '@/types';

interface InvoiceCardProps {
  invoice: Invoice;
  onDownload?: (id: string) => void;
  onPrint?: (id: string) => void;
  onPay?: (id: string) => void;
  className?: string;
}

export function InvoiceCard({ invoice, onDownload, onPrint, onPay, className }: InvoiceCardProps) {
  return (
    <div className={cn(
      'rounded-2xl bg-white dark:bg-dark-card border border-secondary-100 dark:border-dark-border p-5 hover:shadow-soft transition-shadow',
      className
    )}>
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-sm text-secondary-900 dark:text-white">
              {invoice.invoice_number}
            </p>
            <p className="text-xs text-secondary-400">
              {new Date(invoice.created_at).toLocaleDateString('en-US', {
                year: 'numeric', month: 'short', day: 'numeric'
              })}
            </p>
          </div>
        </div>
        <StatusBadge status={invoice.status} />
      </div>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-secondary-400 mb-0.5">Amount</p>
          <p className="text-lg font-bold text-secondary-900 dark:text-white">
            {formatCurrency(invoice.total)}
          </p>
        </div>
        <div className="flex gap-2">
          {onPay && (
            <Button size="sm" onClick={() => onPay(invoice.id)}>
              Pay Now
            </Button>
          )}
          {onDownload && (
            <Button variant="ghost" size="sm" onClick={() => onDownload(invoice.id)}>
              <Download className="h-4 w-4" />
            </Button>
          )}
          {onPrint && (
            <Button variant="ghost" size="sm" onClick={() => onPrint(invoice.id)}>
              <Printer className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
