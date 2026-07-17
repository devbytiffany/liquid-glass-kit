export default function GlassInput({ placeholder, icon, iconPosition = 'right' }) {
  return (
    <div
      className={`
        relative overflow-hidden
        flex items-center gap-3
        px-5 py-3
        rounded-full
        bg-gradient-to-br from-white/50 via-white/25 to-white/10
        backdrop-blur-md
        border border-white/40
        shadow-md shadow-black/10
      `}
    >
      <span className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/5 to-transparent pointer-events-none" />

      {icon && iconPosition === 'left' && (
        <span className="relative z-10 text-gray-600 shrink-0">{icon}</span>
      )}

      <input
        type="text"
        placeholder={placeholder}
        className="relative z-10 flex-1 bg-transparent outline-none border-none text-gray-800 placeholder-gray-500 text-sm"
      />

      {icon && iconPosition === 'right' && (
        <span className="relative z-10 text-gray-600 shrink-0">{icon}</span>
      )}
    </div>
  );
}