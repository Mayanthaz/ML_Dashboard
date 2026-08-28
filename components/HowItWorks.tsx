import { ClipboardList, Settings, Brain, Target, ArrowDown } from "lucide-react";

const STEPS = [
  {
    icon: ClipboardList,
    title: "Lifestyle Input",
    description: "You provide your current position, sleep hours, sleep quality, and nutrition habits.",
    step: 1,
  },
  {
    icon: Settings,
    title: "Preprocessing",
    description: "The backend encodes your inputs and engineers Sleep Score and Lifestyle Score features.",
    step: 2,
  },
  {
    icon: Brain,
    title: "Machine Learning Model",
    description: "A trained Logistic Regression model processes the features and generates class probabilities.",
    step: 3,
  },
  {
    icon: Target,
    title: "Focus Prediction",
    description: "The model returns a predicted focus level and confidence probabilities displayed on this dashboard.",
    step: 4,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">Process</p>
          <h2 className="text-3xl font-extrabold text-slate-800 mb-3">How It Works</h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            A four-step pipeline from lifestyle input to focus level prediction.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-stretch gap-0 md:gap-0">
          {STEPS.map((step, i) => (
            <div key={step.step} className="flex flex-col md:flex-row items-center flex-1">
              {/* Card */}
              <div className="flex-1 w-full">
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 h-full flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-teal-500 rounded-2xl flex items-center justify-center mb-4 shadow-md">
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">
                    Step {step.step}
                  </div>
                  <h3 className="font-bold text-slate-800 mb-2">{step.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{step.description}</p>
                </div>
              </div>

              {/* Arrow between cards */}
              {i < STEPS.length - 1 && (
                <div className="flex items-center justify-center py-2 md:py-0 md:px-2 shrink-0">
                  <ArrowDown className="w-5 h-5 text-slate-300 md:rotate-[-90deg]" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
