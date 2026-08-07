import type { LucideIcon } from 'lucide-react';


export interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  iconBg: string;            // Tailwind bg+text
  badge?: { label: string; color: string };
}

export default function StatCard({
  title,
  value,
  icon,
  iconBg,
  badge,
}: StatCardProps) {
  const Icon = icon; 
  return (
    
    <div
      className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/10 shadow-sm"
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2 ${iconBg} освщsc rounded-lg`}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        {badge && (
          <span className={`text-xs font-bold px-2 py-0.5 ${badge.color} rounded-full`}>
            {badge.label}
          </span>
        )}
      </div>
      <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">{title}</p>
    <h4 className="text-2xl font-bold tabular-nums">{value}</h4>
    </div>
  );
}
