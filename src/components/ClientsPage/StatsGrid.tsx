import StatCard from './StatCard';
import { Building2, DollarSign, TrendingUp, Users } from "lucide-react";

export default function StatsGrid() {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10"
    >
      <StatCard
        title="Total Clients"
        value="1,284"
        icon={Users}
        iconBg="bg-primary/10 rounded-lg text-primary"
        badge={{ label: '+12%', color: 'bg-primary/10 text-primary' }}
      />

      <StatCard
        title="Active Projects"
        value="312"
        icon={Building2}
        iconBg="bg-primary-container/50 rounded-lg text-secondary"
        badge={{ label: '48 Active', color: 'bg-secondary/10 text-secondary' }}  />

      <StatCard
        title="Retention Rate"
        value="98.4%"
        icon={TrendingUp}
        iconBg="bg-tertiary-fixed rounded-lg text-tertiary"
        badge={{ label: 'High', color: 'bg-tertiary-fixed-dim text-tertiary' }}
      />

      <StatCard
        title="Total Revenue"
        value="$2.4M"
        icon={DollarSign}
        iconBg="bg-primary-container/20 rounded-lg text-primary-container"
      />
    </div>
  );
}
