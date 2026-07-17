export default function GlassPanel({ children }) {
  return (
    <div
      className={`
        rounded-3xl
        bg-white/10
        backdrop-blur-3xl
        border-2 border-white/60
        shadow-2xl shadow-black/25
        p-5
      `}
      style={{
        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.6), inset 0 -1px 1px rgba(255,255,255,0.2), 0 20px 40px rgba(0,0,0,0.2)',
      }}
    >
      {children}
    </div>
  );
}