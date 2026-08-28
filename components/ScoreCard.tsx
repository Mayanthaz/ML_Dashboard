interface ScoreCardProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  description?: string;
}

export default function ScoreCard({ label, value, icon, description }: ScoreCardProps) {
  const pct = Math.min(100, Math.max(0, Math.round(value)));
  const color = pct >= 70 ? "from-teal-400 to-green-400" : pct >= 50 ? "from-blue-400 to-teal-400" : "from-orange-400 to-red-400";

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-md p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
          {icon}
        </div>
        <div>
          <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">{label}</p>
          <p className="text-2xl font-extrabold text-slate-800 leading-none">
            {value.toFixed(1)}<span className="text-sm font-medium text-slate-400"> / 100</span>
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-700 ease-out`}
          style={{ width: `${pct}%` }}
        />
      </div>

      {description && <p className="text-xs text-slate-400 mt-2">{description}</p>}
    </div>
  );
}
