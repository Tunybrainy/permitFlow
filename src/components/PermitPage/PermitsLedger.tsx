import type { KeyboardEvent, ReactNode } from "react";
import { Filter } from "lucide-react";
import { useNavigate } from "react-router-dom";

type PermitStatus =
  | "Pending"
  | "Approved"
  | "Rejected";

type PermitType =
  | "Residential"
  | "Commercial"
  | "Industrial"
  | "Zoning";

type Permit = {
  id: string;
  applicant: {
    name: string;
    avatarUrl?: string;
  };
  type: PermitType;
  submissionDate: string;
  status: PermitStatus;
};

type PermitLedgerProps = {
  title?: string;
  permitsData: Permit[];
  maxItems?: number;
  footer?: ReactNode;
};

export function PermitLedger({
  title = "Permit Ledger",
  permitsData,
  maxItems,
  footer,
}: PermitLedgerProps) {
  const navigate = useNavigate();

  const openPermit = (id: string) => {
    navigate(`/permits/${id}`);
  };

  const displayData = maxItems
    ? permitsData.slice(0, maxItems)
    : permitsData;

  const getStatusStyles = (
    status: PermitStatus
  ) => {
    switch (status) {
      case "Approved":
        return {
          badge:
            "bg-green-50 text-green-700",
          dot: "bg-green-500",
        };

      case "Rejected":
        return {
          badge:
            "bg-red-50 text-red-700",
          dot: "bg-red-500",
        };

      case "Pending":
      default:
        return {
          badge:
            "bg-amber-50 text-amber-700",
          dot: "bg-amber-500",
        };
    }
  };

  return (
    <section
      aria-label="Permit ledger"
      className="mt-5 overflow-hidden rounded-2xl bg-surface-container-lowest shadow-sm ring-1 ring-outline-variant/10"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 p-6">
        <h4 className="text-xl font-bold tracking-tight">
          {title}
        </h4>

        <button
          type="button"
          aria-label="Filter permits"
          className="flex items-center gap-2 rounded-lg bg-surface-container-low px-3 py-1 text-xs font-bold text-on-surface-variant transition-colors hover:bg-slate-100"
        >
          <Filter className="h-3.5 w-3.5" />
          Filter
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table
          aria-label="Permit ledger table"
          className="w-full min-w-[42rem] border-collapse text-left"
        >
          <caption className="sr-only">
            List of permit applications
          </caption>

          <thead>
            <tr className="bg-surface-container-low/30">
              <th
                scope="col"
                className="px-6 py-4 text-[10px] font-extrabold uppercase tracking-widest text-on-surface-variant"
              >
                Permit ID
              </th>

              <th
                scope="col"
                className="px-6 py-4 text-[10px] font-extrabold uppercase tracking-widest text-on-surface-variant"
              >
                Applicant
              </th>

              <th
                scope="col"
                className="px-6 py-4 text-[10px] font-extrabold uppercase tracking-widest text-on-surface-variant"
              >
                Type
              </th>

              <th
                scope="col"
                className="px-6 py-4 text-[10px] font-extrabold uppercase tracking-widest text-on-surface-variant"
              >
                Submission Date
              </th>

              <th
                scope="col"
                className="px-6 py-4 text-right text-[10px] font-extrabold uppercase tracking-widest text-on-surface-variant"
              >
                Status
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-50">
            {displayData.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-10 text-center text-sm text-on-surface-variant"
                >
                  No permits found.
                </td>
              </tr>
            ) : (
              displayData.map((permit) => {
                const styles =
                  getStatusStyles(
                    permit.status
                  );

                const handleRowKeyDown = (
                  event: KeyboardEvent<HTMLTableRowElement>
                ) => {
                  if (
                    event.key === "Enter" ||
                    event.key === " "
                  ) {
                    event.preventDefault();
                    openPermit(permit.id);
                  }
                };

                return (
                  <tr
                    key={permit.id}
                    role="link"
                    tabIndex={0}
                    aria-label={`View details for permit ${permit.id} by ${permit.applicant.name}`}
                    onClick={() => openPermit(permit.id)}
                    onKeyDown={handleRowKeyDown}
                    className="group cursor-pointer transition-colors hover:bg-surface-container-low/50 focus-visible:bg-surface-container-low/50 focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <td className="px-6 py-4">
                      <span className="font-mono text-xs font-bold text-primary">
                        {permit.id}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <img
                          src={
                            permit.applicant
                              .avatarUrl ||
                            "https://i.pravatar.cc/40"
                          }
                          alt={`${permit.applicant.name} profile picture`}
                          loading="lazy"
                          className="h-6 w-6 shrink-0 rounded-full object-cover"
                        />

                        <span className="text-sm font-medium">
                          {
                            permit.applicant
                              .name
                          }
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span className="text-sm text-on-surface-variant">
                        {permit.type}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <span className="tabular-nums text-sm text-on-surface-variant">
                        {
                          permit.submissionDate
                        }
                      </span>
                    </td>

                    <td className="px-6 py-4 text-right">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-tight ${styles.badge}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1 w-1 rounded-full ${styles.dot}`}
                        />

                        {permit.status}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {footer}
    </section>
  );
}
