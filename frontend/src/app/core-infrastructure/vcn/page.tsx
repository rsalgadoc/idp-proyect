'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { ResourceTable, EmptyState, StatusBadge, LoadingSkeleton } from '@/components/shared';
import { CompartmentSelect } from '@/components/forms';
import { useResources } from '@/hooks';
import { Button } from '@/components/ui/button';
import type { Column, RowAction } from '@/components/shared';
import type { Vcn } from '@/lib/types';

const columns: Column<Vcn>[] = [
  { key: 'displayName', header: 'Name', sortable: true },
  { key: 'cidrBlock', header: 'CIDR Block', sortable: true },
  { key: 'dnsLabel', header: 'DNS Label', hideOnMobile: true },
  {
    key: 'lifecycleState',
    header: 'State',
    render: (vcn) => <StatusBadge status={vcn.lifecycleState} pulse />,
  },
  {
    key: 'timeCreated',
    header: 'Created',
    sortable: true,
    render: (vcn) => new Date(vcn.timeCreated).toLocaleDateString(),
    hideOnMobile: true,
  },
];

export default function VcnListPage() {
  const router = useRouter();
  const { list, loading, fetchList, remove } = useResources<Vcn>();
  const [compartmentId, setCompartmentId] = useState('');

  const actions: RowAction<Vcn>[] = [
    {
      label: 'View Details',
      icon: '→',
      onClick: (vcn) => router.push(`/core-infrastructure/vcn/${vcn.id}`),
    },
    {
      label: 'Delete',
      icon: '✕',
      variant: 'danger',
      onClick: (vcn) => {
        if (confirm(`Delete VCN "${vcn.displayName}"?`)) {
          remove(`/api/network/vcns/${vcn.id}`, (item) => item.id === vcn.id);
        }
      },
    },
  ];

  return (
    <DashboardLayout title="Virtual Cloud Networks">
      <div className="mb-6 flex flex-wrap items-end gap-4">
        <CompartmentSelect
          value={compartmentId}
          onChange={(id) => {
            setCompartmentId(id);
            if (id) fetchList('/api/network/vcns', { compartmentId: id });
          }}
          className="w-72"
        />
        <Button onClick={() => router.push('/core-infrastructure/vcn/new')}>
          + New VCN
        </Button>
      </div>

      {!compartmentId ? (
        <EmptyState
          icon="◇"
          title="Select a compartment"
          description="Choose a compartment above to list Virtual Cloud Networks."
        />
      ) : loading ? (
        <LoadingSkeleton variant="table" count={5} />
      ) : (
        <ResourceTable
          columns={columns}
          data={list}
          keyExtractor={(v) => v.id}
          actions={actions}
          onRowClick={(vcn) => router.push(`/core-infrastructure/vcn/${vcn.id}`)}
          emptyMessage="No VCNs found in this compartment."
          emptyAction={{
            label: '+ Create VCN',
            onClick: () => router.push('/core-infrastructure/vcn/new'),
          }}
        />
      )}
    </DashboardLayout>
  );
}
