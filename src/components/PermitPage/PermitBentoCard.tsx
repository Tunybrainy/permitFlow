import React from "react";
import { TrendingUp, type LucideIcon } from "lucide-react";

interface PermitStat {
  title: string;
  value: string;
  subtitle: string;
  subtitleColor: string;

  showTrending?: boolean;
  icon?: LucideIcon;
}

const stats: PermitStat[] = [
  {
    title: "Active Permits",
    value: "1,284",
    subtitle: "+4.2%",
    subtitleColor: "text-green-600",
    showTrending: true,
    icon: TrendingUp,
  },
  {
    title: "Pending Review",
    value: "42",
    subtitle: "Urgent",
    subtitleColor: "text-amber-600",
  },
  {
    title: "Avg. Processing",
    value: "12.4",
    subtitle: "Days",
    subtitleColor: "text-on-surface-variant",
  },
  {
    title: "Rejected Rate",
    value: "3.1%",
    subtitle: "Q4 Data",
    subtitleColor: "text-on-surface-variant",
  },
];

const PermitBentoCard: React.FC = () => {
  return (
    <section className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-4">
      {/* 3. FIXED: Changed () to {} so we can safely declare variables inside */}
      {stats.map((stat, index) => {
        const IconComponent = stat.icon;

        return (
          <div
            key={index}
            className="rounded-2xl border border-white/50 bg-surface-container-low p-5 transition-shadow duration-200 hover:shadow-lg"
          >
            <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
              {stat.title}
            </p>

            <div className="mt-3 flex items-end gap-2">
              <h2 className="text-3xl font-bold tracking-tight">
                {stat.value}
              </h2>

              <span
                className={`flex items-center gap-1 text-xs font-bold ${stat.subtitleColor}`}
              >
                {stat.subtitle}

                {/* 4. SAFE RENDERING: Only render if showTrending is true AND the icon exists */}
                {stat.showTrending && IconComponent && (
                  <IconComponent size={14} className="inline-block" />
                )}
              </span>
            </div>
          </div>
            );
          })}
    </section>
  );
};

export default PermitBentoCard;