'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { StatCard, LoadingSkeleton } from '@/components/shared';
import { BudgetGauge, ResourceUsageChart } from '@/components/charts';
import { useDashboard } from '@/hooks';

export default function DashboardPage() {
  const { summary, loading } = useDashboard();

  return (
    <DashboardLayout title="Dashboard">
      {/* ── Welcome Banner ─────────────────────────────────────────────── */}
      <div className="mb-8 rounded-xl bg-gradient-to-r from-blue-600 to-blue-800 px-6 py-5 text-white shadow-sm">
        <h2 className="text-xl font-bold">IDP Self-Service Portal</h2>
        <p className="mt-1 text-sm text-blue-100">
          Aprovisiona y gestiona recursos de Oracle Cloud Infrastructure a través de un backend Quarkus.
        </p>
      </div>

      {/* ── Category Summary Cards ─────────────────────────────────────── */}
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Core Infrastructure
      </h3>

      {loading ? (
        <LoadingSkeleton variant="card" count={4} />
      ) : (
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Compute Instances"
            value={summary?.instances ?? 0}
            icon="□"
            description="Virtual machines running in OCI"
            variant={summary && summary.instances > 0 ? 'primary' : 'default'}
          />
          <StatCard
            title="Virtual Cloud Networks"
            value={summary?.vcns ?? 0}
            icon="◇"
            description="VCNs and subnets provisioned"
            variant={summary && summary.vcns > 0 ? 'primary' : 'default'}
          />
          <StatCard
            title="Autonomous Databases"
            value={summary?.databases ?? 0}
            icon="⬡"
            description="ADB instances deployed"
            variant={summary && summary.databases > 0 ? 'primary' : 'default'}
          />
          <StatCard
            title="OKE Clusters"
            value={summary?.clusters ?? 0}
            icon="◎"
            description="Kubernetes clusters active"
            variant={summary && summary.clusters > 0 ? 'primary' : 'default'}
          />
        </div>
      )}

      {/* ── Governance & Usage ──────────────────────────────────────────── */}
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Governance & FinOps
      </h3>

      <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <StatCard
          title="Active Budgets"
          value={summary?.budgets ?? 0}
          icon="◆"
          description="Budget rules configured"
        />
        <StatCard
          title="Compartments"
          value={summary?.compartments ?? 0}
          icon="▤"
          description="OCI compartments"
        />
        <BudgetGauge
          label="Monthly Spend"
          spent={12450}
          budget={25000}
        />
      </div>

      {/* ── Resource Usage ──────────────────────────────────────────────── */}
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Resource Utilization
      </h3>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ResourceUsageChart
          title="Compute & Memory"
          items={[
            { label: 'OCPU', used: 24, total: 100, unit: 'cores' },
            { label: 'Memory', used: 128, total: 512, unit: 'GB' },
            { label: 'Block Storage', used: 4.5, total: 20, unit: 'TB' },
          ]}
        />
        <ResourceUsageChart
          title="Database & Cluster Resources"
          items={[
            { label: 'ADB OCPU', used: 8, total: 32, unit: 'cores' },
            { label: 'ADB Storage', used: 2, total: 10, unit: 'TB' },
            { label: 'Cluster Nodes', used: 6, total: 15, unit: 'nodes' },
          ]}
        />
      </div>

      {/* ── Quick Actions ───────────────────────────────────────────────── */}
      <div className="mt-8">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Quick Actions
        </h3>
        <div className="flex flex-wrap gap-3">
          <QuickActionButton href="/core-infrastructure/compute/create" label="New Instance" icon="□" />
          <QuickActionButton href="/core-infrastructure/vcn/new" label="New VCN" icon="◇" />
          <QuickActionButton href="/database/create" label="New Database" icon="⬡" />
          <QuickActionButton href="/developer-services/clusters/new" label="New Cluster" icon="◎" />
        </div>
      </div>
    </DashboardLayout>
  );
}

function QuickActionButton({ href, label, icon }: { href: string; label: string; icon: string }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-lg border bg-card px-4 py-2.5 text-sm font-medium text-card-foreground shadow-sm transition-colors hover:border-primary/30 hover:bg-accent hover:text-accent-foreground"
    >
      <span>{icon}</span>
      {label}
    </a>
  );
}
