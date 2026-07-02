import { useState } from "react";
import type { Permit } from "../types/Permits";
import type { PermitFilters } from "../types/Permits";
import { filterPermits } from "../utils/filterPermits";

export function usePermitFilters(
  permits: Permit[]
) {
  const [filters, setFilters] =
    useState<PermitFilters>({
      type: "all",
      status: "all",
      dateRange: {},
    });

  const [filteredPermits, setFilteredPermits] =
    useState(permits);

  const applyFilters = () => {
    setFilteredPermits(
      filterPermits(permits, filters)
    );
  };

  const clearFilters = () => {
    const reset = {
      type: "all" as const,
      status: "all" as const,
      dateRange: {},
    };

    setFilters(reset);
    setFilteredPermits(permits);
  };

  return {
    filters,
    setFilters,
    filteredPermits,
    applyFilters,
    clearFilters,
  };
}