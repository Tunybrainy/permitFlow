import React from 'react';
import { Filter } from 'lucide-react';

// Define strict union types for the badge statuses
type PermitStatus = 'Pending' | 'Approved' | 'Rejected';

interface Permit {
  id: string;
  applicant: {
    name: string;
    avatarUrl?: string; // Optional field if you add images later
  };
  type: string;
  submissionDate: string;
  status: PermitStatus;
}

export const PermitLedger: React.FC = () => {
  // Mock data array mimicking your original HTML table contents
  const permits: Permit[] = [
    {
      id: '#PMT-00942',
      applicant: { name: 'Michael Chen', avatarUrl: 'https://i.pravatar.cc/40?u=Michael%20Chen' },
      type: 'Commercial Renovation',
      submissionDate: 'Oct 12, 2023',
      status: 'Pending',
    },
    {
      id: '#PMT-00938',
      applicant: { name: 'Elena Rodriguez', avatarUrl: 'https://i.pravatar.cc/40?u=Elena%20Rodriguez' },
      type: 'Structural Deck',
      submissionDate: 'Oct 11, 2023',
      status: 'Approved',
    },
    {
      id: '#PMT-00935',
      applicant: { name: 'David Miller', avatarUrl: 'https://i.pravatar.cc/40?u=David%20Miller' },
      type: 'HVAC Replacement',
      submissionDate: 'Oct 10, 2023',
      status: 'Rejected',
    },
    {
      id: '#PMT-00931',
      applicant: { name: 'Sarah Jenkins', avatarUrl: 'https://i.pravatar.cc/40?u=Sarah%20Jenkins' },
      type: 'Solar Grid Connect',
      submissionDate: 'Oct 09, 2023',
      status: 'Approved',
    },
  ];

  // Helper function to return status-specific color tokens dynamically
  const getStatusStyles = (status: PermitStatus) => {
    switch (status) {
      case 'Approved':
        return {
          badge: 'bg-green-50 text-green-700',
          dot: 'bg-green-500',
        };
      case 'Rejected':
        return {
          badge: 'bg-red-50 text-red-700',
          dot: 'bg-red-500',
        };
      case 'Pending':
      default:
        return {
          badge: 'bg-amber-50 text-amber-700',
          dot: 'bg-amber-500',
        };
    }
  };

  return (
    <div className="mt-5 bg-surface-container-lowest rounded-2xl ring-1 ring-outline-variant/10 overflow-hidden shadow-sm">
      
      {/* Header Actions */}
      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <h4 className="text-xl font-bold tracking-tight">Recent Permit Ledger</h4>
        <div className="flex gap-2">
          <button 
            type="button" 
            className="bg-surface-container-low px-3 py-1 rounded-lg text-xs font-bold text-on-surface-variant flex items-center gap-2 hover:bg-slate-100 transition-colors"
          >
            <Filter className="w-3.5 h-3.5" />
            Filter
          </button>
        </div>
      </div>

      {/* Responsive Table Wrapper */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-low/30">
              <th className="px-6 py-4 text-[10px] font-extrabold uppercase tracking-widest text-on-surface-variant">Permit ID</th>
              <th className="px-6 py-4 text-[10px] font-extrabold uppercase tracking-widest text-on-surface-variant">Applicant</th>
              <th className="px-6 py-4 text-[10px] font-extrabold uppercase tracking-widest text-on-surface-variant">Type</th>
              <th className="px-6 py-4 text-[10px] font-extrabold uppercase tracking-widest text-on-surface-variant">Submission Date</th>
              <th className="px-6 py-4 text-[10px] font-extrabold uppercase tracking-widest text-on-surface-variant text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {permits.map((permit) => {
              const styles = getStatusStyles(permit.status);
              
              return (
                <tr key={permit.id} className="hover:bg-surface-container-low/50 transition-colors group">
                  {/* ID */}
                  <td className="px-6 py-4">
                    <span className="font-mono text-xs font-bold text-primary">{permit.id}</span>
                  </td>
                  
                  {/* Applicant Info */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <img
                        src={permit.applicant.avatarUrl}
                        alt={permit.applicant.name}
                        className="w-6 h-6 rounded-full object-cover shrink-0"
                      />
                      <span className="text-sm font-medium">{permit.applicant.name}</span>
                    </div>
                  </td>
                  
                  {/* Permit Type */}
                  <td className="px-6 py-4">
                    <span className="text-sm text-on-surface-variant">{permit.type}</span>
                  </td>
                  
                  {/* Date */}
                  <td className="px-6 py-4">
                    <span className="text-sm tabular-nums text-on-surface-variant">{permit.submissionDate}</span>
                  </td>
                  
                  {/* Status Badge */}
                  <td className="px-6 py-4 text-right">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight ${styles.badge}`}>
                      <span className={`w-1 h-1 rounded-full ${styles.dot}`}></span>
                      {permit.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer Actions */}
      <div className="p-4 bg-surface-container-low/20 border-t border-slate-50 flex justify-center">
        <button 
          type="button" 
          className="text-sm font-bold text-primary hover:text-primary-container transition-colors"
          onClick={() => console.log('Viewing full database...')}
        >
          View Entire Database
        </button>
      </div>
    </div>
  );
};