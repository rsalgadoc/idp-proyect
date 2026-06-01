'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { CompartmentSelect } from '@/components/forms';
import { useResources } from '@/hooks';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import type { Cluster } from '@/lib/types';

const K8S_VERSIONS = [
  'v1.32.3',
  'v1.31.5',
  'v1.30.7',
  'v1.29.9',
];

export default function CreateClusterPage() {
  const router = useRouter();
  const { create, loading } = useResources<Cluster>();

  const [form, setForm] = useState({
    name: '',
    compartmentId: '',
    kubernetesVersion: 'v1.32.3',
    vcnId: '',
    subnetIds: '',
    clusterType: 'ENHANCED_CLUSTER' as 'ENHANCED_CLUSTER' | 'BASIC_CLUSTER',
    publicEndpointEnabled: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.compartmentId) return;

    const result = await create('/api/oke/clusters', {
      name: form.name,
      compartmentId: form.compartmentId,
      kubernetesVersion: form.kubernetesVersion,
      vcnId: form.vcnId,
      subnetIds: form.subnetIds.split(',').map((s) => s.trim()),
      clusterType: form.clusterType,
      publicEndpointEnabled: form.publicEndpointEnabled,
    });
    if (result) router.push('/developer-services/clusters');
  };

  return (
    <DashboardLayout title="New Cluster">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-xl border bg-card p-6">
          <h2 className="mb-6 text-lg font-semibold">Create OKE Cluster</h2>

          <p className="mb-6 text-sm text-muted-foreground">
            Provision a new Kubernetes cluster via{' '}
            <code className="rounded bg-muted px-1 py-0.5 text-xs">ContainerEngineClient.createCluster()</code>.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium">
                Cluster Name <span className="text-destructive">*</span>
              </label>
              <Input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., production-cluster"
                required
              />
            </div>

            <CompartmentSelect
              value={form.compartmentId}
              onChange={(id) => setForm({ ...form, compartmentId: id })}
            />

            <div>
              <label className="mb-1.5 block text-sm font-medium">Kubernetes Version</label>
              <select
                value={form.kubernetesVersion}
                onChange={(e) => setForm({ ...form, kubernetesVersion: e.target.value })}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {K8S_VERSIONS.map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium">VCN ID</label>
              <Input
                type="text"
                value={form.vcnId}
                onChange={(e) => setForm({ ...form, vcnId: e.target.value })}
                placeholder="OCID of the VCN"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium">
                Subnet IDs (comma-separated)
              </label>
              <Input
                type="text"
                value={form.subnetIds}
                onChange={(e) => setForm({ ...form, subnetIds: e.target.value })}
                placeholder="ocid1.subnet..., ocid1.subnet..."
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium">Cluster Type</label>
              <select
                value={form.clusterType}
                onChange={(e) => setForm({ ...form, clusterType: e.target.value as 'ENHANCED_CLUSTER' | 'BASIC_CLUSTER' })}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="ENHANCED_CLUSTER">Enhanced Cluster</option>
                <option value="BASIC_CLUSTER">Basic Cluster</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox
                id="public-endpoint"
                checked={form.publicEndpointEnabled}
                onCheckedChange={(checked) => setForm({ ...form, publicEndpointEnabled: checked === true })}
              />
              <Label htmlFor="public-endpoint">Public Kubernetes Endpoint</Label>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                disabled={loading || !form.name || !form.compartmentId}
              >
                {loading ? 'Creating...' : 'Create Cluster'}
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
