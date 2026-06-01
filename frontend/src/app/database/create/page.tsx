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
import type { AutonomousDatabase } from '@/lib/types';

const WORKLOAD_TYPES = [
  { value: 'OLTP', label: 'Transaction Processing (OLTP)' },
  { value: 'DW', label: 'Data Warehouse (DW)' },
  { value: 'AJ', label: 'Autonomous JSON Database' },
  { value: 'APEX', label: 'APEX' },
];

const LICENSE_MODELS = [
  { value: 'LICENSE_INCLUDED', label: 'License Included' },
  { value: 'BRING_YOUR_OWN_LICENSE', label: 'Bring Your Own License (BYOL)' },
];

export default function CreateDatabasePage() {
  const router = useRouter();
  const { create, loading } = useResources<AutonomousDatabase>();

  const [form, setForm] = useState({
    displayName: '',
    compartmentId: '',
    dbName: '',
    adminPassword: '',
    workloadType: 'OLTP',
    cpuCoreCount: 1,
    dataStorageSizeInTBs: 1,
    licenseModel: 'LICENSE_INCLUDED',
    isAutoScalingEnabled: false,
    isFreeTier: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.displayName || !form.compartmentId || !form.dbName || !form.adminPassword) return;

    const result = await create('/api/database/autonomous', {
      displayName: form.displayName,
      compartmentId: form.compartmentId,
      dbName: form.dbName,
      adminPassword: form.adminPassword,
      workloadType: form.workloadType,
      cpuCoreCount: form.cpuCoreCount,
      dataStorageSizeInTBs: form.dataStorageSizeInTBs,
      licenseModel: form.licenseModel,
      isAutoScalingEnabled: form.isAutoScalingEnabled,
      isFreeTier: form.isFreeTier,
    });
    if (result) router.push('/database');
  };

  return (
    <DashboardLayout title="New Database">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-xl border bg-card p-6">
          <h2 className="mb-6 text-lg font-semibold">Provision Autonomous Database</h2>

          <p className="mb-6 text-sm text-muted-foreground">
            Create a new Autonomous Database via{' '}
            <code className="rounded bg-muted px-1 py-0.5 text-xs">DatabaseClient.createAutonomousDatabase()</code>.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label className="mb-1.5 block text-sm font-medium">
                Display Name <span className="text-destructive">*</span>
              </label>
              <Input
                type="text"
                value={form.displayName}
                onChange={(e) => setForm({ ...form, displayName: e.target.value })}
                placeholder="e.g., prod-adb"
                required
              />
            </div>

            {/* DB Name */}
            <div>
              <label className="mb-1.5 block text-sm font-medium">
                Database Name <span className="text-destructive">*</span>
              </label>
              <Input
                type="text"
                value={form.dbName}
                onChange={(e) => setForm({ ...form, dbName: e.target.value })}
                placeholder="Must start with a letter, max 30 chars"
                required
              />
            </div>

            {/* Compartment */}
            <CompartmentSelect
              value={form.compartmentId}
              onChange={(id) => setForm({ ...form, compartmentId: id })}
            />

            {/* Workload Type */}
            <div>
              <label className="mb-1.5 block text-sm font-medium">Workload Type</label>
              <select
                value={form.workloadType}
                onChange={(e) => setForm({ ...form, workloadType: e.target.value })}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {WORKLOAD_TYPES.map((wt) => (
                  <option key={wt.value} value={wt.value}>{wt.label}</option>
                ))}
              </select>
            </div>

            {/* OCPU and Storage */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium">OCPU Count</label>
                <Input
                  type="number"
                  value={form.cpuCoreCount}
                  onChange={(e) => setForm({ ...form, cpuCoreCount: Number(e.target.value) })}
                  min={1}
                  max={128}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Storage (TB)</label>
                <Input
                  type="number"
                  value={form.dataStorageSizeInTBs}
                  onChange={(e) => setForm({ ...form, dataStorageSizeInTBs: Number(e.target.value) })}
                  min={1}
                  max={128}
                />
              </div>
            </div>

            {/* License Model */}
            <div>
              <label className="mb-1.5 block text-sm font-medium">License Model</label>
              <select
                value={form.licenseModel}
                onChange={(e) => setForm({ ...form, licenseModel: e.target.value })}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {LICENSE_MODELS.map((lm) => (
                  <option key={lm.value} value={lm.value}>{lm.label}</option>
                ))}
              </select>
            </div>

            {/* Admin Password */}
            <div>
              <label className="mb-1.5 block text-sm font-medium">
                Admin Password <span className="text-destructive">*</span>
              </label>
              <Input
                type="password"
                value={form.adminPassword}
                onChange={(e) => setForm({ ...form, adminPassword: e.target.value })}
                placeholder="Strong password (12-30 chars)"
                required
              />
            </div>

            {/* Toggles */}
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="auto-scaling"
                  checked={form.isAutoScalingEnabled}
                  onCheckedChange={(checked) => setForm({ ...form, isAutoScalingEnabled: checked === true })}
                />
                <Label htmlFor="auto-scaling">Auto Scaling</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  id="free-tier"
                  checked={form.isFreeTier}
                  onCheckedChange={(checked) => setForm({ ...form, isFreeTier: checked === true })}
                />
                <Label htmlFor="free-tier">Free Tier</Label>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                disabled={loading || !form.displayName || !form.compartmentId || !form.dbName || !form.adminPassword}
              >
                {loading ? 'Creating...' : 'Create Database'}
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
