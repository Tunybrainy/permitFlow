import { Download } from "lucide-react";
import Heading from "../components/ui/Heading.tsx";
import PermitFilters from "../components/PermitPage/permitFilter.tsx";
import { PermitLedger } from "../components/PermitPage/PermitsLedger.tsx";
import { usePermitFilters } from "../types";
import type { Permit, PermitType, PermitStatus } from "../types";
import data from "../data/data.json";

export default function PermitsPage() {
  const { filters, setFilters, filteredPermits, applyFilters, clearFilters } =
    usePermitFilters(data.permits as Permit[]);

  return (
    <section className="p-6">
      <Heading
        title="Permits"
        description="Manage and track permit applications efficiently."
      >
        <button className="px-4 py-2 bg-surface-container-lowest border border-outline-variant/30 text-sm font-semibold rounded-lg flex items-center gap-2 hover:bg-surface-container-low transition-colors">
          <Download size={18} />
          Export CSV
        </button>
      </Heading>

      <PermitFilters
        permitType={filters.type}
        status={filters.status}
        dateRange="Oct 1 - Oct 31, 2023"
        onPermitTypeChange={(value) => setFilters((prev) => ({ ...prev, type: value as PermitType | "all" }))}
        onStatusChange={(value) => setFilters((prev) => ({ ...prev, status: value as PermitStatus | "all" }))}
        onDateRangeClick={() => console.log("Open date picker")}
        onClearFilters={clearFilters}
        onApplySearch={applyFilters}
      />
      <PermitLedger permitsData={filteredPermits} />
    </section>
  );
}
