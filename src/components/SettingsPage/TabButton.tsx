import { Check } from 'lucide-react';
import type { Ref } from 'react';
import type { TabItem } from '../../types';

type Props = {
  tab: TabItem;
  isActive: boolean;
  onClick: () => void;
  ref?: Ref<HTMLButtonElement>;
}

export default function TabButton({ tab, isActive, onClick, ref }: Props) {
  const Icon = tab.icon;

  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      id={`${tab.id}-tab`}
      aria-selected={isActive}
      aria-controls={`${tab.id}-tabpanel`}
      tabIndex={isActive ? 0 : -1}
      onClick={onClick}
      className={`flex h-12 min-w-36 shrink-0 items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 lg:w-full ${
        isActive
          ? 'bg-white shadow-sm ring-1 ring-slate-200 text-primary'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      } focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2`}
    >
      <span className="flex items-center gap-3">
        {Icon && <Icon aria-hidden="true" size={20} />}
        {tab.name}
      </span>
      {isActive && <Check aria-hidden="true" size={18} />}
    </button>
  );
}
