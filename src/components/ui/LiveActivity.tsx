import type { ReactNode } from 'react';
import { FileUp, CheckCircle2, AlertTriangle, UserPlus, type LucideIcon } from 'lucide-react';

type ActivityItem = {
  id: string | number;
  Icon: LucideIcon;
  iconColorClass: string;
  message: ReactNode;
  timestamp: string;
}

export function LiveActivity() {
  const activities: ActivityItem[] = [
    {
      id: 1,
      Icon: FileUp,
      iconColorClass: 'text-blue-600',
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
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">
          Live Activity
        </h4>
        <span aria-hidden="true" className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
      </div>

      <ul className="space-y-6 flex-1 overflow-y-auto pr-2 no-scrollbar">
        {activities.map(({ id, Icon, iconColorClass, message, timestamp }) => (
          <li key={id} className="flex gap-4">
            <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center shrink-0">
              <Icon aria-hidden="true" className={`w-5 h-5 ${iconColorClass}`} />
            </div>

            <div>
              <p className="text-sm font-medium">{message}</p>
              <span className="text-[10px] text-on-surface-variant font-bold uppercase block mt-0.5">
                {timestamp}
              </span>
            </div>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="w-full mt-6 py-2 bg-white ring-1 ring-outline-variant/20 rounded-lg text-xs font-bold uppercase tracking-widest text-on-surface-variant hover:bg-surface-container-highest transition-colors"
        onClick={() => console.log('Navigate to Audit Log')}
      >
        View Audit Log
      </button>
    </div>
  );
}
