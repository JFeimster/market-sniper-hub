import { useState } from 'react';
import { Target, Copy, Zap, DollarSign, Clock, AlertTriangle, ChevronRight, Lock } from 'lucide-react';
import { TrappedRing } from './TrappedRing';
import { LeadCaptureModal } from './LeadCaptureModal';
import brandData from './brandConfig.json';

// --- TYPE DEFINITIONS ---
interface BrandConfig { brandName: string; themeColor: string; heroH1: string; subHeadline: string; ctaText: string; avatar: string; }
interface ContentItem { hook?: string; script?: string; cta?: string; title?: string; angle?: string; outline?: string; }
interface AvatarDef { id: string; name: string; role: string; pain: string; icon: React.ReactNode; color: string; bg: string; border: string; }

const App = () => {
  const [activeAvatar, setActiveAvatar] = useState('steve');
  const [activeFormat, setActiveFormat] = useState('video');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [urlParams] = useState(new URLSearchParams(window.location.search));

  const mode = urlParams.get('mode') || 'public';
  const variant = urlParams.get('v') || 'onramp';
  const userName = urlParams.get('name') || 'Operator';
  
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const rawData: any = brandData;
  const config: BrandConfig = rawData[variant] || rawData.onramp;

  const avatars: Record<string, AvatarDef> = {
    steve: { id: 'steve', name: 'Stockout Steve', role: 'Wholesale Grinder', pain: 'FOMO & Opportunity Cost', icon: <DollarSign className="w-5 h-5" />, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20' },
    annie: { id: 'annie', name: 'Arbitrage Annie', role: 'Q4 Sprinter', pain: 'Cash Flow Freeze', icon: <Zap className="w-5 h-5" />, color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20' },
    larry: { id: 'larry', name: 'Logistic Larry', role: 'Prep-Center Victim', pain: 'Operational Paralysis', icon: <Clock className="w-5 h-5" />, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' }
  };

  const contentDatabase: Record<string, Record<string, ContentItem[]>> = {
    steve: { 
      video: [{ hook: "Stop letting Bezos earn interest on YOUR money.", script: "Amazon holds your cash for 14 days. We wire it in 4 hours.", cta: "Link in bio." }], 
      blog: [{ title: "Bypass the 14-Day Pay Delay", angle: "SEO Hijack", outline: "1. The Policy..." }] 
    },
    annie: { video: [], blog: [] },
    larry: { video: [], blog: [] }
  };

  // --- RENDER: ADMIN DASHBOARD (Internal Tool) ---
  if (mode === 'admin') {
    const currentContent = contentDatabase[activeAvatar][activeFormat];
    return (
      <div className="min-h-screen bg-[#0b0f19] text-gray-100 font-sans selection:bg-emerald-500/30">
        <div className="fixed inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
        <div className="relative max-w-6xl mx-auto p-6 md:p-12">
          
          {/* Header */}
          <header className="flex justify-between items-end border-b border-gray-800 pb-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Target className="text-emerald-500 w-8 h-8" />
                <h1 className="text-3xl font-black tracking-tighter text-white uppercase">Market Sniper <span className="text-emerald-500">Command</span></h1>
              </div>
              <p className="text-gray-500 font-mono text-sm tracking-widest uppercase">/// Operation Velocity: Active</p>
            </div>
            <div className="hidden md:block text-right">
              <div className="text-xs text-emerald-500 font-bold bg-emerald-900/20 px-3 py-1 rounded-full border border-emerald-500/20 animate-pulse">
                SYSTEM ONLINE
              </div>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-4">
              <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Select Target Profile</h2>
              {Object.values(avatars).map((avatar) => (
                <button 
                  key={avatar.id} 
                  onClick={() => setActiveAvatar(avatar.id)} 
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 group ${activeAvatar === avatar.id ? `${avatar.bg} ${avatar.border} ring-1 ring-white/10` : 'bg-[#1e293b]/50 border-gray-800 hover:border-gray-600'}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`font-bold uppercase tracking-wider text-sm flex items-center gap-2 ${avatar.color}`}>
                      {avatar.icon} {avatar.name}
                    </span>
                    {activeAvatar === avatar.id && <ChevronRight className={`w-4 h-4 ${avatar.color}`} />}
                  </div>
                  <div className="text-xs text-gray-400 font-mono">Pain: <span className="text-gray-300">{avatar.pain}</span></div>
                </button>
              ))}
            </div>

            {/* Main Content */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex p-1 bg-[#1e293b] rounded-lg border border-gray-800 w-fit">
                {['video', 'blog'].map((fmt) => (
                  <button
                    key={fmt}
                    onClick={() => setActiveFormat(fmt)}
                    className={`px-6 py-2 rounded-md text-sm font-bold uppercase transition-all ${activeFormat === fmt ? 'bg-emerald-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                  >
                    {fmt === 'video' ? 'Short Form' : 'Long Form'}
                  </button>
                ))}
              </div>

              <div className="grid gap-6">
                {currentContent.map((item, index) => (
                  <div key={index} className="bg-[#1e293b]/80 backdrop-blur border border-gray-700/50 rounded-xl p-6 relative overflow-hidden group hover:border-emerald-500/50 transition-colors">
                    <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => navigator.clipboard.writeText(JSON.stringify(item))} className="bg-black/50 hover:bg-emerald-600 p-2 rounded-lg text-white transition-colors">
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="mb-4"><span className="text-emerald-500 text-xs font-bold font-mono uppercase tracking-widest">Variant {String(index + 1).padStart(2, '0')}</span></div>
                    {activeFormat === 'video' ? (
                      <div className="space-y-4">
                        <h3 className="text-xl font-bold text-white leading-tight">"{item.hook}"</h3>
                        <div className="bg-black/30 p-4 rounded-lg border-l-2 border-emerald-500/50">
                          <p className="text-gray-300 font-mono text-sm leading-relaxed">{item.script}</p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold text-white">{item.title}</h3>
                        <div className="flex items-center gap-2 text-yellow-400 text-xs font-mono uppercase"><AlertTriangle className="w-3 h-3" /> Angle: {item.angle}</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- RENDER: PUBLIC SNIPER PAGE ---
  return (
    <div className="min-h-screen bg-[#0b0f19] text-white font-sans overflow-x-hidden selection:bg-emerald-500/30 relative">
      <div className="scanline" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      
      {/* Nav */}
      <nav className="fixed w-full z-50 border-b border-white/5 bg-[#0b0f19]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="text-2xl font-black tracking-tighter uppercase">
            {config.brandName.split(' ')[0]}<span style={{ color: config.themeColor }}>{config.brandName.split(' ')[1] || ''}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:block text-xs font-mono text-gray-500 uppercase tracking-widest">System: Operational</span>
            <button 
              onClick={() => setIsModalOpen(true)}
              style={{ backgroundColor: config.themeColor }} 
              className="px-5 py-2 rounded font-bold text-brand-dark text-sm hover:brightness-110 transition shadow-[0_0_15px_rgba(72,187,120,0.3)]"
            >
              API Sync
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 min-h-screen flex flex-col justify-center items-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 py-1 px-3 rounded bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono font-bold tracking-widest uppercase mb-4">
            <Lock className="w-3 h-3" /> Protocol Active: {config.avatar}
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 text-glow">
            {config.heroH1.replace('[NAME]', userName)}
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            {config.subHeadline}
          </p>

          <div className="mt-12 bg-[#1e293b]/50 backdrop-blur-md border border-white/10 p-8 rounded-3xl box-glow inline-block">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <TrappedRing amount={25000} total={100000} />
              
              <div className="text-left space-y-6">
                <div>
                    <h3 className="text-gray-400 text-xs font-mono uppercase tracking-widest mb-1">Status</h3>
                    <div className="text-red-400 font-bold flex items-center gap-2"><div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" /> CAPITAL FROZEN IN RESERVE</div>
                </div>
                
                <button 
                  onClick={() => setIsModalOpen(true)}
                  style={{ backgroundColor: config.themeColor }} 
                  className="w-full md:w-auto px-8 py-4 rounded-xl font-black text-xl text-[#0b0f19] transition transform hover:scale-105 shadow-[0_0_20px_rgba(72,187,120,0.4)] flex items-center justify-center gap-2"
                >
                  <Zap className="w-5 h-5 fill-current" />
                  {config.ctaText.replace('[AMOUNT]', '25,000')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEAD CAPTURE MODAL */}
      <LeadCaptureModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        trappedAmount={25000} 
        brandContext={variant} 
      />
    </div>
  );
};

export default App;