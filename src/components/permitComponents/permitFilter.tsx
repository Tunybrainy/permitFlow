import React from "react";
import { CalendarDays } from "lucide-react";

interface PermitFiltersProps {
  permitType: string;
  status: string;
  dateRange: string;
  onPermitTypeChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onDateRangeClick?: () => void;
  onClearFilters: () => void;
  onApplySearch: () => void;
}

const PermitFilters: React.FC<PermitFiltersProps> = ({
  permitType,
  status,
  dateRange,
  onPermitTypeChange,
  onStatusChange,
  onDateRangeClick,
  onClearFilters,
  onApplySearch,
}) => {
  return (
    <section
      aria-label="Permit filters"
      className="rounded-2xl border mt-4 border-white/40 bg-surface-container-low p-4 md:px-6 md:py-4"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        {/* Filters */}
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
          {/* Permit Type */}
          <div className="flex min-w-[160px] flex-col gap-1">
            <label
              htmlFor="permit-type"
              className="ml-1 text-[10px] font-bold uppercase tracking-wider text-on-surface-variant"
            >
              Permit Type
            </label>

            <select
              id="permit-type"
              value={permitType}
              onChange={(e) => onPermitTypeChange(e.target.value)}
              className="rounded-lg bg-surface-container-lowest py-2 pl-3 pr-8 text-xs font-semibold ghost-border focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="all">All Types</option>
              <option value="Residential">Residential</option>
              <option value="Commercial">Commercial</option>
              <option value="Industrial">Industrial</option>
              <option value="Zoning">Zoning</option>
            </select>
          </div>

          {/* Status */}
          <div className="flex min-w-[160px] flex-col gap-1">
            <label
              htmlFor="permit-status"
              className="ml-1 text-[10px] font-bold uppercase tracking-wider text-on-surface-variant"
            >
              Status
            </label>

            <select
              id="permit-status"
              value={status}
              onChange={(e) => onStatusChange(e.target.value)}
              className="rounded-lg bg-surface-container-lowest py-2 pl-3 pr-8 text-xs font-semibold ghost-border focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="all">All Statuses</option>
              <option value="Approved">Approved</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          {/* Date Range */}
          <div className="flex min-w-[200px] flex-col gap-1">
            <span className="ml-1 text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
              Date Range
            </span>

            <button
              type="button"
              onClick={onDateRangeClick}
              aria-label={`Selected date range: ${dateRange}`}
              className="flex items-center gap-2 rounded-lg bg-surface-container-lowest px-3 py-2 text-xs font-semibold ghost-border focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <CalendarDays
                size={16}
                aria-hidden="true"
              />
              <span>{dateRange}</span>
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onClearFilters}
            className="px-2 text-xs font-bold text-primary hover:underline focus:outline-none focus:ring-2 focus:ring-primary/20 rounded-md"
          >
            Clear Filters
          </button>

          <button
            type="button"
            onClick={onApplySearch}
            className="rounded-lg bg-primary px-6 py-2 text-xs font-bold text-white shadow-md shadow-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            Apply Search
          </button>
        </div>
      </div>
    </section>
  );
};

export default PermitFilters;