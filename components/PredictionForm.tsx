"use client";

import { useState } from "react";
import { Loader2, Zap, ChevronDown } from "lucide-react";
import { PredictionRequest, PredictionResponse } from "@/types";
import { predictFocus } from "@/lib/api";

const POSITIONS   = ["University student","School student","Employee","Unemployed"];
const SLEEP_HOURS = ["Less than 5 hours","5-6 hours","6-7 hours","7-8 hours","More than 8 hours"];
const SLEEP_QUALITY = ["Very bad","Bad","Good","Very good"];
const NUTRITION   = ["Junk food","Bad nutrition","Neutral nutrition","Good nutrition","Very good nutrition"];

interface SelectFieldProps {
  id: string; label: string; value: string;
  options: string[]; onChange: (v: string) => void;
  error?: string; placeholder?: string;
}

function SelectField({ id, label, value, options, onChange, error, placeholder }: SelectFieldProps) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-xs font-semibold text-slate-700">{label}</label>
      <div className="relative">
        <select
          id={id} value={value} onChange={(e) => onChange(e.target.value)}
          className={`w-full appearance-none bg-white border rounded-lg px-3 py-2 pr-8 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
            error ? "border-red-400" : "border-slate-200 hover:border-slate-300"
          }`}
        >
          <option value="">{placeholder || `Select ${label}`}</option>
          {options.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
        </select>
        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
      </div>
      {error && <p className="text-[11px] text-red-500">{error}</p>}
    </div>
  );
}

interface PredictionFormProps {
  onResult: (result: PredictionResponse | null) => void;
  onError:  (msg: string | null) => void;
  onLoading:(loading: boolean) => void;
}

export default function PredictionForm({ onResult, onError, onLoading }: PredictionFormProps) {
  const [form, setForm] = useState<PredictionRequest>({
    current_position: "", sleep_hours: "", sleep_quality: "", nutrition: "",
  });
  const [errors, setErrors] = useState<Partial<PredictionRequest>>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e: Partial<PredictionRequest> = {};
    if (!form.current_position) e.current_position = "Please select your current position.";
    if (!form.sleep_hours)      e.sleep_hours      = "Please select your sleep hours.";
    if (!form.sleep_quality)    e.sleep_quality    = "Please select your sleep quality.";
    if (!form.nutrition)        e.nutrition        = "Please select your nutrition habit.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true); onLoading(true); onResult(null); onError(null);
    try {
      const result = await predictFocus(form);
      onResult(result);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "An unexpected error occurred.";
      onError(
        msg.includes("fetch") || msg.includes("network") || msg.includes("unavailable") || msg.includes("timed out")
          ? "Prediction service is currently unavailable. Please try again."
          : msg
      );
    } finally {
      setLoading(false); onLoading(false);
    }
  };

  const set = (key: keyof PredictionRequest) => (val: string) => {
    setForm((p) => ({ ...p, [key]: val }));
    if (errors[key]) setErrors((p) => ({ ...p, [key]: undefined }));
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
      {/* Card Header */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-500 px-4 py-3">
        <h2 className="text-sm font-bold text-white">Daily Lifestyle Information</h2>
        <p className="text-blue-100 text-[11px] mt-0.5">Fill in all four fields to get your prediction</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="p-4 space-y-3">
        <SelectField id="position"      label="Current Position" value={form.current_position} options={POSITIONS}     onChange={set("current_position")} error={errors.current_position} placeholder="Select your position"  />
        <SelectField id="sleep_hours"   label="Sleep Hours"      value={form.sleep_hours}       options={SLEEP_HOURS}   onChange={set("sleep_hours")}      error={errors.sleep_hours}      placeholder="Select sleep duration" />
        <SelectField id="sleep_quality" label="Sleep Quality"    value={form.sleep_quality}     options={SLEEP_QUALITY} onChange={set("sleep_quality")}    error={errors.sleep_quality}    placeholder="Select sleep quality"  />
        <SelectField id="nutrition"     label="Nutrition"        value={form.nutrition}         options={NUTRITION}     onChange={set("nutrition")}        error={errors.nutrition}        placeholder="Select nutrition habit"/>

        <button
          type="submit" disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-2.5 px-5 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg text-sm mt-1"
        >
          {loading ? (<><Loader2 className="w-3.5 h-3.5 animate-spin" />Analyzing...</>) : (<><Zap className="w-3.5 h-3.5" />Predict Focus Level</>)}
        </button>
      </form>
    </div>
  );
}
