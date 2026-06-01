'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { ResourceTable, EmptyState, StatusBadge, LoadingSkeleton, StatCard } from '@/components/shared';
import { ResourceUsageChart } from '@/components/charts';
import { CompartmentSelect } from '@/components/forms';
import { useResources } from '@/hooks';
import type { Column } from '@/components/shared';
import type { Compartment, CompartmentQuota } from '@/lib/types';

const columns: Column<Compartment>[] = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'description', header: 'Description', hideOnMobile: true },
  {
    key: 'lifecycleState',
    header: 'State',
    render: (c) => <StatusBadge status={c.lifecycleState} />,
  },
  {
    key: 'timeCreated',
    header: 'Created',
    sortable: true,
    render: (c) => new Date(c.timeCreated).toLocaleDateString(),
    hideOnMobile: true,
  },
];

export default function CompartmentsPage() {
  const { list: compartments, loading, fetchList } = useResources<Compartment>();
  const { list: quotas } = useResources<CompartmentQuota>();
  const [compartmentId, setCompartmentId] = useState('');

  return (
    <DashboardLayout title="Compartments">
      <div className="mb-6 flex flex-wrap items-end gap-4">
        <CompartmentSelect
          value={compartmentId}
          onChange={(id) => {
            setCompartmentId(id);
            if (id) fetchList('/api/governance/compartments', { compartmentId: id });
          }}
          className="w-72"
        />
      </div>

      {!compartmentId ? (
        <EmptyState
          icon="▤"
          title="Select a compartment"
          description="Choose a compartment above to list its child compartments and view quota limits."
        />
      ) : loading ? (
        <LoadingSkeleton variant="table" count={5} />
      ) : (
        <>
          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard title="Compartments" value={compartments.length} icon="▤" variant="primary" />
            <StatCard title="Active" value={compartments.filter((c) => c.lifecycleState === 'ACTIVE').length} icon="●" />
            <StatCard title="Quota Policies" value={quotas.length} icon="⚖" />
          </div>

          <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <ResourceUsageChart
              title="Service Limits"
              items={[
                { label: 'Compute Cores', used: 0, total: 0, unit: 'cores' },
                { label: 'Block Storage', used: 0, total: 0, unit: 'GB' },
                { label: 'Databases', used: 0, total: 0, unit: 'instances' },
              ]}
            />
            <ResourceUsageChart
              title="Network & Cluster Limits"
              items={[
                { label: 'VCNs', used: 0, total: 0, unit: 'nets' },
                { label: 'Load Balancers', used: 0, total: 0, unit: 'lbs' },
                { label: 'Cluster Nodes', used: 0, total: 0, unit: 'nodes' },
              ]}
            />
          </div>

          <h3 className="mb-3 text-sm font-semibold">Compartments</h3>

          <ResourceTable
            columns={columns}
            data={compartments}
            keyExtractor={(c) => c.id}
            emptyMessage="No compartments found."
          />
        </>
      )}
    </DashboardLayout>
  );
}
