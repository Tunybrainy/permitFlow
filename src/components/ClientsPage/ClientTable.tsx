import React from 'react';
import ClientRow from './ClientRow';
import type { Client } from '../../types';

type Props = {
  clients: Client[];
}

export default function ClientTable({ clients }: Props) {
  return (
    <div className="mb-8 overflow-x-auto rounded-b-xl border border-outline-variant/10 bg-surface-container-lowest shadow-sm">
      <table className="min-w-[760px] w-full border-collapse text-left">
        <thead>
          <tr className="bg-surface-container-low/50">
            <th scope="col" className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Client Name</th>
            <th scope="col" className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Active Permits</th>
            <th scope="col" className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Total Spend</th>
            <th scope="col" className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Primary Contact</th>
            <th scope="col" className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Account Status</th>
            <th scope="col" className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant/10">
          {clients.map(client => (
            <ClientRow key={client.id} client={client} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
