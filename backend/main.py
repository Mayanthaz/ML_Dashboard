"""
main.py  -  FastAPI backend for Daily Focus Predictor
Run:  uvicorn main:app --reload --port 8000
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, validator
import joblib
import json
import numpy as np
import pandas as pd
import os

# ─────────────────────────────────────────────
# App setup
# ─────────────────────────────────────────────
app = FastAPI(
    title="Daily Focus Predictor API",
    description="ML backend for predicting focus level from lifestyle inputs.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─────────────────────────────────────────────
# Load model artefacts at startup
# ─────────────────────────────────────────────
MODELS_DIR = os.path.join(os.path.dirname(__file__), "models")

try:
    model = joblib.load(os.path.join(MODELS_DIR, "focus_prediction_model.pkl"))
    preprocessor = joblib.load(os.path.join(MODELS_DIR, "focus_preprocessor.pkl"))
    with open(os.path.join(MODELS_DIR, "score_maps.json")) as f:
        score_maps = json.load(f)
    print("Model and preprocessor loaded successfully.")
except FileNotFoundError:
    raise RuntimeError(
        "Model files not found. Please run 'python train_model.py' first."
    )

SLEEP_SCORE_MAP = score_maps["sleep_score_map"]
QUALITY_SCORE_MAP = score_maps["quality_score_map"]
NUTRITION_SCORE_MAP = score_maps["nutrition_score_map"]

# Valid options
VALID_POSITIONS = {"University student", "School student", "Employee", "Unemployed"}
VALID_SLEEP_HOURS = {"Less than 5 hours", "5-6 hours", "6-7 hours", "7-8 hours", "More than 8 hours"}
VALID_SLEEP_QUALITY = {"Very bad", "Bad", "Good", "Very good"}
VALID_NUTRITION = {"Junk food", "Bad nutrition", "Neutral nutrition", "Good nutrition", "Very good nutrition"}

# ─────────────────────────────────────────────
# Request / Response schemas
# ─────────────────────────────────────────────
class PredictRequest(BaseModel):
    current_position: str
    sleep_hours: str
    sleep_quality: str
    nutrition: str

    @validator("current_position")
    def validate_position(cls, v):
        if v not in VALID_POSITIONS:
            raise ValueError(f"Invalid current_position: '{v}'")
        return v

    @validator("sleep_hours")
    def validate_sleep_hours(cls, v):
        if v not in VALID_SLEEP_HOURS:
            raise ValueError(f"Invalid sleep_hours: '{v}'")
        return v

    @validator("sleep_quality")
    def validate_sleep_quality(cls, v):
        if v not in VALID_SLEEP_QUALITY:
            raise ValueError(f"Invalid sleep_quality: '{v}'")
        return v

    @validator("nutrition")
    def validate_nutrition(cls, v):
        if v not in VALID_NUTRITION:
            raise ValueError(f"Invalid nutrition: '{v}'")
        return v


class PredictResponse(BaseModel):
    prediction: str
    probabilities: dict
    sleep_score: float
    lifestyle_score: float

# ─────────────────────────────────────────────
# Helper: compute engineered scores
# ─────────────────────────────────────────────
def compute_scores(sleep_hours: str, sleep_quality: str, nutrition: str):
    sleep_score = SLEEP_SCORE_MAP.get(sleep_hours, 50)
    quality_score = QUALITY_SCORE_MAP.get(sleep_quality, 50)
    nutrition_score = NUTRITION_SCORE_MAP.get(nutrition, 50)
    lifestyle_score = (
        sleep_score * 0.45
        + quality_score * 0.35
        + nutrition_score * 0.20
    )
    return round(sleep_score, 2), round(lifestyle_score, 2)

# ─────────────────────────────────────────────
# Routes
# ─────────────────────────────────────────────
@app.get("/")
def root():
    return {
        "message": "Daily Focus Predictor API",
        "status": "running",
        "version": "1.0.0",
    }

@app.get("/health")
def health():
    return {"status": "healthy"}

@app.post("/predict", response_model=PredictResponse)
def predict(request: PredictRequest):
    try:
        # Build input DataFrame (matches training features exactly)
        input_df = pd.DataFrame([{
            "Current_Position": request.current_position,
            "Sleep_Hours": request.sleep_hours,
            "Sleep_Quality": request.sleep_quality,
            "Nutrition": request.nutrition,
        }])

        # Preprocess
        encoded = preprocessor.transform(input_df)

        # Predict
        prediction = model.predict(encoded)[0]
        proba = model.predict_proba(encoded)[0]
        classes = model.classes_

        probabilities = {cls: round(float(p), 4) for cls, p in zip(classes, proba)}

        # Compute engineered scores
        sleep_score, lifestyle_score = compute_scores(
            request.sleep_hours, request.sleep_quality, request.nutrition
        )

        return PredictResponse(
            prediction=prediction,
            probabilities=probabilities,
            sleep_score=sleep_score,
            lifestyle_score=lifestyle_score,
        )

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
