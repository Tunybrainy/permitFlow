
import type { Client } from '../../types';
import { EllipsisVertical } from 'lucide-react'; 

type Props = {
  client: Client;
}

export default function ClientRow({ client }: Props) {
  return (
    <tr className="hover:bg-surface-container-low transition-colors group">
      {/* Company & Industry */}
      <td className="px-6 py-4">
        <div className="flex items-center gap-4">
          {client.logoUrl ? (
            <div className="w-10 h-10 rounded-lg overflow-hidden border border-outline-variant/20">
              <img
                src={client.logoUrl}
                alt={`${client.name} logo`}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className={`${client.initialsColor} w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold`}>
              {client.code}
            </div>
          )}
          <div>
            <div className="text-sm font-bold text-on-surface">{client.name}</div>
            <div className="text-xs text-on-surface-variant">{client.industry}</div>
          </div>
        </div>
      </td>

      {/* Permits */}
      <td className="px-6 py-4">
        <span className="text-sm font-medium tabular-nums">{client.permitCount}</span>
      </td>

      {/* Spend */}
      <td className="px-6 py-4">
        <span className="text-sm font-bold tabular-nums">{`${client.spend.toLocaleString()}`}</span>
      </td>

      {/* Primary contact */}
      <td className="px-6 py-4">
        <div>
          <div className="text-sm font-medium">{client.contact.name}</div>
          <div className="text-xs text-on-surface-variant">{client.contact.email}</div>
        </div>
      </td>

      {/* Status badge */}
      <td className="px-6 py-4">
        <span className={`${client.statusColor}`}>
          {client.status}
        </span>
      </td>

      {/* Actions */}
      <td className="px-6 py-4 text-right">
        <button
          type="button"
          aria-label={`Open actions for ${client.name}`}
          className="p-2 text-on-surface-variant hover:bg-white rounded-lg transition-all group-hover:shadow-sm focus-visible:outline-2 focus-visible:outline-primary"
        >
          <EllipsisVertical aria-hidden="true" />
        </button>
      </td>
    </tr>
  );
}
