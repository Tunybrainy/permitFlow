import { TrendingUp, type LucideIcon } from "lucide-react";

type PermitStat = {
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

export default function PermitBentoCard() {
  return (
    <section aria-label="Permit statistics" className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-4">
      {stats.map((stat) => {
        const IconComponent = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-white/50 bg-surface-container-low p-5 transition-shadow duration-200 hover:shadow-lg"
          >
            <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
              {stat.title}
            </p>

            <div className="mt-3 flex items-end gap-2">
              <p className="text-3xl font-bold tracking-tight">{stat.value}</p>

              <span className={`flex items-center gap-1 text-xs font-bold ${stat.subtitleColor}`}>
                {stat.subtitle}

                {stat.showTrending && IconComponent && (
                  <IconComponent size={14} aria-hidden="true" className="inline-block" />
                )}
              </span>
            </div>
          </div>
        );
      })}
    </section>
  );
}