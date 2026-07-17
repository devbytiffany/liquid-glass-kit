import { useState } from 'react';

export default function GlassCheckboxRow({ label, defaultChecked = false }) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <div
      className={`
        relative overflow-hidden
        flex items-center justify-between
        px-4 py-3
        rounded-full
        bg-gradient-to-br from-white/50 via-white/25 to-white/10
        backdrop-blur-md
        border border-white/40
        shadow-md shadow-black/10
      `}
    >
      <span className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/5 to-transparent pointer-events-none" />

      <div className="relative z-10 flex items-center gap-3">
        <button
          onClick={() => setChecked(!checked)}
          className={`
            w-5 h-5
            rounded-md
            flex items-center justify-center
            border transition-colors duration-200
            ${checked
              ? 'bg-violet-600 border-violet-600'
              : 'bg-white/40 border-gray-400/60'}
          `}
        >
          {checked && (
            <svg viewBox="0 0 12 12" className="w-3 h-3" fill="none">
              <path d="M2 6L4.5 8.5L10 2.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>

        <span className="text-gray-800 text-sm font-medium">{label}</span>
      </div>

      <div className="relative z-10 w-8 h-8 rounded-full bg-white/40 backdrop-blur-sm border border-white/40 flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 17H7A5 5 0 0 1 7 7h2M15 7h2a5 5 0 1 1 0 10h-2M8 12h8" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}