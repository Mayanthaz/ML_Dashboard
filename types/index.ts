export interface PredictionRequest {
  current_position: string;
  sleep_hours: string;
  sleep_quality: string;
  nutrition: string;
}

export interface ProbabilityData {
  "High Focus": number;
  "Low Focus": number;
}

export interface PredictionResponse {
  prediction: "High Focus" | "Low Focus";
  probabilities: ProbabilityData;
  sleep_score: number;
  lifestyle_score: number;
}

export type FocusLevel = "High Focus" | "Low Focus";
