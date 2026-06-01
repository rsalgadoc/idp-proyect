'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { ResourceTable, EmptyState, StatusBadge, LoadingSkeleton, StatCard } from '@/components/shared';
import { BudgetGauge } from '@/components/charts';
import { CompartmentSelect } from '@/components/forms';
import { useResources } from '@/hooks';
import { Button } from '@/components/ui/button';
import type { Column, RowAction } from '@/components/shared';
import type { Budget } from '@/lib/types';

const columns: Column<Budget>[] = [
  { key: 'displayName', header: 'Name', sortable: true },
  { key: 'amount', header: 'Budget', sortable: true, render: (b) => `$${b.amount.toLocaleString()}` },
  { key: 'actualSpend', header: 'Spent', sortable: true, render: (b) => `$${b.actualSpend.toLocaleString()}` },
  { key: 'resetPeriod', header: 'Period', sortable: true, hideOnMobile: true },
  {
    key: 'lifecycleState',
    header: 'State',
    render: (b) => <StatusBadge status={b.lifecycleState} />,
  },
  { key: 'alertRuleCount', header: 'Alerts', hideOnMobile: true },
];

export default function BudgetsPage() {
  const { list, loading, fetchList } = useResources<Budget>();
  const [compartmentId, setCompartmentId] = useState('');

  const actions: RowAction<Budget>[] = [
    { label: 'View Details', icon: '→', onClick: () => {} },
    { label: 'Edit', icon: '✎', onClick: () => {} },
  ];

  const totalBudget = list.reduce((s, b) => s + b.amount, 0);
  const totalSpent = list.reduce((s, b) => s + b.actualSpend, 0);

  return (
    <DashboardLayout title="Budgets">
      <div className="mb-6 flex flex-wrap items-end gap-4">
        <CompartmentSelect
          value={compartmentId}
          onChange={(id) => {
            setCompartmentId(id);
            if (id) fetchList('/api/governance/budgets', { compartmentId: id });
          }}
          className="w-72"
        />
        <Button>+ New Budget</Button>
      </div>

      {!compartmentId ? (
        <EmptyState
          icon="◆"
          title="Select a compartment"
          description="Choose a compartment above to view budget rules."
        />
      ) : loading ? (
        <LoadingSkeleton variant="table" count={5} />
      ) : (
        <>
          {list.length > 0 && (
            <>
              <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <StatCard title="Total Budget" value={`$${totalBudget.toLocaleString()}`} icon="◆" variant="primary" />
                <StatCard title="Total Spent" value={`$${totalSpent.toLocaleString()}`} icon="$" />
                <StatCard
                  title="Utilization"
                  value={totalBudget > 0 ? `${Math.round((totalSpent / totalBudget) * 100)}%` : '0%'}
                  icon="%"
                  variant={totalBudget > 0 && totalSpent / totalBudget > 0.8 ? 'warning' : 'default'}
                />
              </div>

              <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {list.slice(0, 6).map((budget) => (
                  <BudgetGauge
                    key={budget.id}
                    label={budget.displayName}
                    spent={budget.actualSpend}
                    budget={budget.amount}
                  />
                ))}
              </div>
            </>
          )}

          <ResourceTable
            columns={columns}
            data={list}
            keyExtractor={(b) => b.id}
            actions={actions}
            emptyMessage="No budgets found in this compartment."
            emptyAction={{
              label: '+ Create Budget',
              onClick: () => {},
            }}
          />
        </>
      )}
    </DashboardLayout>
  );
}
