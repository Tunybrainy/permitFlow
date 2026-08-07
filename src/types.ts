/// <reference types="vite/client" />

import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { useState } from "react"
import { Puzzle, ShieldCheck, Users, type LucideIcon } from "lucide-react"


// src/types.ts

// ... (other interfaces like TabItem, Workspace if they exist) ...

export interface Member {
  id: number;
  initials: string;
  initialsColorClass: string; // Tailwind class for background and text
  name: string;
  email: string;
  role: string;
  roleColorClass: string; // Tailwind class for role badge
  lastLogin: string;
}


export interface Client {
  id: number;
  name: string;
  industry: string;
  code: string;
  initialsColor: string;
  logoUrl?: string;
  permitCount: number;
  spend: number;
  contact: {
    name: string;
    email: string;
  };
  status: string;
  statusColor: string;
}

export interface Activity {
  id: number;
  title: string;
  description: string;
  time: string;
  color: string;
}

export type PermitStatus =
  | "Pending"
  | "Approved"
  | "Rejected";

export type PermitType =
  | "Residential"
  | "Commercial"
  | "Industrial"
  | "Zoning";

export type Permit = {
  id: string;

  applicant: {
    name: string;
    avatarUrl: string;
  };

  type: PermitType;

  submissionDate: string;

  status: PermitStatus;
};

export type DateRange = {
  from?: Date;
  to?: Date;
};

export type PermitFilters = {
  type: PermitType | "all";
  status: PermitStatus | "all";
  dateRange: DateRange;
};

export type TabItem = {
  id: string
  name: string
  icon?: LucideIcon
}

export type Workspace = {
  workspaceName: string
  apiKey: string
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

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

export const tabs: TabItem[] = [
  {
    id: 'team',
    name: 'Team Members',
    icon: Users,
  },
  {
    id: 'security',
    name: 'Security',
    icon: ShieldCheck,
  },
  {
    id: 'ApiKeys',
    name: 'API keys',
    icon: Puzzle,
  },
  {
    id: 'Billings',
    name: 'Billings',
    icon: Puzzle,
  },
];




