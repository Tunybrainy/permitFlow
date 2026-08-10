import { useState } from 'react';
import { tabs as tabsData } from '../types';
import Sidebar from '../components/SettingsPage/Sidebar.tsx';
import Heading from '../components/ui/Heading.tsx';
import SecuritySettings from '../components/SettingsPage/SecuritySettings.tsx';
import TeamSettings from '../components/SettingsPage/TeamSettings.tsx';
import { BillingPanel } from '../components/SettingsPage/BillingsSetting.tsx';
import ApiKeysSection from '../components/SettingsPage/IntegrationSettings.tsx';

const billingDetails = {
  planName: 'Enterprise Plus',
  monthlyAmount: '$4,900',
  nextBillingDate: 'December 1, 2026',
  seatsUsed: 18,
  totalSeats: 25,
};

const paymentMethods = [
  { id: 'pm_1', brand: 'Visa', last4: '4242', expiry: '08/28', isDefault: true },
  { id: 'pm_2', brand: 'Mastercard', last4: '5100', expiry: '11/27', isDefault: false },
];

const handleManageSubscription = () => console.log('Manage subscription');
const handleViewUsageDetails = () => console.log('View usage details');
const handleAddPaymentMethod = () => console.log('Add payment method');

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<string>('team');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'team':
        return <TeamSettings />;
      case 'security':
        return <SecuritySettings />;
      case 'ApiKeys':
        return <ApiKeysSection />;
      case 'Billings':
        return (
          <BillingPanel
            billingDetails={billingDetails}
            paymentMethods={paymentMethods}
            onManageSubscription={handleManageSubscription}
            onViewUsageDetails={handleViewUsageDetails}
            onAddPaymentMethod={handleAddPaymentMethod}
          />
        );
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
          <div
            role="tabpanel"
            id={`${activeTab}-tabpanel`}
            aria-labelledby={`${activeTab}-tab`}
            tabIndex={0}
            className="min-w-0 space-y-6 lg:col-span-9"
          >
            {renderTabContent()}
          </div>
        </div>
      </div>
    </section>
  );
}
