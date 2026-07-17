export default function Button({ children, variant = 'purple' }) {
  const gradients = {
    purple: 'from-violet-600 via-purple-500 to-indigo-500',
    teal: 'from-teal-400 via-emerald-400 to-cyan-500',
  };

  return (
    <button
      className={`
        relative overflow-hidden
        px-8 py-3.5
        rounded-full
        bg-gradient-to-br ${gradients[variant]}
        text-white font-medium
        border border-white/40
        transition-transform duration-150
        active:scale-95
      `}
      style={{
        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.5), 0 10px 25px rgba(0,0,0,0.3)',
      }}
    >
      <span className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-transparent pointer-events-none" />
      <span className="relative z-10">{children}</span>
    </button>
  );
}