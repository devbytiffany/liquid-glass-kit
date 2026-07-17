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
        minHeight: '100vh',
        padding: '40px',
        background: 'linear-gradient(135deg, #f5e9dc 0%, #e8d5c4 50%, #d9c4b0 100%)',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div style={{ maxWidth: '620px', width: '100%' }}>
        <GlassPanel>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-gray-900 text-xl font-semibold">Liquid Glass Kit</h2>
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-white/40 backdrop-blur-sm border border-white/40 flex items-center justify-center text-gray-700 text-sm">
                ⟳
              </span>
              <span className="text-gray-700 text-lg">—</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-4">
              <Button>Secondary</Button>
              <Button variant="teal">Secondary</Button>

              <div className="flex gap-3">
                <IconButton icon="+" />
                <IconButton icon="✎" />
              </div>

              <GlassInput placeholder="Create workspace" icon="🔍" iconPosition="right" />

              <div
                className={`
                  relative overflow-hidden
                  flex items-center justify-between
                  px-4 py-3
                  rounded-full
                  bg-gradient-to-br from-white/50 via-white/25 to-white/10
                  backdrop-blur-md
                  border border-white/40
                  shadow-md shadow-black/10
                `}
              >
                <span className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/5 to-transparent pointer-events-none" />
                <span className="relative z-10 text-gray-800 text-sm font-medium">Workspace</span>
                <span className="relative z-10 text-green-600 text-base">✓</span>
              </div>

              <GlassTabs tabs={['Toast', 'Tabs']} />
            </div>

            <div className="flex flex-col gap-4">
              <div
                className={`
                  relative overflow-hidden
                  rounded-2xl
                  p-4
                  bg-gradient-to-br from-white/40 via-white/15 to-white/5
                  backdrop-blur-lg
                  border border-white/40
                  shadow-lg shadow-black/10
                `}
              >
                <span className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-transparent pointer-events-none" />
                <div className="relative z-10">
                  <GlassNavBar />
                  <GlassInput placeholder="Search projects..." icon="+" iconPosition="right" />
                </div>
              </div>

              <div
                className={`
                  relative overflow-hidden
                  flex items-center gap-3
                  px-4 py-3
                  rounded-full
                  bg-gradient-to-br from-white/50 via-white/25 to-white/10
                  backdrop-blur-md
                  border border-white/40
                  shadow-md shadow-black/10
                `}
              >
                <span className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/5 to-transparent pointer-events-none" />
                <span className="relative z-10 w-5 h-5 rounded-md bg-violet-600 flex items-center justify-center text-white text-xs">✓</span>
                <span className="relative z-10 text-gray-800 text-sm font-medium flex-1">Search projects...</span>
                <span className="relative z-10 text-gray-600">›</span>
              </div>

              <GlassCheckboxRow label="files" defaultChecked={true} />

              <div className="flex items-center gap-3">
                <GlassToggle />
                <IconButton icon="+" />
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