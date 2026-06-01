'use client';

export const OCI_REGIONS = [
  { value: 'us-ashburn-1', label: 'US East (Ashburn)' },
  { value: 'us-phoenix-1', label: 'US West (Phoenix)' },
  { value: 'us-sanjose-1', label: 'US West (San Jose)' },
  { value: 'ca-montreal-1', label: 'Canada Southeast (Montreal)' },
  { value: 'ca-toronto-1', label: 'Canada Southeast (Toronto)' },
  { value: 'sa-saopaulo-1', label: 'Brazil East (Sao Paulo)' },
  { value: 'sa-santiago-1', label: 'Chile (Santiago)' },
  { value: 'mx-queretaro-1', label: 'Mexico (Queretaro)' },
  { value: 'uk-london-1', label: 'UK South (London)' },
  { value: 'eu-frankfurt-1', label: 'Germany Central (Frankfurt)' },
  { value: 'eu-zurich-1', label: 'Switzerland North (Zurich)' },
  { value: 'eu-amsterdam-1', label: 'Netherlands Northwest (Amsterdam)' },
  { value: 'eu-marseille-1', label: 'France South (Marseille)' },
  { value: 'eu-madrid-1', label: 'Spain South (Madrid)' },
  { value: 'eu-stockholm-1', label: 'Sweden Central (Stockholm)' },
  { value: 'ap-mumbai-1', label: 'India West (Mumbai)' },
  { value: 'ap-hyderabad-1', label: 'India South (Hyderabad)' },
  { value: 'ap-singapore-1', label: 'Singapore (Singapore)' },
  { value: 'ap-sydney-1', label: 'Australia East (Sydney)' },
  { value: 'ap-melbourne-1', label: 'Australia Southeast (Melbourne)' },
  { value: 'ap-tokyo-1', label: 'Japan East (Tokyo)' },
  { value: 'ap-osaka-1', label: 'Japan Central (Osaka)' },
  { value: 'ap-seoul-1', label: 'South Korea North (Seoul)' },
  { value: 'ap-chuncheon-1', label: 'South Korea Central (Chuncheon)' },
  { value: 'me-dubai-1', label: 'UAE East (Dubai)' },
  { value: 'me-abudhabi-1', label: 'UAE Central (Abu Dhabi)' },
  { value: 'me-jeddah-1', label: 'Saudi Arabia West (Jeddah)' },
  { value: 'il-jerusalem-1', label: 'Israel Central (Jerusalem)' },
  { value: 'af-johannesburg-1', label: 'South Africa North (Johannesburg)' },
] as const;

interface RegionSelectProps {
  value: string;
  onChange: (region: string) => void;
  className?: string;
  label?: string;
}

export default function RegionSelect({
  value,
  onChange,
  className = '',
  label = 'Region',
}: RegionSelectProps) {
  return (
    <div className={className}>
      <label className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <option value="">Select a region</option>
        {OCI_REGIONS.map((region) => (
          <option key={region.value} value={region.value}>
            {region.label}
          </option>
        ))}
      </select>
    </div>
  );
}
