import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Permit, PermitStatus } from '../../types/Permits';

type PermitDetailsProps = {
  permit: Permit;
};

const getStatusStyles = (status: PermitStatus) => {
  switch (status) {
    case "Approved":
      return { badge: "bg-green-50 text-green-700", dot: "bg-green-500" };
    case "Rejected":
      return { badge: "bg-red-50 text-red-700", dot: "bg-red-500" };
    case "Pending":
    default:
      return { badge: "bg-amber-50 text-amber-700", dot: "bg-amber-500" };
  }
};

const PermitDetails: React.FC<PermitDetailsProps> = ({ permit }) => {
  const [overviewOpen, setOverviewOpen] = useState(true);
  const [documentsOpen, setDocumentsOpen] = useState(true);
  const [activityOpen, setActivityOpen] = useState(true);

  const statusStyles = getStatusStyles(permit.status);
  const avatarUrl =
    permit.applicant.avatarUrl || "https://i.pravatar.cc/40";

  return (
    <div>
      {/* Action Header */}
      <div className="sticky top-14 z-30 bg-white px-8 py-6 border-b border-slate-100 flex justify-between items-end">
        <div>
          <nav className="flex items-center gap-2 text-xs font-medium text-on-surface-variant mb-2">
            <Link className="hover:text-primary" to="/permits">Permits</Link>
            <span className="text-on-surface">›</span>
            <span className="text-on-surface">{permit.id}</span>
          </nav>
          <h2 className="text-3xl font-extrabold tracking-tight text-on-surface flex items-center gap-3">
            {permit.type} Permit
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-bold ${statusStyles.badge}`}
            >
              <span aria-hidden="true" className={`h-1 w-1 rounded-full ${statusStyles.dot}`} />
              {permit.status}
            </span>
          </h2>
          <p className="text-on-surface-variant text-sm mt-1">
            Submitted by{" "}
            <span className="font-semibold text-on-surface">
              {permit.applicant.name}
            </span>{" "}
            • {permit.submissionDate}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 text-sm font-semibold text-error hover:bg-error-container/20 rounded-lg transition-colors border border-transparent hover:border-error-container">
            Reject
          </button>
          <button className="px-4 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-low rounded-lg border border-outline-variant/30">
            Request Changes
          </button>
          <button className="px-6 py-2 text-sm font-bold text-white bg-primary rounded-lg shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
            Approve Permit
          </button>
        </div>
      </div>

      {/* Detail Layout Grid */}
      <div className="p-8 grid grid-cols-12 gap-8 items-start">
        {/* Left Column: Core Data & Workflow */}
        <div className="col-span-8 space-y-8">
          {/* Progress Stepper */}
          <section className="bg-surface-container-low rounded-xl p-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-6">Approval Workflow</h3>
            <div className="flex items-center justify-between relative">
              {/* Progress Line */}
              <div className="absolute top-4 left-0 w-full h-0.5 bg-surface-variant z-0"></div>
              <div className="absolute top-4 left-0 w-[66%] h-0.5 bg-primary z-0"></div>
              {/* Step 1 */}
              <div className="relative z-10 flex flex-col items-center gap-2 group">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-md">
                  <span className="material-symbols-outlined text-sm" data-icon="check" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>check</span>
                </div>
                <span className="text-[11px] font-bold text-on-surface">Submission</span>
              </div>
              {/* Step 2 */}
              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-md ring-4 ring-white">
                  <span className="material-symbols-outlined text-sm" data-icon="rate_review">rate_review</span>
                </div>
                <span className="text-[11px] font-bold text-primary">Review</span>
              </div>
              {/* Step 3 */}
              <div className="relative z-10 flex flex-col items-center gap-2 opacity-50">
                <div className="w-8 h-8 rounded-full bg-surface-variant text-on-surface-variant flex items-center justify-center">
                  <span className="material-symbols-outlined text-sm" data-icon="engineering">engineering</span>
                </div>
                <span className="text-[11px] font-bold">Inspection</span>
              </div>
              {/* Step 4 */}
              <div className="relative z-10 flex flex-col items-center gap-2 opacity-50">
                <div className="w-8 h-8 rounded-full bg-surface-variant text-on-surface-variant flex items-center justify-center">
                  <span className="material-symbols-outlined text-sm" data-icon="verified">verified</span>
                </div>
                <span className="text-[11px] font-bold">Final Approval</span>
              </div>
            </div>
          </section>

          {/* Overview Details Component */}
          <details open={overviewOpen} onToggle={(e) => setOverviewOpen((e.target as HTMLDetailsElement).open)}>
            <summary className="px-6 py-4 border-b border-slate-50 flex justify-between items-center cursor-pointer">
              <h3 className="text-sm font-bold text-on-surface">Overview</h3>
              <span className="material-symbols-outlined text-slate-300" data-icon="expand_more">expand_more</span>
            </summary>
            <div className="p-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="rounded-xl p-6 shadow-sm border border-slate-100">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-on-surface">Metadata</h3>
                    <span className="material-symbols-outlined text-slate-300" data-icon="info">info</span>
                  </div>
                  <dl className="space-y-4">
                    <div className="flex justify-between border-b border-slate-50 pb-2">
                      <dt className="text-xs font-medium text-on-surface-variant">Permit ID</dt>
                      <dd className="text-xs font-mono font-bold text-on-surface">{permit.id}</dd>
                    </div>
                    <div className="flex justify-between border-b border-slate-50 pb-2">
                      <dt className="text-xs font-medium text-on-surface-variant">Permit Type</dt>
                      <dd className="text-xs font-bold text-on-surface">{permit.type}</dd>
                    </div>
                    <div className="flex justify-between border-b border-slate-50 pb-2">
                      <dt className="text-xs font-medium text-on-surface-variant">Submission Date</dt>
                      <dd className="text-xs font-bold text-on-surface tabular-nums">{permit.submissionDate}</dd>
                    </div>
                    <div className="flex justify-between border-b border-slate-50 pb-2">
                      <dt className="text-xs font-medium text-on-surface-variant">Status</dt>
                      <dd className={`inline-flex items-center gap-1.5 text-xs font-bold ${statusStyles.badge}`}>
                        <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${statusStyles.dot}`} />
                        {permit.status}
                      </dd>
                    </div>
                  </dl>
                </div>
                <div className="rounded-xl p-6 shadow-sm border border-slate-100">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-on-surface">Applicant Info</h3>
                    <span className="material-symbols-outlined text-slate-300" data-icon="account_circle">account_circle</span>
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src={avatarUrl}
                      alt={`${permit.applicant.name} profile picture`}
                      loading="lazy"
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-xs font-bold text-on-surface leading-none">{permit.applicant.name}</p>
                      <p className="text-[10px] text-on-surface-variant mt-1">{permit.type} Applicant</p>
                    </div>
                  </div>
                  <p className="text-xs text-on-surface-variant">
                    Applied for a {permit.type.toLowerCase()} permit on {permit.submissionDate}.
                  </p>
                </div>
              </div>
            </div>
          </details>

          {/* Documents Details Component */}
          <details open={documentsOpen} onToggle={(e) => setDocumentsOpen((e.target as HTMLDetailsElement).open)} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden mt-6">
            <summary className="px-6 py-4 border-b border-slate-50 flex justify-between items-center cursor-pointer">
              <h3 className="text-sm font-bold text-on-surface">Documents & Blueprints</h3>
              <button className="text-primary text-xs font-bold flex items-center gap-1 hover:underline">
                <span className="material-symbols-outlined text-[16px]" data-icon="upload">upload</span>
                Add Document
              </button>
              <span className="material-symbols-outlined text-slate-300" data-icon="expand_more">expand_more</span>
            </summary>
            <div className="divide-y divide-slate-50">
              {/* Doc Item */}
              <div className="p-4 flex items-center justify-between group hover:bg-surface-container-low transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-12 bg-red-50 rounded flex flex-col items-center justify-center text-red-500 border border-red-100">
                    <span className="material-symbols-outlined text-lg" data-icon="picture_as_pdf">picture_as_pdf</span>
                    <span className="text-[8px] font-black">PDF</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-on-surface">Application_Form.pdf</p>
                    <p className="text-[10px] text-on-surface-variant">Submitted with application</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 text-on-surface-variant hover:text-primary"><span className="material-symbols-outlined text-lg" data-icon="visibility">visibility</span></button>
                  <button className="p-2 text-on-surface-variant hover:text-primary"><span className="material-symbols-outlined text-lg" data-icon="download">download</span></button>
                </div>
              </div>
              {/* Doc Item */}
              <div className="p-4 flex items-center justify-between group hover:bg-surface-container-low transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-12 bg-blue-50 rounded flex flex-col items-center justify-center text-blue-500 border border-blue-100 overflow-hidden">
                    <span className="material-symbols-outlined text-lg" data-icon="map">map</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-on-surface">Site_Survey_Photos.zip</p>
                    <p className="text-[10px] text-on-surface-variant">18.5 MB • Uploaded with application</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 text-on-surface-variant hover:text-primary"><span className="material-symbols-outlined text-lg" data-icon="download">download</span></button>
                </div>
              </div>
            </div>
          </details>
        </div>

        {/* Right Column: Map & Activity Log */}
        <div className="col-span-4 space-y-8">
          {/* Map Thumbnail */}
          <section className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden p-1">
            <div className="h-48 rounded-lg relative overflow-hidden group bg-surface-container-low flex items-center justify-center">
              <div className="text-center">
                <span className="material-symbols-outlined text-4xl text-on-surface-variant" data-icon="location_on">location_on</span>
                <p className="text-[10px] font-bold text-on-surface-variant mt-2">Project Location</p>
                <p className="text-[10px] text-on-surface-variant mt-1">{permit.type} Permit — {permit.id}</p>
              </div>
            </div>
          </section>

          {/* Activity Log Details Component */}
          <details open={activityOpen} onToggle={(e) => setActivityOpen((e.target as HTMLDetailsElement).open)} className="bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col h-[500px]">
            <summary className="px-6 py-4 border-b border-slate-50 flex justify-between items-center cursor-pointer">
              <h3 className="text-sm font-bold text-on-surface">Activity Log</h3>
              <span className="material-symbols-outlined text-slate-300" data-icon="expand_more">expand_more</span>
            </summary>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Log Entry */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-surface-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-sm text-primary" data-icon="add_circle">add_circle</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-xs font-bold text-on-surface">Application Submitted</p>
                    <span className="text-[10px] text-on-surface-variant">{permit.submissionDate}</span>
                  </div>
                  <p className="text-xs text-on-surface-variant">
                    {permit.applicant.name} submitted a {permit.type.toLowerCase()} permit application.
                  </p>
                </div>
              </div>
              {/* Log Entry */}
              <div className="flex gap-4 relative">
                {/* Connector Line */}
                <div className="absolute top-8 left-4 w-px h-full bg-slate-100"></div>
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-surface-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-sm text-on-surface-variant" data-icon="info">info</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-xs font-bold text-on-surface">Status: {permit.status}</p>
                    <span className="text-[10px] text-on-surface-variant">{permit.submissionDate}</span>
                  </div>
                  <p className="text-xs text-on-surface-variant">
                    The application is currently {permit.status.toLowerCase()} ({permit.id}).
                  </p>
                </div>
              </div>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
};

export default PermitDetails;