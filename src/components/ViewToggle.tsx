import React, { useCallback, useEffect, useState } from 'react';
import { LayoutGrid, LayoutList } from 'lucide-react';

export type CardView = 'grid' | 'list';

const STORAGE_KEY = 'card-view';

const readView = (): CardView => {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'list' ? 'list' : 'grid';
  } catch {
    return 'grid';
  }
};

/**
 * Grid or list layout for the card pages. One choice is shared by every page and remembered
 * between visits. It starts as 'grid', the layout the pages are saved in at build time, and
 * switches to the visitor's saved choice once the page is running.
 */
export const useCardView = () => {
  const [view, setViewState] = useState<CardView>('grid');

  useEffect(() => {
    const saved = readView();
    if (saved !== 'grid') setViewState(saved);
  }, []);

  const setView = useCallback((next: CardView) => {
    setViewState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode); the choice then lasts for this page only
    }
  }, []);

  return [view, setView] as const;
};

const OPTIONS = [
  { value: 'list', label: 'List view', Icon: LayoutList },
  { value: 'grid', label: 'Grid view', Icon: LayoutGrid }
] as const;

interface ViewToggleProps {
  theme: 'light' | 'dark';
  view: CardView;
  onChange: (view: CardView) => void;
}

/** Hidden on phones, where both layouts are a single column of cards anyway. */
const ViewToggle: React.FC<ViewToggleProps> = ({ theme, view, onChange }) => {
  const dark = theme === 'dark';

  return (
    <div
      role="group"
      aria-label="Card layout"
      className={`hidden md:inline-flex shrink-0 gap-1 rounded-lg p-1 ring-1 ${
        dark ? 'bg-gray-800 ring-gray-700' : 'bg-white ring-gray-200'
      }`}
    >
      {OPTIONS.map(({ value, label, Icon }) => {
        const active = view === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => onChange(value)}
            aria-pressed={active}
            aria-label={label}
            title={label}
            className={`h-9 w-9 flex items-center justify-center rounded-md transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
              active
                ? dark ? 'bg-gray-600 text-white' : 'bg-gray-900 text-white'
                : dark ? 'text-gray-400 hover:text-white hover:bg-gray-700' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <Icon size={18} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
};

export default ViewToggle;
