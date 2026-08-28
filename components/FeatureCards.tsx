import { Sparkles } from "lucide-react";

const FEATURES = [
  { name: "Current Position", desc: "Student, employee, or unemployed", engineered: false },
  { name: "Sleep Hours", desc: "Daily sleep duration category", engineered: false },
  { name: "Sleep Quality", desc: "Self-reported sleep quality rating", engineered: false },
  { name: "Nutrition", desc: "Daily dietary habit category", engineered: false },
  { name: "Sleep Score", desc: "Engineered from sleep hours & quality", engineered: true },
  { name: "Lifestyle Score", desc: "Weighted composite of all habit scores", engineered: true },
];

export default function FeatureCards() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">Features</p>
          <h2 className="text-3xl font-extrabold text-slate-800 mb-3">Model Features</h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            The model uses six features. Sleep Score and Lifestyle Score are automatically derived from your inputs — you do not need to enter them manually.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f) => (
            <div
              key={f.name}
              className={`rounded-2xl p-5 border transition-shadow hover:shadow-md ${
                f.engineered
                  ? "bg-gradient-to-br from-blue-50 to-teal-50 border-blue-100"
                  : "bg-white border-slate-100"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-bold text-slate-800 text-sm">{f.name}</h4>
                {f.engineered && (
                  <span className="flex items-center gap-1 text-[10px] font-semibold bg-blue-100 text-blue-700 rounded-full px-2 py-0.5 ml-2 whitespace-nowrap">
                    <Sparkles className="w-2.5 h-2.5" />
                    Engineered
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
