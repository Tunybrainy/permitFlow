export default function SecuritySettings() {
  return (
    <section className="rounded-lg bg-white p-4 shadow-sm sm:p-6">
      <h2 className="text-lg font-semibold text-slate-900">Security</h2>
      <p className="mt-1 text-sm text-slate-600">
        Control how members authenticate to your workspace.
      </p>

      <label className="mt-6 flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-slate-200 p-4">
        <span>
          <span className="block text-sm font-medium text-slate-900">
            Require two-factor authentication
          </span>
          <span className="mt-1 block text-sm text-slate-600">
            Ask all team members to secure their accounts with 2FA.
          </span>
        </span>
        <input className="h-4 w-4 accent-indigo-600" type="checkbox" />
      </label>
    </section>
  );
}
