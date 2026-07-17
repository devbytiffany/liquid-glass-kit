import { useState } from 'react';

export default function GlassToggle({ defaultOn = false }) {
  const [on, setOn] = useState(defaultOn);

  return (
    <button
      onClick={() => setOn(!on)}
      className={`
        relative
        w-16 h-9
        rounded-full
        flex items-center
        px-1
        transition-colors duration-300
        border border-white/40
        backdrop-blur-md
        shadow-inner
        ${on
          ? 'bg-gradient-to-br from-violet-500/70 to-indigo-500/70'
          : 'bg-gradient-to-br from-white/40 to-white/10'}
      `}
    >
      <span
        className={`
          absolute
          w-7 h-7
          rounded-full
          bg-white
          shadow-md
          transition-transform duration-300 ease-out
          ${on ? 'translate-x-7' : 'translate-x-0'}
        `}
      />
    </button>
  );
}