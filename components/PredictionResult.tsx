import { PredictionResponse, FocusLevel } from "@/types";
import { CheckCircle, AlertCircle, TrendingUp } from "lucide-react";

const LEVEL_CONFIG: Record<FocusLevel, { color: string; bg: string; border: string; badge: string }> = {
  "High Focus": { color: "text-teal-700",   bg: "bg-teal-50",   border: "border-teal-200",   badge: "bg-teal-100 text-teal-700"   },
  "Low Focus":  { color: "text-orange-700", bg: "bg-orange-50", border: "border-orange-200", badge: "bg-orange-100 text-orange-700" },
};

interface PredictionResultProps {
  result: PredictionResponse;
}

export default function PredictionResult({ result }: PredictionResultProps) {
  const cfg = LEVEL_CONFIG[result.prediction] ?? LEVEL_CONFIG["High Focus"];
  const pct = Math.round((result.probabilities[result.prediction] ?? 0) * 100);

  return (
    <div className={`rounded-2xl border-2 ${cfg.border} ${cfg.bg} overflow-hidden shadow-lg`}>
      <div className="px-5 py-4">
        <div className="flex items-start gap-3 mb-3">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${cfg.badge}`}>
            {result.prediction === "High Focus"
              ? <CheckCircle className="w-4 h-4" />
              : <AlertCircle className="w-4 h-4" />}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-0.5">Predicted Focus Level</p>
            <h3 className={`text-2xl font-extrabold uppercase tracking-wide ${cfg.color}`}>
              {result.prediction}
            </h3>
          </div>
        </div>

        <p className="text-sm text-slate-600 mb-3">
          Based on the lifestyle information provided.
        </p>

        <div className={`inline-flex items-center gap-2 rounded-xl px-3 py-1.5 ${cfg.badge}`}>
          <TrendingUp className="w-3.5 h-3.5" />
          <span className="text-xs font-semibold">
            Model-estimated probability: <strong>{pct}%</strong>
          </span>
        </div>

        <p className="mt-3 text-xs text-slate-500 leading-relaxed">
          This is a model-estimated result and is not a guaranteed or medical assessment.
        </p>
      </div>
    </div>
  );
}
