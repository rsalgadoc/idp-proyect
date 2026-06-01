'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { ResourceTable, EmptyState, StatusBadge, LoadingSkeleton } from '@/components/shared';
import { CompartmentSelect } from '@/components/forms';
import { useResources } from '@/hooks';
import { Button } from '@/components/ui/button';
import type { Column, RowAction } from '@/components/shared';
import type { AutonomousDatabase } from '@/lib/types';

const columns: Column<AutonomousDatabase>[] = [
  { key: 'displayName', header: 'Name', sortable: true },
  { key: 'dbName', header: 'DB Name', sortable: true },
  { key: 'workloadType', header: 'Workload', sortable: true },
  {
    key: 'lifecycleState',
    header: 'State',
    render: (adb) => <StatusBadge status={adb.lifecycleState} pulse />,
  },
  { key: 'cpuCoreCount', header: 'OCPU', sortable: true },
  {
    key: 'dataStorageSizeInTBs',
    header: 'Storage (TB)',
    sortable: true,
    hideOnMobile: true,
  },
  {
    key: 'timeCreated',
    header: 'Created',
    sortable: true,
    render: (adb) => new Date(adb.timeCreated).toLocaleDateString(),
    hideOnMobile: true,
  },
];

export default function DatabaseListPage() {
  const router = useRouter();
  const { list, loading, fetchList, remove } = useResources<AutonomousDatabase>();
  const [compartmentId, setCompartmentId] = useState('');

  const actions: RowAction<AutonomousDatabase>[] = [
    {
      label: 'View Details',
      icon: '→',
      onClick: (adb) => router.push(`/database/${adb.id}`),
    },
    {
      label: 'Start/Stop',
      icon: '⏻',
      onClick: (adb) => {
        const action = adb.lifecycleState === 'AVAILABLE' ? 'stop' : 'start';
        fetch(`/api/database/autonomous/${adb.id}/${action}`, { method: 'POST' });
      },
      visible: (adb) => ['AVAILABLE', 'STOPPED'].includes(adb.lifecycleState),
    },
    {
      label: 'Delete',
      icon: '✕',
      variant: 'danger',
      onClick: (adb) => {
        if (confirm(`Delete database "${adb.displayName}"?`)) {
          remove(`/api/database/autonomous/${adb.id}`, (item) => item.id === adb.id);
        }
      },
    },
  ];

  return (
    <DashboardLayout title="Autonomous Databases">
      <div className="mb-6 flex flex-wrap items-end gap-4">
        <CompartmentSelect
          value={compartmentId}
          onChange={(id) => {
            setCompartmentId(id);
            if (id) fetchList('/api/database/autonomous', { compartmentId: id });
          }}
          className="w-72"
        />
        <Button onClick={() => router.push('/database/create')}>
          + New Database
        </Button>
      </div>

      {!compartmentId ? (
        <EmptyState
          icon="⬡"
          title="Select a compartment"
          description="Choose a compartment above to list Autonomous Databases."
        />
      ) : loading ? (
        <LoadingSkeleton variant="table" count={5} />
      ) : (
        <ResourceTable
          columns={columns}
          data={list}
          keyExtractor={(adb) => adb.id}
          actions={actions}
          onRowClick={(adb) => router.push(`/database/${adb.id}`)}
          emptyMessage="No Autonomous Databases found."
          emptyAction={{
            label: '+ Create Database',
            onClick: () => router.push('/database/create'),
          }}
        />
      )}
    </DashboardLayout>
  );
}
