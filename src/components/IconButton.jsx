export default function IconButton({ icon = 'plus' }) {
  const icons = {
    plus: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M12 5v14M5 12h14" strokeLinecap="round" />
      </svg>
    ),
    pencil: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  };

  return (
    <button
      className={`
        w-14 h-14
        flex items-center justify-center
        rounded-full
        bg-white/15
        backdrop-blur-2xl
        border-2 border-white/60
        transition-transform duration-150
        active:scale-95
      `}
      style={{
        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.6), 0 8px 20px rgba(0,0,0,0.15)',
      }}
    >
      <span className="text-gray-700">
        {icons[icon]}
      </span>
    </button>
  );
}