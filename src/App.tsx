import { useState } from 'react';
import { Target, Video, FileText, Copy, Zap, DollarSign, Clock, AlertTriangle, ShieldAlert } from 'lucide-react';

const ContentGenerator = () => {
  const [activeAvatar, setActiveAvatar] = useState('steve');
  const [activeFormat, setActiveFormat] = useState('video');

  const avatars = {
    steve: {
      id: 'steve',
      name: 'Stockout Steve',
      role: 'The Wholesale Grinder',
      pain: 'FOMO & Opportunity Cost',
      trigger: 'Missed Wire Deadline',
      icon: <DollarSign className="w-6 h-6" />,
      color: 'text-green-400',
      bg: 'bg-green-900/20',
      border: 'border-green-500/50'
    },
    annie: {
      id: 'annie',
      name: 'Arbitrage Annie',
      role: 'The Q4 Sprinter',
      pain: 'Cash Flow Freeze',
      trigger: 'Seasonal Inventory Rush',
      icon: <Zap className="w-6 h-6" />,
      color: 'text-yellow-400',
      bg: 'bg-yellow-900/20',
      border: 'border-yellow-500/50'
    },
    larry: {
      id: 'larry',
      name: 'Logistic Larry',
      role: 'The Prep-Center Victim',
      pain: 'Operational Paralysis',
      trigger: '3PL Upfront Invoices',
      icon: <Clock className="w-6 h-6" />,
      color: 'text-blue-400',
      bg: 'bg-blue-900/20',
      border: 'border-blue-500/50'
    }
  };

  const contentDatabase = {
    steve: {
      video: [
        {
          hook: "Stop letting Jeff Bezos earn interest on YOUR money.",
          script: "Amazon's new DD+7 policy means your cash is frozen for 14 days. Meanwhile, that clearance lot at the supplier is gone in 4 hours. Here is exactly how to unlock your 'Deferred Transactions' balance today without a credit check.",
          cta: "Link in bio to bypass the 14-day wait."
        },
        {
          hook: "The most expensive inventory is the inventory you don't have.",
          script: "You're worried about a 2% fee? You just lost 25% margin because you missed the wire deadline for that Hasbro lot. Speed is the only asset you have left in 2026. Stop acting like a bank and start acting like a trader.",
          cta: "Get funded in 4 hours, not 4 weeks."
        },
        {
          hook: "Your supplier wants a wire by 5 PM. Amazon pays you next Friday. Who wins?",
          script: "Spoiler: Your competitor wins. If you're doing Wholesale FBA, you aren't in the storage business, you're in the velocity business. Here's how to turn your Amazon payout history into instant buying power.",
          cta: "Check your instant limit now."
        }
      ],
      blog: [
        {
          title: "Amazon DD+7 Reserve Policy Explained: How to Bypass the 14-Day Pay Delay",
          angle: "Educational hijack of a frustration keyword.",
          outline: "1. Explain the new policy (validate their anger).\n2. Show the math: $100k sales = $30k frozen.\n3. Introduce OnRamp not as a loan, but as an 'advance' on money already earned."
        },
        {
          title: "The 'Wire Deadline' Strategy: How to Secure Wholesale Lots When You're Cash Poor",
          angle: "Tactical advice for a specific crisis moment.",
          outline: "1. The pain of missing a deal.\n2. Why credit cards fail (limits, DTI).\n3. The 'Integration-Based' funding solution that works in hours."
        }
      ]
    },
    annie: {
      video: [
        {
          hook: "It’s October 15th. Do you have enough cash for Q4, or are you already maxed out?",
          script: "Traditional banks look at your tax returns from last year. We look at your sales from yesterday. If you're scanning clearance aisles and flipping toys, you need cash NOW, not next month. Don't let a slow bank kill your Q4.",
          cta: "See how much Q4 capital you can unlock."
        },
        {
          hook: "Don't sell loans. Sell Speed.",
          script: "I saw a toy trend on TikTok this morning. By noon, it was sold out everywhere. If you had the cash ready, you could have bought 50 units. If you didn't, you watched from the sidelines. Liquidity is your superpower.",
          cta: "Arm yourself for the next trend."
        },
        {
          hook: "Why your 'Credit Score' doesn't matter for Amazon Arbitrage.",
          script: "Banks care about FICO. We care about Velocity. If you can sell it, we can fund it. Stop stressing about your personal debt-to-income ratio and start focusing on your inventory turnover.",
          cta: "No hard credit checks. Apply in minutes."
        }
      ],
      blog: [
        {
          title: "Q4 Survival Guide: How to Double Your Inventory Without Maxing Your Credit Cards",
          angle: "Seasonal urgency + specific pain relief.",
          outline: "1. The Q4 'Cash Crunch' timeline.\n2. Why putting inventory on personal cards is risky.\n3. Case Study: How 'Annie' turned $5k into $50k using revenue-based advances."
        },
        {
          title: "Retail Arbitrage is Dead? Not If You Have Speed.",
          angle: "Contrarian take to stop the scroll.",
          outline: "1. Acknowledge the market is saturated.\n2. Pivot: The only advantage left is speed of capital.\n3. How to move faster than the competition using OnRamp."
        }
      ]
    },
    larry: {
      video: [
        {
          hook: "Amazon just killed FBA Prep. Now your 3PL wants $5,000 upfront.",
          script: "Used to be, Amazon took fees *after* you sold. Now, you pay prep fees *before* you ship. That's a massive cash flow gap. Here is how to bridge the 'Prep Center Gap' without draining your savings.",
          cta: "Fund your 3PL invoices today."
        },
        {
          hook: "Your inventory is being held hostage by a 3PL invoice.",
          script: "It's sitting on the dock. You can't sell it. You're paying storage fees. All because of a $2,000 bill. That's not just a fee; that's a business killer. Unlock your sales revenue to pay your logistics costs instantly.",
          cta: "Break the logistics deadlock."
        },
        {
          hook: "Logistics is the new marketing.",
          script: "In 2026, the winner isn't the best brand. It's the guy who stays in stock. Don't let a cash pinch cause a stockout that ruins your IPI score. Keep the goods moving.",
          cta: "Keep your supply chain liquid."
        }
      ],
      blog: [
        {
          title: "The End of Amazon FBA Prep: The Hidden Cash Flow Crisis of 2026",
          angle: "News-jacking a major industry change.",
          outline: "1. Detail the policy change (Jan 1, 2026).\n2. Calculate the new 'Upfront Cash' requirement.\n3. Present OnRamp as the 'Logistics Lubricant' to pay 3PLs."
        },
        {
          title: "Stockouts Kill Rankings: The Real Cost of 'Waiting for Payouts'",
          angle: "Fear-based educational content.",
          outline: "1. The Amazon algorithm punishment for stockouts.\n2. The cost of re-ranking.\n3. Why paying a 1% fee for cash is cheaper than losing your BSR (Best Seller Rank)."
        }
      ]
    }
  };

  const currentContent = contentDatabase[activeAvatar as keyof typeof contentDatabase][activeFormat as keyof typeof contentDatabase[keyof typeof contentDatabase]];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="border-b border-slate-700 pb-6">
          <div className="flex items-center gap-3 mb-2">
            <Target className="text-emerald-500 w-8 h-8" />
            <h1 className="text-3xl font-bold tracking-tighter text-white">
              MARKET SNIPER <span className="text-emerald-500">COMMAND CENTER</span>
            </h1>
          </div>
          <p className="text-slate-400 text-lg">
            Operation Velocity: <span className="text-white font-semibold">OnRamp Funds Content Generator</span>
          </p>
        </div>

        {/* Avatar Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.values(avatars).map((avatar) => (
            <button
              key={avatar.id}
              onClick={() => setActiveAvatar(avatar.id)}
              className={`relative p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                activeAvatar === avatar.id 
                  ? `${avatar.bg} ${avatar.border} ring-1 ring-offset-2 ring-offset-slate-900 ring-${avatar.color.split('-')[1]}-500` 
                  : 'bg-slate-800 border-slate-700 hover:border-slate-600'
              }`}
            >
              <div className={`flex items-center gap-3 mb-2 ${avatar.color}`}>
                {avatar.icon}
                <span className="font-bold uppercase tracking-wider text-sm">{avatar.name}</span>
              </div>
              <div className="text-xs text-slate-400 mb-1 font-mono uppercase">Target: {avatar.role}</div>
              <div className="text-sm font-medium text-slate-200">Pain: {avatar.pain}</div>
            </button>
          ))}
        </div>

        {/* Format Selection */}
        <div className="flex gap-4 border-b border-slate-700 pb-1">
          <button
            onClick={() => setActiveFormat('video')}
            className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors border-b-2 ${
              activeFormat === 'video'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Video className="w-5 h-5" />
            Video/Reels Scripts
          </button>
          <button
            onClick={() => setActiveFormat('blog')}
            className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors border-b-2 ${
              activeFormat === 'blog'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-5 h-5" />
            Blog/Article Ideas
          </button>
        </div>

        {/* Content Display */}
        <div className="grid gap-6">
          {currentContent.map((item, index) => (
            <div key={index} className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-emerald-500/30 transition-colors group">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  <span className="bg-slate-900 text-slate-400 text-xs font-mono py-1 px-2 rounded border border-slate-700">
                    OPTION {index + 1}
                  </span>
                  {activeFormat === 'video' ? (
                    <span className="text-emerald-400 text-xs font-bold uppercase tracking-wide">High Velocity Hook</span>
                  ) : (
                    <span className="text-emerald-400 text-xs font-bold uppercase tracking-wide">SEO Hijack Title</span>
                  )}
                </div>
                <button 
                  onClick={() => {
                    const videoItem = item as { hook: string; script: string; cta: string };
                    const blogItem = item as { title: string; angle: string; outline: string };
                    const text = activeFormat === 'video' 
                      ? `${videoItem.hook}\n\n${videoItem.script}\n\nCTA: ${videoItem.cta}`
                      : `${blogItem.title}\n\nAngle: ${blogItem.angle}\n\nOutline:\n${blogItem.outline}`;
                    navigator.clipboard.writeText(text);
                  }}
                  className="text-slate-500 hover:text-white transition-colors p-2 hover:bg-slate-700 rounded-md"
                  title="Copy to Clipboard"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>

              {activeFormat === 'video' ? (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2 leading-tight">"{(item as { hook: string }).hook}"</h3>
                    <p className="text-slate-400 text-sm italic">The "Stop the Scroll" moment.</p>
                  </div>
                  <div className="bg-slate-900/50 p-4 rounded border-l-2 border-emerald-500">
                    <p className="text-slate-300 leading-relaxed font-mono text-sm">{(item as { script: string }).script}</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-emerald-400 font-bold">
                    <span className="uppercase text-xs text-slate-500">CTA:</span>
                    {(item as { cta: string }).cta}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{(item as { title: string }).title}</h3>
                    <div className="flex items-center gap-2 text-sm text-yellow-400 mb-4">
                      <AlertTriangle className="w-4 h-4" />
                      <span>Angle: {(item as { angle: string }).angle}</span>
                    </div>
                  </div>
                  <div className="bg-slate-900/50 p-4 rounded border-l-2 border-blue-500">
                    <span className="uppercase text-xs text-slate-500 font-bold block mb-2">Content Outline:</span>
                    <pre className="text-slate-300 font-mono text-sm whitespace-pre-wrap font-sans">{(item as { outline: string }).outline}</pre>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center pt-8 pb-4 border-t border-slate-800">
           <p className="text-slate-500 text-sm">
             <ShieldAlert className="w-4 h-4 inline mr-1 align-text-bottom" />
             Market Sniper Intelligence // Confidential // For OnRamp Funds Internal Use Only
           </p>
        </div>

      </div>
    </div>
  );
};

export default ContentGenerator;