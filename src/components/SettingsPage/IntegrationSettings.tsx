export default function IntegrationSettings() {
  return (
    <section className="rounded-lg bg-white p-4 shadow-sm sm:p-6">
      <h2 className="text-lg font-semibold text-slate-900">Integrations</h2>
      <p className="mt-1 text-sm text-slate-600">
        Connect PermitFlow to the tools your team uses every day.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <button className="rounded-lg border border-slate-200 p-4 text-left transition-colors hover:border-indigo-300 hover:bg-indigo-50">
          <span className="block text-sm font-semibold text-slate-900">Connect Slack</span>
          <span className="mt-1 block text-sm text-slate-600">Receive permit updates in Slack.</span>
        </button>
        <button className="rounded-lg border border-slate-200 p-4 text-left transition-colors hover:border-indigo-300 hover:bg-indigo-50">
          <span className="block text-sm font-semibold text-slate-900">Configure API</span>
          <span className="mt-1 block text-sm text-slate-600">Manage API access and webhooks.</span>
        </button>
      </div>
    </section>
  );
}
