import { ProbabilityData, FocusLevel } from "@/types";

const COLORS: Record<FocusLevel, string> = {
  "Low Focus":  "bg-orange-400",
  "High Focus": "bg-teal-500",
};

const TEXT_COLORS: Record<FocusLevel, string> = {
  "Low Focus":  "text-orange-700",
  "High Focus": "text-teal-700",
};

const ORDER: FocusLevel[] = ["High Focus", "Low Focus"];

interface ProbabilityChartProps {
  probabilities: ProbabilityData;
  predicted: FocusLevel;
}

export default function ProbabilityChart({ probabilities, predicted }: ProbabilityChartProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-md p-5">
      <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">
        Probability Breakdown
      </h3>

      <div className="space-y-3">
        {ORDER.map((level) => {
          const raw = probabilities[level] ?? 0;
          const pct = Math.round(raw * 100);
          const isTop = level === predicted;

          return (
            <div key={level} className={`rounded-xl p-3 transition-all ${isTop ? "bg-slate-50 ring-1 ring-blue-200" : ""}`}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-semibold ${isTop ? TEXT_COLORS[level] : "text-slate-600"}`}>
                    {level}
                  </span>
                  {isTop && (
                    <span className="text-[10px] font-bold bg-blue-100 text-blue-700 rounded-full px-2 py-0.5 uppercase tracking-wide">
                      Predicted
                    </span>
                  )}
                </div>
                <span className={`text-sm font-bold ${isTop ? TEXT_COLORS[level] : "text-slate-500"}`}>
                  {pct}%
                </span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${COLORS[level]} transition-all duration-700`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
