import { BarChart2, GitCompare, ArrowDown } from "lucide-react";

const MODELS = [
  { name: "Logistic Regression", note: "Selected model" },
  { name: "Random Forest Classifier", note: "Compared" },
  { name: "Gradient Boosting Classifier", note: "Compared" },
];

const PIPELINE = [
  "User Input",
  "Preprocessing",
  "Feature Engineering",
  "Saved ML Model",
  "Prediction",
];

export default function ModelInfo() {
  return (
    <section id="model" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">Technical Details</p>
          <h2 className="text-3xl font-extrabold text-slate-800 mb-3">Model Information</h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            Details about the machine learning model used for prediction.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Selected Model */}
          <div className="lg:col-span-2 bg-gradient-to-br from-blue-600 to-teal-500 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <BarChart2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-blue-100 text-xs font-semibold uppercase tracking-widest">Selected Model</p>
                <h3 className="text-xl font-extrabold">Logistic Regression</h3>
              </div>
            </div>
            <p className="text-blue-100 text-sm leading-relaxed mb-6">
              A multiclass classification approach used to predict focus level categories from lifestyle features. 
              Chosen based on cross-validation performance and interpretability.
            </p>
            <div className="border-t border-white/20 pt-4">
              <div className="flex items-center gap-2 mb-3">
                <GitCompare className="w-4 h-4 text-blue-200" />
                <p className="text-blue-100 text-xs font-semibold uppercase tracking-wider">Models Compared</p>
              </div>
              <div className="space-y-2">
                {MODELS.map((m) => (
                  <div key={m.name} className="flex items-center justify-between bg-white/10 rounded-xl px-4 py-2.5">
                    <span className="text-sm text-white font-medium">{m.name}</span>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      m.note === "Selected model" ? "bg-white text-blue-600" : "bg-white/20 text-blue-100"
                    }`}>{m.note}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Model Pipeline */}
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-5">Model Pipeline</p>
            <div className="space-y-1">
              {PIPELINE.map((step, i) => (
                <div key={step}>
                  <div className={`rounded-xl px-4 py-3 text-sm font-semibold text-center ${
                    step === "Saved ML Model"
                      ? "bg-gradient-to-r from-blue-600 to-teal-500 text-white shadow-md"
                      : "bg-white border border-slate-200 text-slate-700"
                  }`}>
                    {step}
                  </div>
                  {i < PIPELINE.length - 1 && (
                    <div className="flex justify-center py-1">
                      <ArrowDown className="w-4 h-4 text-slate-300" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
