import { useState } from 'react';
import { X, Lock, Zap, CheckCircle, Loader2 } from 'lucide-react';

interface LeadCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  trappedAmount: number;
  brandContext: string; // e.g., "OnRamp" or "Fee Sniper"
}

export const LeadCaptureModal = ({ isOpen, onClose, trappedAmount, brandContext }: LeadCaptureModalProps) => {
  const [email, setEmail] = useState('');
  const [storeName, setStoreName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // 1. FASTEST DATABASE INTEGRATION: WEBHOOK URL
  // Replace this with your Make.com or Zapier Webhook URL later
  const WEBHOOK_URL = 'YOUR_MAKE_OR_ZAPIER_WEBHOOK_URL_HERE';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send data to automation tool
      await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          storeName,
          trappedAmount,
          brandContext,
          timestamp: new Date().toISOString(),
          source: window.location.href
        }),
      });

      // Simulate success for UX (in case webhook is void)
      setTimeout(() => {
        setIsSuccess(true);
        setIsSubmitting(false);
      }, 1000);

    } catch (error) {
      console.error('Submission failed', error);
      // Fallback success for demo purposes if no webhook is set
      setIsSuccess(true);
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative bg-[#0b0f19] border border-gray-700 w-full max-w-md rounded-2xl shadow-[0_0_50px_rgba(72,187,120,0.1)] overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-[#1e293b]/50">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-500" />
            <span className="text-sm font-mono uppercase tracking-widest text-gray-400">Secure Protocol</span>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-8">
          {isSuccess ? (
            <div className="text-center py-8 animate-in fade-in zoom-in duration-300">
              <div className="mx-auto w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-emerald-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Capital Unlocked</h3>
              <p className="text-gray-400">
                Agent dispatching to <strong>{email}</strong>.<br/>
                Prepare your store for API Sync.
              </p>
              <button 
                onClick={onClose}
                className="mt-6 w-full py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg font-bold transition-colors"
              >
                Close Protocol
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-white mb-1">Final Step</h2>
                <p className="text-gray-400 text-sm">
                  Where should we send the unlock key for <span className="text-emerald-400 font-bold">${trappedAmount.toLocaleString()}</span>?
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-gray-500 mb-2">Store Name (Amazon/Shopify)</label>
                  <input
                    type="text"
                    required
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                    placeholder="e.g. Velocity Traders LLC"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-gray-500 mb-2">Authorized Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                    placeholder="name@velocitytraders.com"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-[#0b0f19] font-black text-lg rounded-xl shadow-lg transition-all transform active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    SYNCING...
                  </>
                ) : (
                  <>
                    INITIALIZE TRANSFER <Zap className="w-5 h-5 fill-current" />
                  </>
                )}
              </button>
              
              <p className="text-xs text-center text-gray-600">
                By clicking, you agree to the <a href="#" className="underline hover:text-gray-400">Velocity Terms</a>.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};