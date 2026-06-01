'use client';

import { usePathname } from 'next/navigation';

const breadcrumbMap: Record<string, string> = {
  '/': 'Dashboard',
  '/core-infrastructure/vcn': 'Virtual Cloud Networks',
  '/core-infrastructure/compute': 'Compute Instances',
  '/core-infrastructure/compute/create': 'New Instance',
  '/database': 'Autonomous Databases',
  '/database/create': 'New Database',
  '/developer-services/clusters': 'OKE Clusters',
  '/developer-services/workloads': 'Workloads',
  '/governance/budgets': 'Budgets',
  '/governance/compartments': 'Compartments',
};

interface HeaderProps {
  title?: string;
}

export default function Header({ title }: HeaderProps) {
  const pathname = usePathname();

  const segments = pathname.split('/').filter(Boolean);
  const breadcrumbs = segments.map((_, i) => {
    const href = '/' + segments.slice(0, i + 1).join('/');
    return {
      href,
      label: breadcrumbMap[href] ?? segments[i].replace(/-/g, ' '),
    };
  });

  const pageTitle = title ?? breadcrumbMap[pathname] ?? 'IDP Portal';

  return (
    <header className="flex h-14 items-center justify-between border-b bg-card px-6">
      {/* Left: Title + Breadcrumb */}
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-semibold text-card-foreground">
          {pageTitle}
        </h1>

        {breadcrumbs.length > 1 && (
          <nav aria-label="Breadcrumb" className="hidden sm:flex">
            <ol className="flex items-center gap-1.5 text-sm text-muted-foreground">
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.href} className="flex items-center gap-1.5">
                  {i > 0 && <span className="text-muted-foreground/50">/</span>}
                  <span className="capitalize">{crumb.label}</span>
                </li>
              ))}
            </ol>
          </nav>
        )}
      </div>

      {/* Right: Actions placeholder */}
      <div className="flex items-center gap-3">
        <span className="hidden rounded-md bg-muted px-3 py-1 text-xs font-medium text-muted-foreground sm:inline-block">
          Compartment: Root
        </span>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
          U
        </div>
      </div>
    </header>
  );
}
