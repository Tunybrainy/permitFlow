import { useRef } from 'react';
import type { KeyboardEvent } from 'react';
import TabButton from './TabButton';
import type { TabItem } from '../../types';

type Props = {
  tabs: TabItem[];
  activeTab: string;
  onTabChange: (id: string) => void;
}

export default function Sidebar({ tabs, activeTab, onTabChange }: Props) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const currentIndex = tabs.findIndex((tab) => tab.id === activeTab);
    const lastIndex = tabs.length - 1;
    let nextIndex = -1;

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        nextIndex = currentIndex === lastIndex ? 0 : currentIndex + 1;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        nextIndex = currentIndex <= 0 ? lastIndex : currentIndex - 1;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = lastIndex;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextTab = tabs[nextIndex];
    if (nextTab) {
      onTabChange(nextTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <nav
      role="tablist"
      aria-label="Workspace settings sections"
      onKeyDown={handleKeyDown}
      className="flex gap-2 max-sm:py-3 max-sm:px-2 overflow-x-auto pb-1 lg:col-span-3 lg:flex-col lg:overflow-visible"
    >
      {tabs.map((tab, index) => (
        <TabButton
          key={tab.id}
          ref={(element) => { tabRefs.current[index] = element; }}
          tab={tab}
          isActive={tab.id === activeTab}
          onClick={() => onTabChange(tab.id)}
        />
      ))}
    </nav>
  );
}
