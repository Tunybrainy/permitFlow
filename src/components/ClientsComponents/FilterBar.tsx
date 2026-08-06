import { Search, ListFilterIcon } from "lucide-react";

export default function FilterBar() {
  return (
    <div className="flex flex-col gap-3 rounded-t-xl border-b-0 bg-surface-container-lowest p-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
      <div className="relative w-full sm:min-w-[240px] sm:flex-1">
        <Search className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
          
        </Search>
        <input
          className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/10 transition-all"
          placeholder="Search clients, industries…"
          type="text"
        />
      </div>

      <select className="w-full rounded-lg border border-outline-variant/20 bg-surface-container-low px-4 py-2 text-sm text-on-surface-variant focus:ring-2 focus:ring-primary/10 sm:w-auto">
        <option>All Statuses</option>
        <option>Active</option>
        <option>Onboarding</option>
        <option>Inactive</option>
      </select>

      <select className="w-full rounded-lg border border-outline-variant/20 bg-surface-container-low px-4 py-2 text-sm text-on-surface-variant focus:ring-2 focus:ring-primary/10 sm:w-auto">
        <option>All Industries</option>
        <option>Commercial Real Estate</option>
        <option>Residential Dev</option>
        <option>Infrastructure</option>
      </select>

      <button className="flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm text-on-surface-variant transition-colors hover:bg-surface-container sm:w-auto">
        <ListFilterIcon className="material-symbols-outlined text-lg">filter_list</ListFilterIcon>
        More Filters
      </button>
    </div>
  );
}
