'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { StatusBadge, LoadingSkeleton, ErrorBoundary } from '@/components/shared';
import { useResources } from '@/hooks';
import { Button } from '@/components/ui/button';
import type { Vcn } from '@/lib/types';

export default function VcnDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { data: vcn, loading, error, fetchOne } = useResources<Vcn>();

  useEffect(() => {
    if (params.id) {
      fetchOne(`/api/network/vcns/${params.id}`);
    }
  }, [params.id, fetchOne]);

  return (
    <DashboardLayout title="VCN Details">
      <ErrorBoundary>
        <Button
          variant="link"
          onClick={() => router.back()}
          className="mb-4 justify-start gap-1 px-0 text-muted-foreground hover:text-foreground"
        >
          ← Back to VCNs
        </Button>

        {loading ? (
          <LoadingSkeleton variant="detail" />
        ) : error ? (
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
            {error}
          </div>
        ) : vcn ? (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold">{vcn.displayName}</h2>
                <p className="mt-1 text-sm text-muted-foreground">VCN ID: {vcn.id}</p>
              </div>
              <StatusBadge status={vcn.lifecycleState} pulse />
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <DetailField label="CIDR Block" value={vcn.cidrBlock} />
              <DetailField label="Compartment" value={vcn.compartmentId} />
              <DetailField label="DNS Label" value={vcn.dnsLabel ?? '-'} />
              <DetailField label="Created" value={new Date(vcn.timeCreated).toLocaleString()} />
            </div>

            {/* Subnets Section */}
            <div>
              <h3 className="mb-3 text-lg font-semibold">Subnets</h3>
              <p className="text-sm text-muted-foreground">
                Subnet listing will be fetched from the backend.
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
