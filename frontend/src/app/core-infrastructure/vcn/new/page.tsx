'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { CompartmentSelect, RegionSelect } from '@/components/forms';
import { useResources } from '@/hooks';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Vcn } from '@/lib/types';

export default function CreateVcnPage() {
  const router = useRouter();
  const { create, loading } = useResources<Vcn>();

  const [form, setForm] = useState({
    displayName: '',
    compartmentId: '',
    cidrBlock: '10.0.0.0/16',
    dnsLabel: '',
    region: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.displayName || !form.compartmentId) return;

    const result = await create('/api/network/vcns', {
      displayName: form.displayName,
      compartmentId: form.compartmentId,
      cidrBlock: form.cidrBlock,
      dnsLabel: form.dnsLabel || undefined,
    });
    if (result) router.push('/core-infrastructure/vcn');
  };

  return (
    <DashboardLayout title="New VCN">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-xl border bg-card p-6">
          <h2 className="mb-6 text-lg font-semibold">Provision Virtual Cloud Network</h2>

          <p className="mb-6 text-sm text-muted-foreground">
            Define a new Virtual Cloud Network (VCN) with its CIDR block and optional DNS label.
            The backend will call <code className="rounded bg-muted px-1 py-0.5 text-xs">VirtualNetworkClient.createVcn()</code>.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium">
                VCN Name <span className="text-destructive">*</span>
              </label>
              <Input
                type="text"
                value={form.displayName}
                onChange={(e) => setForm({ ...form, displayName: e.target.value })}
                placeholder="e.g., production-vcn"
                required
              />
            </div>

            <CompartmentSelect
              value={form.compartmentId}
              onChange={(id) => setForm({ ...form, compartmentId: id })}
            />

            <RegionSelect
              value={form.region}
              onChange={(region) => setForm({ ...form, region })}
            />

            <div>
              <label className="mb-1.5 block text-sm font-medium">
                CIDR Block <span className="text-destructive">*</span>
              </label>
              <Input
                type="text"
                value={form.cidrBlock}
                onChange={(e) => setForm({ ...form, cidrBlock: e.target.value })}
                placeholder="10.0.0.0/16"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium">DNS Label</label>
              <Input
                type="text"
                value={form.dnsLabel}
                onChange={(e) => setForm({ ...form, dnsLabel: e.target.value })}
                placeholder="Optional DNS label"
              />
              <p className="mt-1 text-xs text-muted-foreground">
                A DNS label for the VCN, used in private DNS resolution.
              </p>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                disabled={loading || !form.displayName || !form.compartmentId}
              >
                {loading ? 'Creating...' : 'Create VCN'}
              </Button>
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
