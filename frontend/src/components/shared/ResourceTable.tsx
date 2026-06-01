'use client';

import { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

// ─── Column Definition ─────────────────────────────────────────────────────

export interface Column<T> {
  key: keyof T | string;
  header: string;
  sortable?: boolean;
  render?: (item: T) => React.ReactNode;
  cellClassName?: string;
  hideOnMobile?: boolean;
}

// ─── Actions ───────────────────────────────────────────────────────────────

export interface RowAction<T> {
  label: string;
  icon?: string;
  onClick: (item: T) => void;
  variant?: 'default' | 'danger';
  visible?: (item: T) => boolean;
}

// ─── ResourceTable ─────────────────────────────────────────────────────────

interface ResourceTableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (item: T) => string;
  loading?: boolean;
  emptyMessage?: string;
  emptyAction?: { label: string; onClick: () => void };
  actions?: RowAction<T>[];
  onRowClick?: (item: T) => void;
  pageSize?: number;
}

export default function ResourceTable<T>({
  columns,
  data,
  keyExtractor,
  loading = false,
  emptyMessage = 'No resources found.',
  emptyAction,
  actions,
  onRowClick,
  pageSize = 10,
}: ResourceTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(0);
  const [openActionRow, setOpenActionRow] = useState<string | null>(null);

  // Sorting
  const sorted = useMemo(() => {
    if (!sortKey) return data;
    return [...data].sort((a, b) => {
      const aVal = String((a as Record<string, unknown>)[sortKey] ?? '');
      const bVal = String((b as Record<string, unknown>)[sortKey] ?? '');
      const cmp = aVal.localeCompare(bVal);
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [data, sortKey, sortDir]);

  // Pagination
  const totalPages = Math.ceil(sorted.length / pageSize);
  const pageData = sorted.slice(currentPage * pageSize, (currentPage + 1) * pageSize);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const cellValue = (item: T, col: Column<T>): React.ReactNode => {
    if (col.render) return col.render(item);
    return String((item as Record<string, unknown>)[col.key as string] ?? '-');
  };

  if (loading) {
    return (
      <div className="overflow-hidden rounded-lg border">
        <div className="space-y-3 p-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-10 animate-pulse rounded bg-muted" />
          ))}
        </div>
      </div>
    );
  }

  if (sorted.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-12">
        <p className="text-sm text-muted-foreground">{emptyMessage}</p>
        {emptyAction && (
          <Button onClick={emptyAction.onClick} className="mt-3">
            {emptyAction.label}
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map((col) => (
              <TableHead
                key={col.key as string}
                className={cn(
                  col.sortable && 'cursor-pointer select-none hover:text-foreground',
                  col.hideOnMobile && 'hidden sm:table-cell',
                  col.cellClassName
                )}
                onClick={() => col.sortable && handleSort(col.key as string)}
              >
                <span className="inline-flex items-center gap-1">
                  {col.header}
                  {sortKey === col.key && (
                    <span className="text-muted-foreground">{sortDir === 'asc' ? '▲' : '▼'}</span>
                  )}
                </span>
              </TableHead>
            ))}
            {actions && actions.length > 0 && (
              <TableHead className="relative">
                <span className="sr-only">Actions</span>
              </TableHead>
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {pageData.map((item) => {
            const key = keyExtractor(item);
            return (
              <TableRow
                key={key}
                className={cn(onRowClick && 'cursor-pointer')}
                onClick={() => onRowClick?.(item)}
              >
                {columns.map((col) => (
                  <TableCell
                    key={col.key as string}
                    className={cn(
                      col.hideOnMobile && 'hidden sm:table-cell',
                      col.cellClassName
                    )}
                  >
                    {cellValue(item, col)}
                  </TableCell>
                ))}

                {/* Actions menu */}
                {actions && actions.length > 0 && (
                  <TableCell className="relative text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenActionRow(openActionRow === key ? null : key);
                      }}
                      className="h-8 w-8 p-0"
                    >
                      ⋯
                    </Button>

                    {openActionRow === key && (
                      <div className="absolute right-0 z-10 mt-1 w-44 origin-top-right rounded-md border bg-popover shadow-lg">
                        <div className="py-1">
                          {actions
                            .filter((a) => !a.visible || a.visible(item))
                            .map((action) => (
                              <Button
                                key={action.label}
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  action.onClick(item);
                                  setOpenActionRow(null);
                                }}
                                className={cn(
                                  'flex w-full items-center gap-2 justify-start rounded-none px-4 py-2 text-sm',
                                  action.variant === 'danger'
                                    ? 'text-destructive hover:bg-destructive/10'
                                    : 'text-popover-foreground'
                                )}
                              >
                                {action.icon && <span>{action.icon}</span>}
                                {action.label}
                              </Button>
                            ))}
                        </div>
                      </div>
                    )}
                  </TableCell>
                )}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t px-4 py-3">
          <p className="text-sm text-muted-foreground">
            Page {currentPage + 1} of {totalPages}
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 0}
              onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
            >
              ← Prev
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage >= totalPages - 1}
              onClick={() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1))}
            >
              Next →
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
