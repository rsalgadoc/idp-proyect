'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { StatusBadge, LoadingSkeleton, ErrorBoundary } from '@/components/shared';
import { useResources } from '@/hooks';
import { Button } from '@/components/ui/button';
import type { Instance } from '@/lib/types';

export default function ComputeDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { data: instance, loading, error, fetchOne } = useResources<Instance>();

  useEffect(() => {
    if (params.id) {
      fetchOne(`/api/compute/instances/${params.id}`);
    }
  }, [params.id, fetchOne]);

  return (
    <DashboardLayout title="Instance Details">
      <ErrorBoundary>
        <Button
          variant="link"
          onClick={() => router.push('/core-infrastructure/compute')}
          className="mb-4 justify-start gap-1 px-0 text-muted-foreground hover:text-foreground"
        >
          ← Back to Instances
        </Button>

        {loading ? (
          <LoadingSkeleton variant="detail" />
        ) : error ? (
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
            {error}
          </div>
        ) : instance ? (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold">{instance.displayName}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Instance OCID: {instance.id}
                </p>
              </div>
              <StatusBadge status={instance.lifecycleState} pulse />
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <DetailField label="Shape" value={instance.shape} />
              <DetailField label="Availability Domain" value={instance.availabilityDomain} />
              <DetailField label="Region" value={instance.region} />
              <DetailField label="Compartment" value={instance.compartmentId} />
              <DetailField label="Created" value={new Date(instance.timeCreated).toLocaleString()} />
            </div>

            {/* Placeholder for network / VNIC info */}
            <div className="rounded-xl border bg-card p-4">
              <h3 className="mb-2 text-sm font-semibold">Attached VNICs</h3>
              <p className="text-sm text-muted-foreground">
                VNIC information will be fetched from the backend.
              </p>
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
