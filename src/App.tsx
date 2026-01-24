import { useState } from 'react';
import { Target, Video, FileText, Copy, Zap, DollarSign, Clock, AlertTriangle, ShieldAlert } from 'lucide-react';
// @ts-expect-error: Logic relies on external file presence
import { TrappedRing } from './TrappedRing'; 
import brandData from './brandConfig.json'; 

// --- 1. STRICT TYPE DEFINITIONS ---
interface BrandConfig {
  brandName: string;
  themeColor: string;
  heroH1: string;
  subHeadline: string;
  ctaText: string;
  avatar: string;
}

interface ContentItem {
  hook?: string;
  script?: string;
  cta?: string;
  title?: string;
  angle?: string;
  outline?: string;
}

interface AvatarDef {
  id: string;
  name: string;
  role: string;
  pain: string;
  icon: React.ReactNode; 
  color: string;
  bg: string;
  border: string;
}

const App = () => {
  const [activeAvatar, setActiveAvatar] = useState('steve');
  const [activeFormat, setActiveFormat] = useState('video');
  const [urlParams] = useState(new URLSearchParams(window.location.search));

  // Routing Logic
  const mode = urlParams.get('mode') || 'public';
  const variant = urlParams.get('v') || 'onramp';
  const userName = urlParams.get('name') || 'Operator';
  
  // Safe Access with Fallback
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const rawData: any = brandData;
  const config: BrandConfig = rawData[variant] || rawData.onramp;

  // Internal Data
  const avatars: Record<string, AvatarDef> = {
    steve: { id: 'steve', name: 'Stockout Steve', role: 'The Wholesale Grinder', pain: 'FOMO & Opportunity Cost', icon: <DollarSign className="w-6 h-6" />, color: 'text-green-400', bg: 'bg-green-900/20', border: 'border-green-500/50' },
    annie: { id: 'annie', name: 'Arbitrage Annie', role: 'The Q4 Sprinter', pain: 'Cash Flow Freeze', icon: <Zap className="w-6 h-6" />, color: 'text-yellow-400', bg: 'bg-yellow-900/20', border: 'border-yellow-500/50' },
    larry: { id: 'larry', name: 'Logistic Larry', role: 'The Prep-Center Victim', pain: 'Operational Paralysis', icon: <Clock className="w-6 h-6" />, color: 'text-blue-400', bg: 'bg-blue-900/20', border: 'border-blue-500/50' }
  };

  const contentDatabase: Record<string, Record<string, ContentItem[]>> = {
    steve: { 
      video: [{ hook: "Stop letting Jeff Bezos earn interest on YOUR money.", script: "Amazon's new DD+7 policy means your cash is frozen for 14 days...", cta: "Link in bio." }], 
      blog: [{ title: "Bypass the 14-Day Pay Delay", angle: "SEO Hijack", outline: "1. The Policy..." }] 
    },
    annie: { video: [], blog: [] },
    larry: { video: [], blog: [] }
  };

  // --- RENDER LOGIC ---

  // MODE A: ADMIN DASHBOARD
  if (mode === 'admin') {
    const currentContent = contentDatabase[activeAvatar][activeFormat];

    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <header className="border-b border-slate-700 pb-6">
            <div className="flex items-center gap-3">
              <Target className="text-emerald-500 w-8 h-8" />
              <h1 className="text-3xl font-bold tracking-tighter text-white uppercase">Market Sniper Command</h1>
            </div>
          </header>

          {/* Avatar Selectors */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.values(avatars).map((avatar) => (
              <button key={avatar.id} onClick={() => setActiveAvatar(avatar.id)} className={`p-4 rounded-xl border-2 transition-all ${activeAvatar === avatar.id ? `${avatar.bg} ${avatar.border}` : 'bg-slate-800 border-slate-700'}`}>
                <div className={`flex items-center gap-3 mb-2 ${avatar.color}`}>{avatar.icon} <span className="font-bold uppercase tracking-wider text-sm">{avatar.name}</span></div>
                <div className="text-sm text-slate-400">Pain: {avatar.pain}</div>
              </button>
            ))}
          </div>

          {/* Format Selectors */}
          <div className="flex gap-4 border-b border-slate-700">
            <button onClick={() => setActiveFormat('video')} className={`flex items-center gap-2 px-4 py-3 border-b-2 ${activeFormat === 'video' ? 'border-emerald-500 text-emerald-400' : 'text-slate-400'}`}><Video className="w-5 h-5" /> Video Scripts</button>
            <button onClick={() => setActiveFormat('blog')} className={`flex items-center gap-2 px-4 py-3 border-b-2 ${activeFormat === 'blog' ? 'border-emerald-500 text-emerald-400' : 'text-slate-400'}`}><FileText className="w-5 h-5" /> Blog Ideas</button>
          </div>

          {/* Content Grid */}
          <div className="grid gap-6">
            {currentContent.map((item, index) => (
              <div key={index} className="bg-slate-800 border border-slate-700 rounded-lg p-6 group">
                <div className="flex justify-between mb-4">
                  <span className="text-emerald-400 text-xs font-bold uppercase">Option {index + 1}</span>
                  <button onClick={() => navigator.clipboard.writeText(JSON.stringify(item))} className="text-slate-500 hover:text-white"><Copy className="w-4 h-4" /></button>
                </div>
                {activeFormat === 'video' ? (
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold">"{item.hook}"</h3>
                    <p className="bg-slate-900/50 p-4 border-l-2 border-emerald-500 font-mono text-sm">{item.script}</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold">{item.title}</h3>
                    <div className="flex items-center gap-2 text-yellow-400 text-sm"><AlertTriangle className="w-4 h-4" /> Angle: {item.angle}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
          <footer className="text-center pt-8"><p className="text-slate-500 text-sm"><ShieldAlert className="w-4 h-4 inline mr-1" /> Operation Velocity Internal Use Only</p></footer>
        </div>
      </div>
    );
  }

  // MODE B: PUBLIC LANDING PAGE
  return (
    <div className="min-h-screen bg-[#0b0f19] text-white font-sans">
      <nav className="border-b border-white/10 p-6 flex justify-between items-center bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="text-2xl font-black uppercase tracking-tighter">
          {config.brandName.split(' ')[0]}<span style={{ color: config.themeColor }}>{config.brandName.split(' ')[1] || ''}</span>
        </div>
      </nav>

      <section className="pt-24 pb-32 px-4 text-center space-y-6">
        <span className="inline-block py-1 px-3 rounded bg-red-500/10 text-red-400 border border-red-500/20 text-xs font-mono font-bold tracking-widest uppercase">
          ⚠ Urgent: {config.avatar} Protocol Active
        </span>
        <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-none">{config.heroH1.replace('[NAME]', userName)}</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">{config.subHeadline}</p>
        <div className="flex flex-col items-center py-12">
          {/* Liquidity Ring */}
          <TrappedRing amount={25000} total={100000} />
          
          <button style={{ backgroundColor: config.themeColor }} className="mt-8 px-12 py-5 rounded-xl font-black text-2xl text-black transition transform hover:scale-105">
            {config.ctaText.replace('[AMOUNT]', '25,000')}
          </button>
        </div>
      </section>
    </div>
  );
};

export default App;