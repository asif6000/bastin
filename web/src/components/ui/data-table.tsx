import { useState, useMemo, type ReactNode } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
  type VisibilityState,
  type PaginationState,
} from '@tanstack/react-table';
import { cn } from '@/lib/utils';
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';
import { Pagination } from './pagination';
import { SearchInput } from './search-input';
import LoadingSpinner from './loading-spinner';
import { EmptyState } from './empty-state';
import { ErrorState } from './error-state';
import { Inbox } from 'lucide-react';

interface DataTableProps<TData> {
  columns: ColumnDef<TData, any>[];
  data: TData[];
  isLoading?: boolean;
  isError?: boolean;
  errorMessage?: string;
  onRetry?: () => void;
  searchPlaceholder?: string;
  searchColumn?: string;
  emptyMessage?: string;
  showSearch?: boolean;
  pageSize?: number;
  className?: string;
  onRowClick?: (row: TData) => void;
}

export function DataTable<TData>({
  columns,
  data,
  isLoading,
  isError,
  errorMessage,
  onRetry,
  searchPlaceholder = 'Search...',
  searchColumn = 'name',
  emptyMessage = 'No data found',
  showSearch = true,
  pageSize = 10,
  className,
  onRowClick,
}: DataTableProps<TData>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState('');

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    state: {
      sorting,
      columnFilters,
      globalFilter,
    },
    initialState: {
      pagination: { pageSize, pageIndex: 0 },
    },
  });

  if (isLoading) return <LoadingSpinner className="py-20" />;
  if (isError) return <ErrorState message={errorMessage} onRetry={onRetry} />;

  return (
    <div className={cn('space-y-4', className)}>
      {showSearch && (
        <SearchInput
          value={globalFilter}
          onChange={setGlobalFilter}
          placeholder={searchPlaceholder}
          className="max-w-sm"
        />
      )}

      <div className="overflow-x-auto rounded-2xl border border-secondary-200 dark:border-dark-border">
        <table className="w-full">
          <thead>
            <tr className="border-b border-secondary-200 dark:border-dark-border bg-secondary-50 dark:bg-secondary-800/50">
              {table.getHeaderGroups().map((headerGroup) =>
                headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className={cn(
                      'px-4 py-3.5 text-left text-xs font-semibold text-secondary-500 dark:text-secondary-400 uppercase tracking-wider',
                      header.column.getCanSort() && 'cursor-pointer select-none hover:text-secondary-700 dark:hover:text-secondary-200'
                    )}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <div className="flex items-center gap-1">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {header.column.getCanSort() && (
                        <span className="text-secondary-300">
                          {{
                            asc: <ChevronUp className="h-3.5 w-3.5" />,
                            desc: <ChevronDown className="h-3.5 w-3.5" />,
                          }[header.column.getIsSorted() as string] ?? <ChevronsUpDown className="h-3.5 w-3.5" />}
                        </span>
                      )}
                    </div>
                  </th>
                ))
              )}
            </tr>
          </thead>
          <tbody>
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length}>
                  <EmptyState
                    icon={<Inbox className="h-10 w-10" />}
                    title={emptyMessage}
                  />
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  onClick={() => onRowClick?.(row.original)}
                  className={cn(
                    'border-b border-secondary-100 dark:border-dark-border last:border-0 transition-colors',
                    onRowClick && 'cursor-pointer hover:bg-secondary-50 dark:hover:bg-secondary-800/50'
                  )}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-3 text-sm text-secondary-700 dark:text-secondary-300">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {table.getPageCount() > 1 && (
        <Pagination
          currentPage={table.getState().pagination.pageIndex + 1}
          totalPages={table.getPageCount()}
          onPageChange={(page) => table.setPageIndex(page - 1)}
        />
      )}

      <div className="text-xs text-secondary-400 text-center">
        Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} to{' '}
        {Math.min(
          (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
          data.length
        )}{' '}
        of {data.length} results
      </div>
    </div>
  );
}