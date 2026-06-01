'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api-client';
import type { Compartment } from '@/lib/types';

interface CompartmentSelectProps {
  value: string;
  onChange: (compartmentId: string) => void;
  className?: string;
  label?: string;
}

export default function CompartmentSelect({
  value,
  onChange,
  className = '',
  label = 'Compartment',
}: CompartmentSelectProps) {
  const [compartments, setCompartments] = useState<Compartment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const data = await api.get<Compartment[]>('/api/governance/compartments?compartmentId=root');
        if (!cancelled) setCompartments(data);
      } catch {
        // Fallback: use empty list if API unavailable
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className={className}>
      <label className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={loading}
        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? (
          <option value="">Loading compartments...</option>
        ) : (
          <>
            <option value="">Select a compartment</option>
            {compartments.map((comp) => (
              <option key={comp.id} value={comp.id}>
                {comp.name}
              </option>
            ))}
          </>
        )}
      </select>
    </div>
  );
}
