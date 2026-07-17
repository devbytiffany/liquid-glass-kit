export default function GlassFeatureCard({ title, subtitle, ctaLabel }) {
  return (
    <div
      className={`
        relative overflow-hidden
        rounded-3xl
        p-5
        bg-gradient-to-br from-pink-300 via-purple-300 to-teal-300
        shadow-xl shadow-black/15
        border border-white/40
      `}
    >
      <span className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-black/5 pointer-events-none" />

      <div className="relative z-10 flex justify-end mb-6">
        <span className="w-10 h-5 rounded-full bg-white/40 backdrop-blur-sm border border-white/50" />
      </div>

      <div className="relative z-10">
        <h3 className="text-gray-900 font-semibold text-base mb-1">{title}</h3>
        <p className="text-gray-800/80 text-sm mb-4">{subtitle}</p>

        <button
          className={`
            flex items-center gap-2
            px-4 py-2
            rounded-full
            bg-white/60
            backdrop-blur-sm
            border border-white/60
            text-gray-900 text-sm font-medium
            shadow-sm
            active:scale-95
            transition-transform duration-150
          `}
        >
          <span className="text-base leading-none">+</span>
          {ctaLabel}
        </button>
      </div>
    </div>
  );
}