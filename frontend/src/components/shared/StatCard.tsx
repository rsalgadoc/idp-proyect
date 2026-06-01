'use client';

import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';

interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'default' | 'primary' | 'warning' | 'danger';
  loading?: boolean;
  onClick?: () => void;
}

const variantStyles: Record<string, string> = {
  default: '',
  primary: 'border-primary/30 bg-primary/5',
  warning: 'border-amber-500/30 bg-amber-50 dark:bg-amber-950/20',
  danger: 'border-red-500/30 bg-red-50 dark:bg-red-950/20',
};

export default function StatCard({
  title,
  value,
  description,
  icon,
  trend,
  variant = 'default',
  loading = false,
  onClick,
}: StatCardProps) {
  return (
    <Card
      className={cn(
        'transition-all duration-200',
        variantStyles[variant],
        onClick && !loading && 'cursor-pointer hover:shadow-md',
        loading && 'animate-pulse'
      )}
    >
      <CardContent className={cn('p-4', onClick && 'cursor-pointer')} onClick={onClick}>
        {/* Header */}
        <div className="flex items-start justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {title}
          </span>
          {icon && <span className="text-xl text-muted-foreground">{icon}</span>}
        </div>

        {/* Value */}
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-foreground">
            {value}
          </span>

          {/* Trend badge */}
          {trend && (
            <span
              className={cn(
                'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium',
                trend.isPositive
                  ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                  : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
              )}
            >
              {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
            </span>
          )}
        </div>

        {/* Description */}
        {description && (
          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}
