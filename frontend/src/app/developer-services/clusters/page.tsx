'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { ResourceTable, EmptyState, StatusBadge, LoadingSkeleton, StatCard } from '@/components/shared';
import { CompartmentSelect } from '@/components/forms';
import { useResources } from '@/hooks';
import { Button } from '@/components/ui/button';
import type { Column, RowAction } from '@/components/shared';
import type { Cluster } from '@/lib/types';

const columns: Column<Cluster>[] = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'kubernetesVersion', header: 'K8s Version', sortable: true },
  {
    key: 'clusterType',
    header: 'Type',
    render: (c) => (c.clusterType === 'ENHANCED_CLUSTER' ? 'Enhanced' : 'Basic'),
    hideOnMobile: true,
  },
  {
    key: 'lifecycleState',
    header: 'State',
    render: (c) => <StatusBadge status={c.lifecycleState} pulse />,
  },
  {
    key: 'timeCreated',
    header: 'Created',
    sortable: true,
    render: (c) => new Date(c.timeCreated).toLocaleDateString(),
    hideOnMobile: true,
  },
];

export default function ClusterListPage() {
  const router = useRouter();
  const { list, loading, fetchList } = useResources<Cluster>();
  const [compartmentId, setCompartmentId] = useState('');

  const actions: RowAction<Cluster>[] = [
    {
      label: 'View Details',
      icon: '→',
      onClick: (cluster) => router.push(`/developer-services/clusters/${cluster.id}`),
    },
    {
      label: 'Manage Node Pools',
      icon: '⊞',
      onClick: (cluster) => router.push(`/developer-services/clusters/${cluster.id}?tab=nodepools`),
    },
  ];

  const activeClusters = list.filter((c) => c.lifecycleState === 'ACTIVE').length;

  return (
    <DashboardLayout title="OKE Clusters">
      <div className="mb-6 flex flex-wrap items-end gap-4">
        <CompartmentSelect
          value={compartmentId}
          onChange={(id) => {
            setCompartmentId(id);
            if (id) fetchList('/api/oke/clusters', { compartmentId: id });
          }}
          className="w-72"
        />
        <Button onClick={() => router.push('/developer-services/clusters/new')}>
          + New Cluster
        </Button>
      </div>

      {!compartmentId ? (
        <EmptyState
          icon="◎"
          title="Select a compartment"
          description="Choose a compartment above to list OKE clusters."
        />
      ) : loading ? (
        <LoadingSkeleton variant="table" count={5} />
      ) : (
        <>
          {/* Summary cards */}
          {list.length > 0 && (
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <StatCard title="Total Clusters" value={list.length} icon="◎" />
              <StatCard title="Active" value={activeClusters} icon="●" variant="primary" />
              <StatCard
                title="K8s Version"
                value={list[0]?.kubernetesVersion ?? '-'}
                description="Latest cluster version"
              />
            </div>
          )}

          <ResourceTable
            columns={columns}
            data={list}
            keyExtractor={(c) => c.id}
            actions={actions}
            onRowClick={(cluster) => router.push(`/developer-services/clusters/${cluster.id}`)}
            emptyMessage="No OKE clusters found."
            emptyAction={{
              label: '+ Create Cluster',
              onClick: () => router.push('/developer-services/clusters/new'),
            }}
          />
        </>
      )}
    </DashboardLayout>
  );
}
