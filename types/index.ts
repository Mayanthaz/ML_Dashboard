export interface PredictionRequest {
  current_position: string;
  sleep_hours: string;
  sleep_quality: string;
  nutrition: string;
}

export interface ProbabilityData {
  "Very bad": number;
  Bad: number;
  Good: number;
  "Very good": number;
}

export interface PredictionResponse {
  prediction: "Very bad" | "Bad" | "Good" | "Very good";
  probabilities: ProbabilityData;
  sleep_score: number;
  lifestyle_score: number;
}

export type FocusLevel = "Very bad" | "Bad" | "Good" | "Very good";
