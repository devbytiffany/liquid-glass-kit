export default function IconButton({ icon }) {
  return (
    <button
      className={`
        relative overflow-hidden
        w-12 h-12
        flex items-center justify-center
        rounded-full
        bg-gradient-to-br from-white/60 via-white/30 to-white/10
        backdrop-blur-md
        border border-white/40
        shadow-lg shadow-black/10
        transition-transform duration-150
        active:scale-95
      `}
    >
      <span className="absolute inset-0 bg-gradient-to-b from-white/50 via-white/10 to-transparent pointer-events-none" />
      <span className="relative z-10 text-gray-700 text-lg font-medium">
        {icon}
      </span>
    </button>
  );
}