// src/components/Sidebar.ts
import TabButton from './TabButton';
import type { TabItem } from '../../types';

interface Props {
  tabs: TabItem[];
  activeTab: string;
  onTabChange: (id: string) => void;
}

export default function Sidebar({ tabs, activeTab, onTabChange }: Props) {
  return (
    <nav className="flex gap-2 max-sm:py-3 max-sm:px-2 overflow-x-auto pb-1 lg:col-span-3 lg:flex-col lg:overflow-visible">
      {tabs.map(tab => (
        <TabButton
          key={tab.id}
          tab={tab}
          isActive={tab.id === activeTab}
          onClick={() => onTabChange(tab.id)}
        />
      ))}
    </nav>
  );
}
