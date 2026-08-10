
import { Copy, Trash2, PlusCircle } from 'lucide-react';



type ApiKeyDisplay = {
  key: string;
  status: string;
  statusColorClass: string; // Tailwind class for the status badge
};

type RequestLogDisplay = {
  id: number;
  endpoint: string;
  status: string;
  statusCodeColorClass: string; // Tailwind class for status text color
};

// --- Data embedded directly into the component file ---
const productionApiKeyData: ApiKeyDisplay = {
  key: 'pk_live_****************************x7A2',
  status: 'Live',
  statusColorClass: 'text-indigo-400 bg-indigo-400/10', 
};

const requestLogsData: RequestLogDisplay[] = [
  {
    id: 1,
    endpoint: 'POST /v1/permits',
    status: '200 OK',
    statusCodeColorClass: 'text-emerald-500',
  },
  {
    id: 2,
    endpoint: 'GET /v1/clients/0x81...',
    status: '200 OK',
    statusCodeColorClass: 'text-emerald-500',
  },
  {
    id: 3,
    endpoint: 'PUT /v1/forms/77-2b',
    status: '401 Auth',
    statusCodeColorClass: 'text-amber-500',
  },
];


export default function ApiKeysSection() {
  return (
    <section className="space-y-6" id="panel-api" aria-labelledby="api-keys-heading">
      <h2 id="api-keys-heading" className="sr-only">API Keys Settings</h2> {/* SR-only heading for main section */}

      {/* Production API Key Card */}
      <div className="relative overflow-hidden rounded-2xl bg-slate-900 p-6 shadow-xl text-white sm:p-8">
        {/* Subtle shader-like pattern decoration */}
        <div className="absolute -right-1/2 -top-1/2 h-64 w-64 translate-x-1/2 translate-y-1/2 rounded-full bg-indigo-500/10 blur-[100px]" aria-hidden="true"></div>

        <h3 className="relative z-10 mb-2 text-xl font-bold">Production API Key</h3>
        <p className="relative z-10 mb-6 text-sm text-indigo-200/70">
          Use this key to authenticate requests from your external systems. Keep it secure.
        </p>

        <div className="relative z-10 flex flex-col gap-2 sm:flex-row sm:items-stretch">
          <div className="flex min-w-0 grow items-center gap-3 overflow-x-auto rounded-xl border border-indigo-400/20 bg-black/40 px-4 py-3 font-mono text-sm tracking-tight text-indigo-100">
            <span className="min-w-0 truncate">{productionApiKeyData.key}</span>
            <span className={`ml-auto shrink-0 rounded-full px-2 py-0.5 text-[10px] uppercase ${productionApiKeyData.statusColorClass}`}>
              {productionApiKeyData.status}
            </span>
          </div>
          <div className="flex shrink-0 gap-2 sm:flex-none">
            <button
              type="button"
              className="flex-1 rounded-xl bg-white/10 p-3 transition-colors hover:bg-white/20 sm:flex-none"
              title="Copy Key"
              aria-label="Copy Production API Key"
              // onClick={() => navigator.clipboard.writeText(productionApiKeyData.key)} // For actual functionality
            >
              <Copy size={20} className="mx-auto text-white" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="flex-1 rounded-xl bg-error/20 p-3 text-error transition-colors hover:bg-error/40 sm:flex-none"
              title="Revoke Key"
              aria-label="Revoke Production API Key"
              // onClick={() => console.log('Revoke Key functionality')} // For actual functionality
            >
              <Trash2 size={20} className="mx-auto" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2"> {/* Added mobile responsiveness */}
        {/* Request Logs Card */}
        <div className="rounded-2xl border border-slate-200/50 bg-white p-6 shadow-sm">
          <h4 id="request-logs-heading" className="mb-4 text-sm font-bold uppercase tracking-widest text-on-surface-variant">Request Logs</h4>
          <ul className="space-y-4" aria-labelledby="request-logs-heading">
            {requestLogsData.map((log) => (
              <li key={log.id} className="flex items-center justify-between gap-3 text-xs">
                <span className="min-w-0 break-all font-mono text-on-surface">{log.endpoint}</span>
                <span className={`shrink-0 font-bold ${log.statusCodeColorClass}`}>{log.status}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="mt-6 w-full text-center text-xs font-bold text-primary hover:text-primary-container"
            // onClick={() => console.log('View Detailed Logs functionality')} // For actual functionality
          >
            View Detailed Logs
          </button>
        </div>

        {/* Generate Test Key Card */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-surface-container-low p-6">
          <div className="text-center space-y-3">
            <PlusCircle size={32} className="text-slate-400 mx-auto" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-on-surface">Generate Test Key</p>
              <p className="text-xs text-on-surface-variant">Create a sandbox key for development and testing.</p>
            </div>
            <button
              type="button"
              className="mt-2 text-xs font-bold text-primary transition hover:border-primary border-b border-primary/20"
              // onClick={() => console.log('Generate Test Key functionality')} // For actual functionality
            >
              Get Sandbox Access
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}