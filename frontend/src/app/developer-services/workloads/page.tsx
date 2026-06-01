'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { EmptyState } from '@/components/shared';

export default function WorkloadsPage() {
  return (
    <DashboardLayout title="Workloads">
      <div className="mb-6">
        <p className="text-sm text-muted-foreground">
          View and manage Kubernetes workloads across your OKE clusters.
        </p>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard label="Total Workloads" value="—" />
        <SummaryCard label="Deployments" value="—" />
        <SummaryCard label="Pods Running" value="—" />
      </div>

      <EmptyState
        icon="▣"
        title="Workload Overview"
        description="Select a cluster to view its deployed workloads, or connect a kubeconfig to enable real-time monitoring."
      />

      {/* Placeholder for cluster selector and workload table */}
      <div className="mt-8 rounded-xl border bg-card p-6">
        <h3 className="mb-4 text-sm font-semibold">Kubernetes Workloads</h3>
        <div className="space-y-3">
          {['Deployments', 'StatefulSets', 'DaemonSets', 'Jobs', 'Services'].map((kind) => (
            <div
              key={kind}
              className="flex items-center justify-between rounded-lg border px-4 py-3 text-sm"
            >
              <span className="font-medium">{kind}</span>
              <span className="text-muted-foreground">0</span>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

function SummaryCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border bg-card p-4">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-bold">{value}</p>
    </div>
  );
}
