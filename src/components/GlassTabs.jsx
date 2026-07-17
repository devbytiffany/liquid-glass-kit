import { useState } from 'react';

export default function GlassTabs({ tabs = ['Toast', 'Tabs'], defaultTab = 0 }) {
  const [activeIndex, setActiveIndex] = useState(defaultTab);

  return (
    <div className="flex gap-6">
      {tabs.map((tab, index) => (
        <button
          key={tab}
          onClick={() => setActiveIndex(index)}
          className="relative pb-2 flex flex-col items-center"
        >
          <span
            className={`
              text-sm font-medium transition-colors duration-200
              ${activeIndex === index ? 'text-gray-900' : 'text-gray-500'}
            `}
          >
            {tab}
          </span>

          <span
            className={`
              absolute bottom-0 left-0 right-0 h-0.5 rounded-full
              bg-gradient-to-r from-violet-500 to-indigo-500
              transition-opacity duration-200
              ${activeIndex === index ? 'opacity-100' : 'opacity-0'}
            `}
          />
        </button>
      ))}
    </div>
  );
}