// TrappedRing.tsx
export const TrappedRing = ({ amount, total }: { amount: number, total: number }) => {
  const percentage = Math.min((amount / total) * 100, 100);
  const strokeDasharray = `${percentage} 100`;

  return (
    <div className="relative flex items-center justify-center w-64 h-64">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
        <path
          className="stroke-gray-800"
          strokeWidth="3"
          fill="none"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        />
        <path
          className="stroke-brand-green transition-all duration-1000"
          strokeDasharray={strokeDasharray}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        />
      </svg>
      <div className="absolute text-center">
        <span className="block text-xs uppercase tracking-widest text-gray-400">Trapped</span>
        <span className="text-3xl font-extrabold text-white">${amount.toLocaleString()}</span>
      </div>
    </div>
  );
};