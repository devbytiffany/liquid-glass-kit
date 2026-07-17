export default function GlassInput({ placeholder, icon, iconPosition = 'right', accentButton = false }) {
  return (
    <div
      className={`
        flex items-center gap-3
        pl-5 pr-2 py-2
        rounded-full
        bg-white/15
        backdrop-blur-2xl
        border-2 border-white/60
      `}
      style={{
        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.6), 0 10px 20px rgba(0,0,0,0.12)',
      }}
    >
      {icon && iconPosition === 'left' && !accentButton && (
        <span className="text-gray-600 shrink-0">{icon}</span>
      )}

      <input
        type="text"
        placeholder={placeholder}
        className="flex-1 bg-transparent outline-none border-none text-gray-800 placeholder-gray-500 text-sm py-2 min-w-0"
      />

      {icon && iconPosition === 'right' && !accentButton && (
        <span className="text-gray-600 shrink-0 pr-3">{icon}</span>
      )}

      {accentButton && (
        <button
          className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-600 to-indigo-500 flex items-center justify-center text-white shrink-0 active:scale-95 transition-transform"
          style={{ boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.4), 0 4px 10px rgba(0,0,0,0.3)' }}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </div>
  );
}