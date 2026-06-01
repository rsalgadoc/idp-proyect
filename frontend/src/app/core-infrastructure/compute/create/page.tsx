'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { CompartmentSelect, RegionSelect, SubnetSelect } from '@/components/forms';
import { useResources } from '@/hooks';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Instance } from '@/lib/types';

export default function CreateInstancePage() {
  const router = useRouter();
  const { create, loading } = useResources<Instance>();

  const [form, setForm] = useState({
    displayName: '',
    compartmentId: '',
    availabilityDomain: '',
    shape: 'VM.Standard.E4.Flex',
    subnetId: '',
    region: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.displayName || !form.compartmentId || !form.subnetId) return;

    const result = await create('/api/compute/instances', {
      displayName: form.displayName,
      compartmentId: form.compartmentId,
      availabilityDomain: form.availabilityDomain,
      shape: form.shape,
      subnetId: form.subnetId,
    });
    if (result) router.push('/core-infrastructure/compute');
  };

  const shapes = [
    { value: 'VM.Standard.E4.Flex', label: 'VM.Standard.E4.Flex — 1-16 OCPU, 1-128 GB' },
    { value: 'VM.Standard.E5.Flex', label: 'VM.Standard.E5.Flex — 1-24 OCPU, 1-192 GB' },
    { value: 'VM.Standard.A1.Flex', label: 'VM.Standard.A1.Flex — Arm, 1-80 OCPU' },
    { value: 'VM.Standard3.Flex', label: 'VM.Standard3.Flex — Intel, 1-18 OCPU' },
    { value: 'BM.Standard.E4.128', label: 'BM.Standard.E4.128 — Bare metal, 128 OCPU' },
  ];

  return (
    <DashboardLayout title="New Instance">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-xl border bg-card p-6">
          <h2 className="mb-6 text-lg font-semibold">Launch Compute Instance</h2>

          <p className="mb-6 text-sm text-muted-foreground">
            Provision a new compute instance via <code className="rounded bg-muted px-1 py-0.5 text-xs">ComputeClient.launchInstance()</code>.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label className="mb-1.5 block text-sm font-medium">
                Instance Name <span className="text-destructive">*</span>
              </label>
              <Input
                type="text"
                value={form.displayName}
                onChange={(e) => setForm({ ...form, displayName: e.target.value })}
                placeholder="e.g., web-server-01"
                required
              />
            </div>

            {/* Compartment */}
            <CompartmentSelect
              value={form.compartmentId}
              onChange={(id) => setForm({ ...form, compartmentId: id })}
            />

            {/* Region */}
            <RegionSelect
              value={form.region}
              onChange={(region) => setForm({ ...form, region })}
            />

            {/* Shape */}
            <div>
              <label className="mb-1.5 block text-sm font-medium">Shape</label>
              <select
                value={form.shape}
                onChange={(e) => setForm({ ...form, shape: e.target.value })}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {shapes.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
            </div>

            {/* Subnet */}
            <SubnetSelect
              value={form.subnetId}
              onChange={(id) => setForm({ ...form, subnetId: id })}
              compartmentId={form.compartmentId}
            />

            {/* Availability Domain */}
            <div>
              <label className="mb-1.5 block text-sm font-medium">Availability Domain</label>
              <Input
                type="text"
                value={form.availabilityDomain}
                onChange={(e) => setForm({ ...form, availabilityDomain: e.target.value })}
                placeholder="e.g., AD-1"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                disabled={loading || !form.displayName || !form.compartmentId || !form.subnetId}
              >
                {loading ? 'Launching...' : 'Launch Instance'}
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
