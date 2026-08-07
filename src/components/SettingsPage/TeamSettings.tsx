import type { Member } from '../../types'
import membersData from '../../data/data.json'
import { UserPlus } from 'lucide-react';
import { EllipsisVertical } from 'lucide-react';


export default function TeamSettings() {
  const members: Member[] = membersData.members;

  return (
    <section className="settings-panel space-y-6" id="panel-team">
      {/* Section Header */}
      <div className="mb-6 max-sm:space-y-4 sm:flex sm:flex-row   items-center justify-between">
        <div>
          <h3 className=" text-xl font-bold tracking-tight text-on-surface">Active Members</h3>
          <p className="mt-1 text-xs text-on-surface-variant">
            Manage who has access to this workspace and their permission levels.
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white shadow-sm transition-shadow hover:shadow-lg">
          <UserPlus className="material-symbols-outlined text-[18px]"/>
          Invite Member
        </button>
      </div>

      {/* Members Table */}
      <div className="overflow-x-auto overflow-y-hidden rounded-xl border border-slate-200/50 bg-surface-container-lowest shadow-sm">
        <table className="w-full max-sm:min-w-[42rem] table-collapse text-left">
          <thead>
            <tr className="bg-surface-container-low">
              <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-500">Member</th>
              <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-500">Role</th>
              <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-500">Last Login</th>
              <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-500 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {members.map((member) => (
              <tr key={member.id} className="group hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`h-9 w-9 rounded-full flex items-center justify-center font-bold text-xs ${member.initialsColorClass}`}>
                      {member.initials}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-on-surface">
                        {member.name}
                      </div>
                      <div className="text-[11px] font-mono text-on-surface-variant">
                        {member.email}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-tighter ${member.roleColorClass}`}>
                    {member.role}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-500">
                  {member.lastLogin}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-slate-400 transition-colors hover:text-error">
                    <EllipsisVertical className="material-symbols-outlined text-[20px]"/>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
