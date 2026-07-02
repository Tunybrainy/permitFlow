import type { Permit } from "../types/Permits";
import type { PermitFilters } from "../types/Permits";

export function filterPermits(
  permits: Permit[],
  filters: PermitFilters
) {
  return permits.filter((permit) => {
    const matchesType =
      filters.type === "all" ||
      permit.type === filters.type;

    const matchesStatus =
      filters.status === "all" ||
      permit.status === filters.status;

    let matchesDate = true;

    if (
      filters.dateRange.from &&
      filters.dateRange.to
    ) {
      const permitDate = new Date(
        permit.submissionDate
      );

      matchesDate =
        permitDate >= filters.dateRange.from &&
        permitDate <= filters.dateRange.to;
    }

    return (
      matchesType &&
      matchesStatus &&
      matchesDate
    );
  });
}