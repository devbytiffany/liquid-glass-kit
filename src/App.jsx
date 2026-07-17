import Button from './components/Button';
import IconButton from './components/IconButton';
import GlassInput from './components/GlassInput';
import GlassToggle from './components/GlassToggle';
import GlassCheckboxRow from './components/GlassCheckboxRow';
import GlassTabs from './components/GlassTabs';
import GlassPanel from './components/GlassPanel';
import GlassNavBar from './components/GlassNavBar';
import GlassFeatureCard from './components/GlassFeatureCard';

export default function App() {
  return (
    <div
      style={{
        position: 'relative',
        minHeight: '100vh',
        padding: '40px',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #e8ddd0 0%, #d4c3ae 50%, #b8a58e 100%)',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      {/* Blurred color blobs behind the glass, so the blur is visible */}
      <div
        style={{
          position: 'absolute',
          top: '-100px',
          left: '10%',
          width: '450px',
          height: '450px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.7), transparent 70%)',
          filter: 'blur(50px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-140px',
          right: '5%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(45,212,191,0.65), transparent 70%)',
          filter: 'blur(50px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '25%',
          right: '20%',
          width: '350px',
          height: '350px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(244,114,182,0.55), transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div style={{ maxWidth: '620px', width: '100%', position: 'relative', zIndex: 1 }}>
        <GlassPanel>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-gray-900 text-xl font-semibold">Liquid Glass Kit</h2>
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-white/30 backdrop-blur-xl border border-white/40 flex items-center justify-center text-gray-700">
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4v5h5M20 20v-5h-5M4.5 9a8 8 0 0 1 14.7-3M19.5 15a8 8 0 0 1-14.7 3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="text-gray-700 text-lg leading-none">-</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-4">
              <Button variant="purple">Secondary</Button>
              <Button variant="teal">Secondary</Button>

              <div className="flex gap-3">
                <IconButton icon="plus" />
                <IconButton icon="pencil" />
              </div>

              <GlassInput placeholder="Create workspace" icon={
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
                </svg>
              } iconPosition="right" />

              <div
                className="flex items-center justify-between px-5 py-3.5 rounded-full bg-white/15 backdrop-blur-2xl border-2 border-white/60"
                style={{ boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.6), 0 10px 20px rgba(0,0,0,0.12)' }}
              >
                <span className="text-gray-800 text-sm font-medium">Workspace</span>
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <GlassTabs tabs={['Toast', 'Tabs']} />
            </div>

            <div className="flex flex-col gap-4">
              <div
                className="rounded-3xl p-4 bg-gradient-to-br from-cyan-200/30 via-white/20 to-teal-100/30 backdrop-blur-2xl border-2 border-white/60"
                style={{ boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.6), 0 10px 20px rgba(0,0,0,0.12)' }}
              >
                <GlassNavBar />
                <GlassInput placeholder="Search projects..." accentButton />
              </div>

              <div
                className="flex items-center gap-3 px-4 py-3.5 rounded-full bg-white/15 backdrop-blur-2xl border-2 border-white/60"
                style={{ boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.6), 0 10px 20px rgba(0,0,0,0.12)' }}
              >
                <span className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-600 to-indigo-500 flex items-center justify-center text-white shrink-0">
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-gray-800 text-sm font-medium flex-1">Search projects...</span>
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <GlassCheckboxRow label="files" defaultChecked={true} />

              <div className="flex items-center gap-3">
                <GlassToggle />
                <IconButton icon="plus" />
              </div>

              <GlassFeatureCard
                title="Invite member"
                subtitle="Upgrade plan"
                ctaLabel="Upgrade plan"
              />
            </div>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}