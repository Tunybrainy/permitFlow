import React, { useState } from 'react';
import Heading from '../components/Heading.tsx';
import { User, Download } from "lucide-react";
import StatsGrid from '../components/ClientsComponents/StatsGrid';
import FilterBar from '../components/ClientsComponents/FilterBar';
import ClientTable from '../components/ClientsComponents/ClientTable';
import Pagination from '../components/ClientsComponents/Pagination';
import RecentActivity from '../components/ClientsComponents/RecentActivity';
import InsightsCard from '../components/ClientsComponents/InsightsCard';
import clients from '../data/clients.json';
import type { Activity, Client } from '../types/Clients';

const recent: Activity[] = [
  {
    id: 1,
    title: 'Nexus Holdings added 12 new permits',
    description: 'Central Plaza Phase 3 - New York, NY',
    time: '2 hours ago',
    color: 'bg-primary'
  },
  {
    id: 2,
    title: 'Contract signed: Blueprint Urban Ltd.',
    description: 'Service level: Enterprise Plus (Annually)',
    time: '5 hours ago',
    color: 'bg-secondary'
  },
  {
    id: 3,
    title: 'Permit Expired: Skyline Ventures',
    description: 'Structure ID #4421-B requires immediate attention',
    time: 'Yesterday',
     color: 'bg-error'
  }
];

export default function ClientPage() {
  const [clientList] = useState<Client[]>(clients);

  return (
    <section className="min-w-0">
       <Heading
      
                      title="Client Directory"
                      description="Manage enterprise partnerships, monitor active construction permits."
                  >
                     
                      <button className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg flex items-center gap-2 shadow-lg shadow-primary/20 hover:bg-primary-container transition-all">
                      <User size={18}/>
                         Add New Client
                        </button>
      
                  </Heading> 
      <StatsGrid />

      {/* Small placeholder for more filters functionality */}
      <FilterBar />

      {/* Table */}
      <ClientTable clients={clientList} />
      <Pagination />

      {/* BENTO‑style sidebars */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
        <div className="lg:col-span-2">
          <RecentActivity activities={recent} />
        </div>
        <InsightsCard />
      </div>
    </section>
  );
}
