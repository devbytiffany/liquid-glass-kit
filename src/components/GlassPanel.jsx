export default function GlassNavBar() {
  return (
    <div className="flex items-center justify-between mb-4">
      <div
        className={`
          w-9 h-9
          rounded-xl
          flex items-center justify-center
          bg-gradient-to-br from-teal-400 via-cyan-400 to-violet-500
          shadow-md shadow-black/10
        `}
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white">
          <path d="M4 4h7l9 9-7 7-9-9V4z" />
        </svg>
      </div>

      <div
        className={`
          w-8 h-8
          rounded-full
          flex items-center justify-center
          bg-gradient-to-br from-white/60 to-white/20
          backdrop-blur-sm
          border border-white/40
        `}
      >
        <span className="w-2 h-2 rounded-full bg-violet-500" />
      </div>
    </div>
  );
}