import React from 'react';
import { FileUp, CheckCircle2, AlertTriangle, UserPlus } from 'lucide-react';

// Define the TypeScript interface for an activity item
interface ActivityItem {
  id: string | number;
  // This type definition accepts a Lucide React component directly
  Icon: React.ComponentType<{ className?: string }>;
  iconColorClass: string;
  message: React.ReactNode; 
  timestamp: string;
}

export const LiveActivity: React.FC = () => {
  // Array holding the structural data and mapped Lucide icons
  const activities: ActivityItem[] = [
    {
      id: 1,
      Icon: FileUp,
      iconColorClass: 'text-blue-600', // Adjusted to match generic tailwind theme colors
      message: (
        <>
          <span className="font-bold">John Doe</span> submitted a new Residential Permit
        </>
      ),
      timestamp: '2 minutes ago',
    },
    {
      id: 2,
      Icon: CheckCircle2,
      iconColorClass: 'text-green-600',
      message: (
        <>
          Admin approved permit{' '}
          <span className="font-mono bg-slate-100 px-1 rounded">#8492</span>
        </>
      ),
      timestamp: '45 minutes ago',
    },
    {
      id: 3,
      Icon: AlertTriangle,
      iconColorClass: 'text-amber-600',
      message: (
        <>
          Incomplete application flagged by{' '}
          <span className="font-bold">Officer Sarah</span>
        </>
      ),
      timestamp: '2 hours ago',
    },
    {
      id: 4,
      Icon: UserPlus,
      iconColorClass: 'text-blue-600',
      message: (
        <>
          New client registration:{' '}
          <span className="font-bold">Apex Construction</span>
        </>
      ),
      timestamp: '4 hours ago',
    },
  ];

  return (
    <div className="bg-surface-container-low rounded-2xl p-4 md:p-6 ring-1 ring-outline-variant/10 flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">
          Live Activity
        </h4>
        <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
      </div>

      {/* Activity List Container */}
      <div className="space-y-6 flex-1 overflow-y-auto pr-2 no-scrollbar">
        {activities.map(({ id, Icon, iconColorClass, message, timestamp }) => (
          <div key={id} className="flex gap-4">
            {/* Icon Wrapper */}
            <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center shrink-0">
              {/* Dynamically render the passed Lucide Component */}
              <Icon className={`w-5 h-5 ${iconColorClass}`} />
            </div>
            
            {/* Content */}
            <div>
              <p className="text-sm font-medium">{message}</p>
              <span className="text-[10px] text-on-surface-variant font-bold uppercase block mt-0.5">
                {timestamp}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Action Button */}
      <button 
        type="button"
        className="w-full mt-6 py-2 bg-white ring-1 ring-outline-variant/20 rounded-lg text-xs font-bold uppercase tracking-widest text-on-surface-variant hover:bg-surface-container-highest transition-colors"
        onClick={() => console.log('Navigate to Audit Log')}
      >
        View Audit Log
      </button>
    </div>
  );
};