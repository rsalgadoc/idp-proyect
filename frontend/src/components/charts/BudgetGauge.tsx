'use client';

import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';

interface BudgetGaugeProps {
  label: string;
  spent: number;
  budget: number;
  currency?: string;
  formatCurrency?: (amount: number) => string;
}

export default function BudgetGauge({
  label,
  spent,
  budget,
  currency = 'USD',
  formatCurrency,
}: BudgetGaugeProps) {
  const percentage = budget > 0 ? Math.round((spent / budget) * 100) : 0;
  const remaining = budget - spent;

  const getColor = (pct: number) => {
    if (pct >= 90) return 'bg-destructive';
    if (pct >= 70) return 'bg-amber-500';
    return 'bg-green-500';
  };

  const getBgColor = (pct: number) => {
    if (pct >= 90) return 'bg-destructive/20';
    if (pct >= 70) return 'bg-amber-500/20';
    return 'bg-green-500/20';
  };

  const getTextColor = (pct: number) => {
    if (pct >= 90) return 'text-destructive';
    if (pct >= 70) return 'text-amber-600 dark:text-amber-400';
    return 'text-green-600 dark:text-green-400';
  };

  const fmt = formatCurrency ?? ((n: number) =>
    new Intl.NumberFormat('es-ES', { style: 'currency', currency, minimumFractionDigits: 0 }).format(n)
  );

  return (
    <Card>
      <CardContent className="p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">{label}</span>
          <span className={cn('text-xs font-semibold', getTextColor(percentage))}>
            {percentage}%
          </span>
        </div>

        {/* Bar */}
        <div className={cn('h-3 w-full overflow-hidden rounded-full', getBgColor(percentage))}>
          <div
            className={cn('h-full rounded-full transition-all duration-500', getColor(percentage))}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>

        {/* Labels */}
        <div className="mt-2 flex justify-between text-xs text-muted-foreground">
          <span>Spent: {fmt(spent)}</span>
          <span>Budget: {fmt(budget)}</span>
        </div>

        {remaining >= 0 ? (
          <p className="mt-1 text-xs text-muted-foreground">
            Remaining: {fmt(remaining)}
          </p>
        ) : (
          <p className="mt-1 text-xs text-destructive">
            Exceeded by: {fmt(Math.abs(remaining))}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
