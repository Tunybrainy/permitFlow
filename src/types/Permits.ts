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