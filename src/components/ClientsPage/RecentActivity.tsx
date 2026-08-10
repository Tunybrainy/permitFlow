import type { Activity } from '../../types';

type RecentActivityProps = {
  activities: Activity[];
}

export default function RecentActivity({ activities }: RecentActivityProps) {
  return (
    <section
      aria-labelledby="recent-activity-heading"
      className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 id="recent-activity-heading" className="text-lg font-bold tracking-tight">Recent Client Activity</h2>
        <button type="button" className="text-primary text-xs font-bold hover:underline focus-visible:outline-2 focus-visible:outline-primary rounded">View Ledger</button>
      </div>

      <ul className="space-y-6">
        {activities.map(activity => (
          <li key={activity.id} className="flex gap-4">
            {/* Icon column */}
            <div aria-hidden="true" className="flex flex-col items-center">
              <div className={`w-2.5 h-2.5 rounded-full ${activity.color}`} />
              <div className="w-px flex-1 bg-outline-variant/20 mt-1" />
            </div>

            {/* Content */}
            <div className="pb-2">
              <p className="text-xs font-bold text-on-surface mb-1">{activity.title}</p>
              <span className="text-xs text-on-surface-variant mb-2">{activity.description}</span>
              <span className="text-[10px] text-on-surface-variant/60 font-medium">{activity.time}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
