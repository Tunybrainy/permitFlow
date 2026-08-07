import { useState } from 'react';
import { tabs as tabsData } from '../types';
import Sidebar from '../components/SettingsPage/Sidebar.tsx';
import Heading from '../components/ui/Heading.tsx';
import SecuritySettings from '../components/SettingsPage/SecuritySettings.tsx';
import TeamSettings from '../components/SettingsPage/TeamSettings.tsx';
import Apikeys from '../components/SettingsPage/IntegrationSettings.tsx';
import BillingsSetting from '@/components/SettingsPage/BillingsSetting.tsx';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<string>('team');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'team':
        return <TeamSettings />;
      case 'security':
        return <SecuritySettings />;
      case 'ApiKeys':
        return <Apikeys />;
      case 'Billings':
        return <BillingsSetting />;  
      default:
        return null;
    }
  };

  return (
    <section className="min-w-0">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
        <Heading
          title="Workspace Setting"
          description="Manage your organization's environment, team access, and security protocols."
        />

        <div className="grid  grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          <Sidebar
            tabs={tabsData}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
          <div className="min-w-0 space-y-6 lg:col-span-9">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </section>
  );
}
