import React from 'react';
import type { Activity } from '../../types/Clients';

export interface RecentActivityProps {
  activities: Activity[];
}

export default function RecentActivity ({ activities }: RecentActivityProps) {
  return (
    <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10">
      <div className="flex items-center justify-between mb-6">
        <h5 className="text-lg font-bold tracking-tight">Recent Client Activity</h5>
        <button className="text-primary text-xs font-bold hover:underline">View Ledger</button>
      </div>

      {activities.map(activity => (
        <div key={activity.id} className="flex gap-4 mb-6 last:mb-0">
          {/* Icon column */}
          <div className="flex flex-col items-center">
            <div
              className={`w-2.5 h-2.5 rounded-full ${activity.color} ring-4 ring-${activity.color}/10`}
            />
            <div className="w-px flex-1 bg-outline-variant/20 mt-1" />
          </div>

          {/* Content */}
          <div className="pb-2">
            <p className="text-xs font-bold text-on-surface mb-1">{activity.title}</p>
            <span className="text-xs text-on-surface-variant mb-2">{activity.description}</span>
            <span className="text-[10px] text-on-surface-variant/60 font-medium">{activity.time}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
