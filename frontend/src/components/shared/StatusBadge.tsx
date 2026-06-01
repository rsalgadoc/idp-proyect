'use client';

import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

type StatusLevel = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

interface StatusBadgeProps {
  status: string;
  level?: StatusLevel;
  pulse?: boolean;
  size?: 'sm' | 'md';
}

const levelToBadgeVariant: Record<StatusLevel, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  success: 'default',
  warning: 'secondary',
  danger: 'destructive',
  info: 'default',
  neutral: 'outline',
};

const levelStyles: Record<StatusLevel, string> = {
  success: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800',
  warning: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800',
  danger: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800',
  info: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800',
  neutral: 'bg-muted text-muted-foreground',
};

const stateLevelMap: Record<string, StatusLevel> = {
  RUNNING: 'success',
  ACTIVE: 'success',
  AVAILABLE: 'success',
  STARTING: 'info',
  PROVISIONING: 'info',
  CREATING: 'info',
  UPDATING: 'info',
  SCALE_IN_PROGRESS: 'info',
  STOPPING: 'warning',
  STOPPED: 'warning',
  TERMINATING: 'danger',
  TERMINATED: 'danger',
  DELETING: 'danger',
  DELETED: 'danger',
  FAILED: 'danger',
  INACTIVE: 'neutral',
};

export default function StatusBadge({
  status,
  level,
  pulse = false,
  size = 'md',
}: StatusBadgeProps) {
  const resolvedLevel = level ?? stateLevelMap[status.toUpperCase()] ?? 'neutral';

  return (
    <Badge
      variant={levelToBadgeVariant[resolvedLevel]}
      className={cn(
        'inline-flex items-center gap-1.5 font-medium',
        size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-0.5 text-xs',
        levelStyles[resolvedLevel]
      )}
    >
      {pulse && (
        <span
          className={cn(
            'inline-block h-1.5 w-1.5 rounded-full',
            resolvedLevel === 'success' && 'bg-green-500',
            resolvedLevel === 'warning' && 'bg-amber-500',
            resolvedLevel === 'danger' && 'bg-red-500',
            resolvedLevel === 'info' && 'bg-blue-500',
            resolvedLevel === 'neutral' && 'bg-muted-foreground'
          )}
        />
      )}
      {status}
    </Badge>
  );
}
