import { useState } from 'react';
import Heading from '../components/ui/Heading.tsx';
import { User, } from "lucide-react";
import StatsGrid from '../components/ClientsPage/StatsGrid.tsx';
import FilterBar from '../components/ClientsPage/FilterBar.tsx';
import ClientTable from '../components/ClientsPage/ClientTable.tsx';
import Pagination from '../components/ClientsPage/Pagination.tsx';
import RecentActivity from '../components/ClientsPage/RecentActivity.tsx';
import InsightsCard from '../components/ClientsPage/InsightsCard.tsx';
import data from '../data/data.json';
import type { Activity, Client } from '../types';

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
  const [clientList] = useState<Client[]>(data.clients);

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
