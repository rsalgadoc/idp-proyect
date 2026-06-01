'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api-client';
import type { Subnet } from '@/lib/types';

interface SubnetSelectProps {
  value: string;
  onChange: (subnetId: string) => void;
  compartmentId?: string;
  vcnId?: string;
  className?: string;
  label?: string;
}

export default function SubnetSelect({
  value,
  onChange,
  compartmentId,
  vcnId,
  className = '',
  label = 'Subnet',
}: SubnetSelectProps) {
  const [subnets, setSubnets] = useState<Subnet[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!compartmentId) return;

    let cancelled = false;

    async function load() {
      setLoading(true);
      try {
        const params = `compartmentId=${compartmentId}${vcnId ? `&vcnId=${vcnId}` : ''}`;
        const data = await api.get<Subnet[]>(`/api/network/subnets?${params}`);
        if (!cancelled) setSubnets(data);
      } catch {
        // API not available
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [compartmentId, vcnId]);

  return (
    <div className={className}>
      <label className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
        {!compartmentId && (
          <span className="ml-2 text-xs text-muted-foreground">(select a compartment first)</span>
        )}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={loading || !compartmentId}
        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? (
          <option value="">Loading subnets...</option>
        ) : (
          <>
            <option value="">Select a subnet</option>
            {subnets.map((subnet) => (
              <option key={subnet.id} value={subnet.id}>
                {subnet.displayName} ({subnet.cidrBlock})
              </option>
            ))}
          </>
        )}
      </select>
    </div>
  );
}
