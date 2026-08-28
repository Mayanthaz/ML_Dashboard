import { Brain } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-teal-400 rounded-lg flex items-center justify-center">
              <Brain className="w-3.5 h-3.5 text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-white leading-none">Daily Focus Predictor</p>
              <p className="text-xs text-slate-500 leading-none mt-0.5">Machine Learning Coursework Project</p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs">
            <span>Logistic Regression Model</span>
            <span>•</span>
            <span>Sleep & Nutrition Features</span>
            <span>•</span>
            <span>Next.js + FastAPI</span>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-800 text-center">
          <p className="text-xs text-slate-600">
            This application is an academic project. Predictions are model estimates and should not be used as medical advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
