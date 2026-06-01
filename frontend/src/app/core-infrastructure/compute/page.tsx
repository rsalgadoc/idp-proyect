'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { ResourceTable, EmptyState, StatusBadge, LoadingSkeleton } from '@/components/shared';
import { CompartmentSelect } from '@/components/forms';
import { useResources } from '@/hooks';
import { Button } from '@/components/ui/button';
import type { Column, RowAction } from '@/components/shared';
import type { Instance } from '@/lib/types';

const columns: Column<Instance>[] = [
  { key: 'displayName', header: 'Name', sortable: true },
  { key: 'shape', header: 'Shape', sortable: true },
  {
    key: 'lifecycleState',
    header: 'State',
    render: (inst) => <StatusBadge status={inst.lifecycleState} pulse />,
  },
  { key: 'availabilityDomain', header: 'AD', hideOnMobile: true },
  { key: 'region', header: 'Region', hideOnMobile: true },
  {
    key: 'timeCreated',
    header: 'Created',
    sortable: true,
    render: (inst) => new Date(inst.timeCreated).toLocaleDateString(),
    hideOnMobile: true,
  },
];

export default function ComputeListPage() {
  const router = useRouter();
  const { list, loading, fetchList, remove } = useResources<Instance>();
  const [compartmentId, setCompartmentId] = useState('');

  const actions: RowAction<Instance>[] = [
    {
      label: 'View Details',
      icon: '→',
      onClick: (inst) => router.push(`/core-infrastructure/compute/${inst.id}`),
    },
    {
      label: 'Terminate',
      icon: '✕',
      variant: 'danger',
      onClick: (inst) => {
        if (confirm(`Terminate instance "${inst.displayName}"?`)) {
          remove(`/api/compute/instances/${inst.id}`, (item) => item.id === inst.id);
        }
      },
    },
  ];

  return (
    <DashboardLayout title="Compute Instances">
      <div className="mb-6 flex flex-wrap items-end gap-4">
        <CompartmentSelect
          value={compartmentId}
          onChange={(id) => {
            setCompartmentId(id);
            if (id) fetchList('/api/compute/instances', { compartmentId: id });
          }}
          className="w-72"
        />
        <Button onClick={() => router.push('/core-infrastructure/compute/create')}>
          + New Instance
        </Button>
      </div>

      {!compartmentId ? (
        <EmptyState
          icon="□"
          title="Select a compartment"
          description="Choose a compartment above to list compute instances."
        />
      ) : loading ? (
        <LoadingSkeleton variant="table" count={5} />
      ) : (
        <ResourceTable
          columns={columns}
          data={list}
          keyExtractor={(i) => i.id}
          actions={actions}
          onRowClick={(inst) => router.push(`/core-infrastructure/compute/${inst.id}`)}
          emptyMessage="No compute instances found."
          emptyAction={{
            label: '+ Launch Instance',
            onClick: () => router.push('/core-infrastructure/compute/create'),
          }}
        />
      )}
    </DashboardLayout>
  );
}
