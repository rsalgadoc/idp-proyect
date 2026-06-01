'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

// ─── Navigation Items ──────────────────────────────────────────────────────

interface NavItem {
  label: string;
  href: string;
  icon: string;
  section: 'core-infrastructure' | 'database' | 'developer-services' | 'governance';
}

const navItems: NavItem[] = [
  {
    label: 'Dashboard',
    href: '/',
    icon: '◻',
    section: 'core-infrastructure',
  },
  {
    label: 'Core Infrastructure',
    href: '#',
    icon: '',
    section: 'core-infrastructure',
  },
  {
    label: 'Virtual Cloud Networks',
    href: '/core-infrastructure/vcn',
    icon: '◇',
    section: 'core-infrastructure',
  },
  {
    label: 'Compute Instances',
    href: '/core-infrastructure/compute',
    icon: '□',
    section: 'core-infrastructure',
  },
  {
    label: 'Database',
    href: '#',
    icon: '',
    section: 'database',
  },
  {
    label: 'Autonomous Databases',
    href: '/database',
    icon: '⬡',
    section: 'database',
  },
  {
    label: 'Developer Services',
    href: '#',
    icon: '',
    section: 'developer-services',
  },
  {
    label: 'OKE Clusters',
    href: '/developer-services/clusters',
    icon: '◎',
    section: 'developer-services',
  },
  {
    label: 'Workloads',
    href: '/developer-services/workloads',
    icon: '▣',
    section: 'developer-services',
  },
  {
    label: 'Governance & FinOps',
    href: '#',
    icon: '',
    section: 'governance',
  },
  {
    label: 'Budgets',
    href: '/governance/budgets',
    icon: '◆',
    section: 'governance',
  },
  {
    label: 'Compartments',
    href: '/governance/compartments',
    icon: '▤',
    section: 'governance',
  },
];

function getSectionBadge(section: string): string {
  switch (section) {
    case 'core-infrastructure': return 'INFRA';
    case 'database': return 'DB';
    case 'developer-services': return 'DEV';
    case 'governance': return 'GOV';
    default: return '';
  }
}

interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

export default function Sidebar({ collapsed = false, onToggle }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        'flex h-screen flex-col border-r bg-card text-card-foreground transition-all duration-200',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="flex h-14 items-center justify-between border-b px-4">
        {!collapsed && (
          <span className="text-lg font-bold">IDP Portal</span>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className="h-8 w-8"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? '▶' : '◀'}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-2">
          {navItems.map((item) => {
            const isSectionHeader = item.href === '#';
            const isActive = !isSectionHeader && pathname === item.href;

            if (isSectionHeader) {
              if (collapsed) return null;
              return (
                <li
                  key={item.label}
                  className="mt-4 mb-1 px-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  <span className="inline-block rounded bg-muted px-1.5 py-0.5 text-[9px]">
                    {getSectionBadge(item.section)}
                  </span>{' '}
                  {item.label}
                </li>
              );
            }

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  )}
                >
                  {collapsed ? (
                    <span className="mx-auto text-lg">{item.icon}</span>
                  ) : (
                    <>
                      <span className="w-5 text-center text-lg">{item.icon}</span>
                      <span>{item.label}</span>
                    </>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="border-t px-4 py-3">
          <p className="text-xs text-muted-foreground">
            OCI SDK · Quarkus Backend
          </p>
        </div>
      )}
    </aside>
  );
}
