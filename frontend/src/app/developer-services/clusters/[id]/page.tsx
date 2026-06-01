'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { StatusBadge, LoadingSkeleton, StatCard, ErrorBoundary } from '@/components/shared';
import { ResourceUsageChart } from '@/components/charts';
import { useResources } from '@/hooks';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import type { Cluster, NodePool } from '@/lib/types';

export default function ClusterDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { data: cluster, loading, fetchOne } = useResources<Cluster>();
  const { list: nodePools, fetchList } = useResources<NodePool>();

  useEffect(() => {
    if (params.id) {
      fetchOne(`/api/oke/clusters/${params.id}`);
    }
  }, [params.id, fetchOne]);

  return (
    <DashboardLayout title="Cluster Details">
      <ErrorBoundary>
        <Button
          variant="link"
          onClick={() => router.push('/developer-services/clusters')}
          className="mb-4 justify-start gap-1 px-0 text-muted-foreground hover:text-foreground"
        >
          ← Back to Clusters
        </Button>

        {loading ? (
          <LoadingSkeleton variant="detail" />
        ) : cluster ? (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold">{cluster.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Cluster ID: {cluster.id} · K8s {cluster.kubernetesVersion}
                </p>
              </div>
              <StatusBadge status={cluster.lifecycleState} pulse />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <StatCard title="Type" value={cluster.clusterType === 'ENHANCED_CLUSTER' ? 'Enhanced' : 'Basic'} />
              <StatCard title="Endpoint" value={cluster.endpointConfig?.kubernetesEndpoint ? 'Enabled' : 'Disabled'} />
              <StatCard
                title="Created"
                value={new Date(cluster.timeCreated).toLocaleDateString()}
              />
            </div>

            {/* Tabs */}
            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="nodepools">Node Pools</TabsTrigger>
                <TabsTrigger value="workloads">Workloads</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="rounded-xl border bg-card p-4">
                  <h3 className="mb-3 text-sm font-semibold">Cluster Info</h3>
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">VCN</dt>
                      <dd className="font-medium">{cluster.vcnId}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">K8s Version</dt>
                      <dd className="font-medium">{cluster.kubernetesVersion}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Public Endpoint</dt>
                      <dd className="font-medium">
                        {cluster.endpointConfig?.publicEndpointEnabled ? 'Yes' : 'No'}
                      </dd>
                    </div>
                  </dl>
                </div>

                <ResourceUsageChart
                  title="Cluster Utilization"
                  items={[
                    { label: 'Nodes', used: 0, total: 0, unit: 'nodes' },
                    { label: 'Pods', used: 0, total: 0, unit: 'pods' },
                    { label: 'CPU', used: 0, total: 0, unit: '%' },
                  ]}
                />
              </TabsContent>

              <TabsContent value="nodepools">
                <div className="rounded-xl border bg-card p-4">
                  <h3 className="mb-3 text-sm font-semibold">Node Pools</h3>
                  <p className="text-sm text-muted-foreground">
                    Node pool management will list and scale node pools via{' '}
                    <code className="rounded bg-muted px-1 py-0.5 text-xs">ContainerEngineClient</code>.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="workloads">
                <div className="rounded-xl border bg-card p-4">
                  <h3 className="mb-3 text-sm font-semibold">Workloads</h3>
                  <p className="text-sm text-muted-foreground">
                    Deployed workloads (Deployments, StatefulSets, etc.) will be listed here.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        ) : null}
      </ErrorBoundary>
    </DashboardLayout>
  );
}
