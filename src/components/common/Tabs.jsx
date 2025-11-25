import React, { useState, useRef, useEffect } from 'react';

export default function Tabs({ tabs = [], defaultTab = 0, onChange }) {
  const [active, setActive] = useState(() => {
    // guard defaultTab bounds
    const idx = Number.isInteger(defaultTab) ? defaultTab : 0;
    return idx < 0 ? 0 : idx >= tabs.length ? Math.max(0, tabs.length - 1) : idx;
  });

  const tabRefs = useRef([]);

  useEffect(() => {
    // make sure active index stays valid if tabs change
    if (active >= tabs.length) {
      const newIndex = Math.max(0, tabs.length - 1);
      setActive(newIndex);
      onChange?.(newIndex);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tabs.length]);

  const handleChange = (index) => {
    if (index === active) return;
    setActive(index);
    onChange?.(index);
    // focus the newly activated tab for keyboard users
    tabRefs.current[index]?.focus();
  };

  const onKeyDown = (e) => {
    if (!tabs.length) return;
    const last = tabs.length - 1;
    let next;
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        e.preventDefault();
        next = active === last ? 0 : active + 1;
        handleChange(next);
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        e.preventDefault();
        next = active === 0 ? last : active - 1;
        handleChange(next);
        break;
      case 'Home':
        e.preventDefault();
        handleChange(0);
        break;
      case 'End':
        e.preventDefault();
        handleChange(last);
        break;
      default:
        break;
    }
  };

  return (
    <div>
      {/* tab list */}
      <div role="tablist" aria-orientation="horizontal" onKeyDown={onKeyDown} className="flex space-x-1 border-b">
        {tabs.map((tab, i) => {
          const isActive = i === active;
          return (
            <button
              key={i}
              ref={(el) => (tabRefs.current[i] = el)}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls={`tab-panel-${i}`}
              id={`tab-${i}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => handleChange(i)}
              className={`px-4 py-3 font-medium transition-colors border-b-2 ${
                isActive ? 'border-primary text-primary' : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-primary'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* tab panel */}
      <div
        id={`tab-panel-${active}`}
        role="tabpanel"
        aria-labelledby={`tab-${active}`}
        className="mt-4"
      >
        {tabs[active]?.content}
      </div>
    </div>
  );
}
