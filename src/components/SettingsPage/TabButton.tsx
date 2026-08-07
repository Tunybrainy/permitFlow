import { Check } from 'lucide-react';
import type { TabItem } from '../../types';

interface Props {
  tab: TabItem;
  isActive: boolean;
  onClick: () => void;
}

export default function TabButton({ tab, isActive, onClick }: Props) {
  const Icon = tab.icon;

  return (
    <button
      className={`settings-tab flex h-12 min-w-36 shrink-0 items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 lg:w-full ${
        isActive
          ? 'bg-white shadow-sm ring-1 ring-slate-200 text-primary'
          : 'bg-gray-100 text-gray-700'
      }`}
      onClick={onClick}
    >
      <span className="flex items-center gap-3">
        {Icon && <Icon aria-hidden="true" size={20} />}
        {tab.name}
      </span>
      {isActive && <Check aria-hidden="true" size={18} />}
    </button>
  );
}
