'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api-client';

export interface DashboardSummary {
  instances: number;
  vcns: number;
  databases: number;
  clusters: number;
  budgets: number;
  compartments: number;
}

interface DashboardState {
  summary: DashboardSummary | null;
  loading: boolean;
  error: string | null;
}

const defaultSummary: DashboardSummary = {
  instances: 0,
  vcns: 0,
  databases: 0,
  clusters: 0,
  budgets: 0,
  compartments: 0,
};

export function useDashboard(compartmentId?: string) {
  const [state, setState] = useState<DashboardState>({
    summary: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!compartmentId) {
      setState({ summary: defaultSummary, loading: false, error: null });
      return;
    }

    let cancelled = false;

    async function load() {
      setState((prev) => ({ ...prev, loading: true, error: null }));
      try {
        const [instances, vcns, databases, clusters, budgets, compartments] = await Promise.all([
          api.get<unknown[]>(`/api/compute/instances?compartmentId=${compartmentId}`),
          api.get<unknown[]>(`/api/network/vcns?compartmentId=${compartmentId}`),
          api.get<unknown[]>(`/api/database/autonomous?compartmentId=${compartmentId}`),
          api.get<unknown[]>(`/api/oke/clusters?compartmentId=${compartmentId}`),
          api.get<unknown[]>(`/api/governance/budgets?compartmentId=${compartmentId}`),
          api.get<unknown[]>(`/api/governance/compartments?compartmentId=${compartmentId}`),
        ]);

        if (!cancelled) {
          setState({
            summary: {
              instances: instances.length,
              vcns: vcns.length,
              databases: databases.length,
              clusters: clusters.length,
              budgets: budgets.length,
              compartments: compartments.length,
            },
            loading: false,
            error: null,
          });
        }
      } catch {
        if (!cancelled) {
          setState({ summary: defaultSummary, loading: false, error: 'Failed to load dashboard' });
        }
      }
    }

    load();
    return () => { cancelled = true; };
  }, [compartmentId]);

  return state;
}
