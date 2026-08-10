import { ShieldAlertIcon, SmartphoneIcon, AppWindowIcon, type LucideIcon } from "lucide-react";

type TwoFactorStatusDisplay = {
  enabled: boolean;
  method: string;
  status: 'Active' | 'Inactive' | 'Pending';
};

type SessionLogDisplay = {
  id: number;
  icon: LucideIcon; // Placeholder for Lucide icon name or visual hint
  device: string;
  location: string;
  status: string; // e.g., "Current Session", "2 days ago"
  ipAddress: string;
};

// --- Data embedded directly into the component file ---
const twoFactorData: TwoFactorStatusDisplay = {
  enabled: true,
  method: 'Authenticator App',
  status: 'Active',
};

const sessionLogsData: SessionLogDisplay[] = [
  {
    id: 1,
    icon: SmartphoneIcon,
    device: 'Chrome on MacOS',
    location: 'San Francisco, CA',
    status: 'Current Session',
    ipAddress: '192.168.1.1',
  },
  {
    id: 2,
    icon: AppWindowIcon,
    device: 'PermitFlow Mobile',
    location: 'iOS 17.1',
    status: '2 days ago',
    ipAddress: '104.22.4.15',
  },
];


export default function SecuritySettings() {

  return (

    <section className="space-y-6" id="panel-security" aria-labelledby="security-settings-heading">
      <h2 id="security-settings-heading" className="sr-only">Security Settings</h2> {/* SR-only heading for main section */}

      {/* Two-Factor Authentication Card */}
      <div className="rounded-2xl border border-slate-200/50 bg-surface-container-lowest p-8 shadow-sm">
        <div className="mb-8 flex flex-col items-start gap-4 md:flex-row md:items-center">
          <div className="shrink-0 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-primary">
            {/* Lucide Icon Placeholder: <Shield size={28} /> */}
            <ShieldAlertIcon size={28} className="text-primary" aria-hidden="true" />
          </div>
          <div className="grow">
            <h3 className="text-xl font-bold tracking-tight text-on-surface" id="two-factor-heading">Two-Factor Authentication</h3>
            <p className="mt-1 text-sm text-on-surface-variant">Add an extra layer of security to your account by requiring a code from your phone.</p>
          </div>
          <div className="ml-auto shrink-0">
            <label className="relative inline-flex cursor-pointer items-center" htmlFor="two-factor-toggle">
              <input
                type="checkbox"
                id="two-factor-toggle"
                checked={twoFactorData.enabled} // Hardcoded to data's enabled status for plain UI
                readOnly // Make it read-only as there's no state management
                className="peer sr-only"
                role="switch"
                aria-checked={twoFactorData.enabled}
                aria-labelledby="two-factor-heading"
              />
              <div className="peer h-6 w-11 rounded-full bg-slate-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2"></div>
              <span className="sr-only">{twoFactorData.enabled ? 'Two-Factor Authentication is Enabled' : 'Two-Factor Authentication is Disabled'}</span>
            </label>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200/40 bg-surface-container-low p-4">
            <p className="mb-1 text-xs font-bold uppercase tracking-widest text-on-surface-variant">Method</p>
            <p className="text-sm font-semibold text-on-surface">{twoFactorData.method}</p>
          </div>
          <div className="rounded-xl border border-slate-200/40 bg-surface-container-low p-4">
            <p className="mb-1 text-xs font-bold uppercase tracking-widest text-on-surface-variant">Status</p>
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
              {twoFactorData.status}
            </div>
          </div>
        </div>
      </div>

      {/* Password Management Card */}
      <div className="rounded-2xl border border-slate-200/50 bg-white p-8">
        <h3 className="mb-4 text-lg font-bold text-on-surface" id="password-management-heading">Password Management</h3>
        <form onSubmit={(e) => e.preventDefault()} aria-labelledby="password-management-heading"> {/* Prevent default submit for plain UI */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-3 md:gap-6">
              <label htmlFor="current-password" className="text-sm font-semibold text-on-surface-variant md:col-span-1">Current Password</label>
              <input
                type="password"
                id="current-password"
                name="currentPassword"
                value="********" // Hardcoded value for plain UI
                readOnly // Make it read-only
                className="col-span-1 rounded-lg border-none bg-surface-container-low px-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 md:col-span-2"
                aria-required="true"
                aria-label="Current Password"
              />
            </div>
            <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-3 md:gap-6">
              <label htmlFor="new-password" className="text-sm font-semibold text-on-surface-variant md:col-span-1">New Password</label>
              <input
                type="password"
                id="new-password"
                name="newPassword"
                placeholder="Min. 12 characters"
                className="col-span-1 rounded-lg border-none bg-surface-container-low px-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 md:col-span-2"
                aria-required="true"
                aria-label="New Password"
              />
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="rounded-md bg-primary px-6 py-2.5 text-xs font-bold text-white transition-opacity hover:opacity-90"
                aria-label="Update Password"
              >
                Update Password
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Session Logs Card */}
      <div className="rounded-2xl border border-slate-200/50 bg-white p-8">
        <h3 className="mb-4 text-lg font-bold text-on-surface" id="session-logs-heading">Session Logs</h3>
        <ul className="space-y-3" aria-labelledby="session-logs-heading">
          {sessionLogsData.map((log) => {
            const Icon = log.icon;

            return (
              <li
                key={log.id}
                className="flex flex-col justify-between border-b border-slate-50 py-2 sm:flex-row sm:items-center"
              >
                <div className="mb-2 flex items-center gap-4 sm:mb-0">
                  <Icon className="h-5 w-5 text-slate-400" aria-hidden="true" />

                  <div>
                    <p className="text-sm font-semibold text-on-surface">
                      {log.device} · {log.location}
                    </p>
                    <p className="text-[11px] text-on-surface-variant">
                      {log.status} · {log.ipAddress}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="w-fit text-xs font-bold text-primary hover:underline sm:w-auto focus-visible:outline-2 focus-visible:outline-primary rounded"
                  aria-label={`Revoke session for ${log.device} from ${log.location}`}
                >
                  Revoke
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
