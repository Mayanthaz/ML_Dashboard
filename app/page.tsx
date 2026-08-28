"use client";

import { useState } from "react";
import { Moon, Apple, Brain, Target, AlertTriangle, Info } from "lucide-react";

import Header from "@/components/Header";
import PredictionForm from "@/components/PredictionForm";
import PredictionResult from "@/components/PredictionResult";
import ScoreCard from "@/components/ScoreCard";
import ProbabilityChart from "@/components/ProbabilityChart";
import HowItWorks from "@/components/HowItWorks";

import Footer from "@/components/Footer";
import { PredictionResponse } from "@/types";

export default function Home() {
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* ── ABOVE THE FOLD: everything fits in one viewport ── */}
      <section id="prediction" className="pt-16 bg-gradient-to-br from-slate-50 via-white to-blue-50 min-h-screen flex flex-col">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col flex-1">

          {/* Compact top banner */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="flex items-center gap-1.5 bg-blue-50 border border-blue-100 rounded-full px-2.5 py-0.5">
                  <Brain className="w-3 h-3 text-blue-600" />
                  <span className="text-[10px] font-semibold text-blue-700 uppercase tracking-wider">ML Coursework</span>
                </div>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                Daily{" "}
                <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                  Focus Predictor
                </span>
              </h1>
              <p className="text-slate-500 text-xs mt-0.5 max-w-md">
                Enter your lifestyle information — our trained ML model estimates your daily focus level instantly.
              </p>
            </div>

            {/* Mini pipeline icons */}
            <div className="hidden md:flex items-center gap-1.5 shrink-0">
              {[
                { icon: Moon,   label: "Sleep",     color: "from-blue-500 to-blue-600" },
                { icon: Apple,  label: "Nutrition",  color: "from-teal-500 to-teal-600" },
                { icon: Brain,  label: "Model",      color: "from-violet-500 to-violet-600" },
                { icon: Target, label: "Focus",      color: "from-green-500 to-green-600" },
              ].map((item, i) => (
                <div key={item.label} className="flex items-center gap-1.5">
                  <div className="flex flex-col items-center gap-0.5">
                    <div className={`w-8 h-8 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center shadow-sm`}>
                      <item.icon className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-[8px] text-slate-400 font-medium">{item.label}</span>
                  </div>
                  {i < 3 && <span className="text-slate-300 text-sm mb-3">→</span>}
                </div>
              ))}
            </div>
          </div>

          {/* ── Two-column: Form left, Results right ── */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 flex-1">
            {/* Form */}
            <div className="lg:col-span-2">
              <PredictionForm
                onResult={setResult}
                onError={setError}
                onLoading={setLoading}
              />
            </div>

            {/* Results */}
            <div className="lg:col-span-3 space-y-3">
              {/* Loading */}
              {loading && (
                <div className="bg-white rounded-2xl border border-slate-100 shadow-lg p-8 flex flex-col items-center justify-center gap-3 h-full">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin" />
                    <Brain className="absolute inset-0 m-auto w-4 h-4 text-blue-600" />
                  </div>
                  <p className="text-slate-600 font-medium text-sm">Running prediction model…</p>
                </div>
              )}

              {/* Error */}
              {!loading && error && (
                <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex gap-3 items-start">
                  <div className="w-8 h-8 bg-red-100 rounded-xl flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-red-800 text-sm mb-0.5">Prediction Failed</p>
                    <p className="text-xs text-red-600">{error}</p>
                  </div>
                </div>
              )}

              {/* Results */}
              {!loading && result && (
                <>
                  <PredictionResult result={result} />
                  <div className="grid grid-cols-2 gap-3">
                    <ScoreCard label="Sleep Score"     value={result.sleep_score}     icon={<Moon className="w-4 h-4" />} description="From sleep hours & quality" />
                    <ScoreCard label="Lifestyle Score" value={result.lifestyle_score} icon={<Target className="w-4 h-4" />} description="Weighted composite score" />
                  </div>
                  <ProbabilityChart probabilities={result.probabilities} predicted={result.prediction} />
                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3.5 flex gap-2.5">
                    <div className="w-7 h-7 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                      <Info className="w-3.5 h-3.5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-800 mb-0.5">
                        Predicted focus level: <span className="text-blue-600">{result.prediction}</span>
                      </p>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        Based on sleep duration, quality, nutrition and current position. Model estimate — not medical advice.
                      </p>
                    </div>
                  </div>
                </>
              )}

              {/* Empty state */}
              {!loading && !result && !error && (
                <div className="bg-white border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center gap-3 text-center h-full min-h-[280px]">
                  <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center">
                    <Brain className="w-6 h-6 text-slate-300" />
                  </div>
                  <p className="font-semibold text-slate-400 text-sm">Your results will appear here</p>
                  <p className="text-xs text-slate-300 max-w-xs px-4">
                    Fill in the form and click <strong>"Predict Focus Level"</strong> to get your prediction.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <HowItWorks />
      <Footer />
    </div>
  );
}

