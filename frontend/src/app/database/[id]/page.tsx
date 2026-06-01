'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { StatusBadge, LoadingSkeleton, ErrorBoundary } from '@/components/shared';
import { useResources } from '@/hooks';
import { Button } from '@/components/ui/button';
import type { AutonomousDatabase } from '@/lib/types';

export default function DatabaseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { data: adb, loading, error, fetchOne } = useResources<AutonomousDatabase>();

  useEffect(() => {
    if (params.id) {
      fetchOne(`/api/database/autonomous/${params.id}`);
    }
  }, [params.id, fetchOne]);

  return (
    <DashboardLayout title="Database Details">
      <ErrorBoundary>
        <Button
          variant="link"
          onClick={() => router.push('/database')}
          className="mb-4 justify-start gap-1 px-0 text-muted-foreground hover:text-foreground"
        >
          ← Back to Databases
        </Button>

        {loading ? (
          <LoadingSkeleton variant="detail" />
        ) : error ? (
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
            {error}
          </div>
        ) : adb ? (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold">{adb.displayName}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  DB Name: {adb.dbName} · OCID: {adb.id}
                </p>
              </div>
              <StatusBadge status={adb.lifecycleState} pulse />
            </div>

            {/* Connection string */}
            {adb.connectionStrings && (
              <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950/30">
                <p className="text-xs font-medium uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Connection Strings
                </p>
                <pre className="mt-2 overflow-x-auto text-xs text-blue-800 dark:text-blue-300">
                  {JSON.stringify(adb.connectionStrings, null, 2)}
                </pre>
              </div>
            )}

            {/* Details Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <DetailField label="Workload Type" value={adb.workloadType} />
              <DetailField label="DB Version" value={adb.dbVersion} />
              <DetailField label="OCPU Cores" value={String(adb.cpuCoreCount)} />
              <DetailField label="Storage" value={`${adb.dataStorageSizeInTBs} TB`} />
              <DetailField label="License Model" value={adb.licenseModel === 'LICENSE_INCLUDED' ? 'License Included' : 'BYOL'} />
              <DetailField label="Auto Scaling" value={adb.isAutoScalingEnabled ? 'Enabled' : 'Disabled'} />
              <DetailField label="Free Tier" value={adb.isFreeTier ? 'Yes' : 'No'} />
              <DetailField label="Created" value={new Date(adb.timeCreated).toLocaleString()} />
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button variant="secondary">
                {adb.lifecycleState === 'AVAILABLE' ? 'Stop' : 'Start'}
              </Button>
              <Button variant="outline">Scale</Button>
              <Button variant="destructive">Terminate</Button>
            </div>
          </div>
        ) : null}
      </ErrorBoundary>
    </DashboardLayout>
  );
}

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border bg-card p-3">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm font-medium text-card-foreground">{value}</p>
    </div>
  );
}
