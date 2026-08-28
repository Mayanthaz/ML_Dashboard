# Daily Focus Predictor — ML Dashboard

A full-stack Machine Learning web application that predicts a user's **daily focus level** (High Focus / Low Focus) based on lifestyle inputs including sleep duration, sleep quality, nutrition, and current life position.

Built as a university Machine Learning coursework project.

---

## Project Architecture

```
ML_Dashboard/
├── frontend/           ← Next.js 14 dashboard (this repo)
│   ├── app/            ← App Router pages & API proxy
│   ├── components/     ← Reusable React components
│   ├── lib/api.ts      ← API client (calls Python backend)
│   ├── types/index.ts  ← TypeScript interfaces
│   └── backend/        ← Python FastAPI ML backend
│       ├── main.py         ← FastAPI app with /predict endpoint
│       ├── train_model.py  ← Model training script
│       ├── requirements.txt
│       └── models/         ← Saved .pkl model files (auto-generated)
```

**Tech Stack**

| Layer    | Technology                           |
|----------|--------------------------------------|
| Frontend | Next.js 14, TypeScript, Tailwind CSS |
| Backend  | Python, FastAPI, Uvicorn             |
| ML Model | scikit-learn — Logistic Regression   |
| Icons    | Lucide React                         |

---

## ML Model Summary

| Property       | Value                            |
|----------------|----------------------------------|
| Algorithm      | Logistic Regression              |
| Training data  | 5,000 synthetic samples          |
| Test accuracy  | **80.30%**                       |
| Classes        | High Focus / Low Focus           |
| Features       | 4 raw + 2 engineered             |

**Compared models:** Logistic Regression ✅ · Random Forest · Extra Trees

**Engineered features (auto-calculated by backend):**
- **Sleep Score** — derived from sleep hours and quality
- **Lifestyle Score** — weighted composite (Sleep 45% · Quality 35% · Nutrition 20%)

---

## Quick Start

### Prerequisites

- Node.js 18+
- Python 3.9+
- npm 9+

---

### 1 — Clone the repository

```bash
git clone https://github.com/Mayanthaz/ML_Dashboard.git
cd ML_Dashboard
```

---

### 2 — Start the Python backend

```bash
# Move into the backend folder
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Train the model (creates models/ folder with .pkl files)
python train_model.py

# Start the FastAPI server
python -m uvicorn main:app --port 8000 --reload
```

The API will be live at **http://localhost:8000**

> **Verify it works:**
> Open http://localhost:8000 — you should see:
> ```json
> {"message": "Daily Focus Predictor API", "status": "running", "version": "1.0.0"}
> ```

---

### 3 — Start the Next.js frontend

Open a **second terminal** and run:

```bash
# From the repo root
npm install

# Copy the environment variable file
copy .env.local.example .env.local

# Start the development server
npm run dev
```

The dashboard will be live at **http://localhost:3000**

---

### 4 — Use the dashboard

1. Open **http://localhost:3000**
2. Fill in the four lifestyle dropdowns:
   - Current Position
   - Sleep Hours
   - Sleep Quality
   - Nutrition
3. Click **"Predict Focus Level"**
4. The result card shows:
   - Predicted class (High Focus / Low Focus)
   - Model-estimated probability
   - Sleep Score & Lifestyle Score
   - Probability breakdown bar chart

---

## API Reference

### `POST /predict`

**Request body:**
```json
{
  "current_position": "University student",
  "sleep_hours": "7-8 hours",
  "sleep_quality": "Very good",
  "nutrition": "Good nutrition"
}
```

**Response:**
```json
{
  "prediction": "High Focus",
  "probabilities": {
    "High Focus": 0.9853,
    "Low Focus": 0.0147
  },
  "sleep_score": 90.0,
  "lifestyle_score": 89.75
}
```

### `GET /health`
Returns `{"status": "healthy"}` — use this to verify the backend is running.

---

## Valid Input Values

| Field              | Valid values                                                                 |
|--------------------|------------------------------------------------------------------------------|
| current_position   | `University student`, `School student`, `Employee`, `Unemployed`             |
| sleep_hours        | `Less than 5 hours`, `5-6 hours`, `6-7 hours`, `7-8 hours`, `More than 8 hours` |
| sleep_quality      | `Very bad`, `Bad`, `Good`, `Very good`                                       |
| nutrition          | `Junk food`, `Bad nutrition`, `Neutral nutrition`, `Good nutrition`, `Very good nutrition` |

---

## For Your Friend — Connecting a Custom Python Backend

If you have your own trained model (`.pkl` files from your notebook), replace the generated ones:

```bash
# In your Jupyter notebook, add this cell at the end:
import joblib, os
os.makedirs("backend/models", exist_ok=True)
joblib.dump(your_model,        "backend/models/focus_prediction_model.pkl")
joblib.dump(your_preprocessor, "backend/models/focus_preprocessor.pkl")
print("Saved!")
```

Then make sure your FastAPI `/predict` endpoint returns this exact JSON structure:

```json
{
  "prediction": "High Focus",
  "probabilities": { "High Focus": 0.85, "Low Focus": 0.15 },
  "sleep_score": 90.0,
  "lifestyle_score": 89.75
}
```

Enable CORS in your FastAPI app to allow the frontend to connect:

```python
from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## Environment Variables

| Variable               | Default                   | Description                         |
|------------------------|---------------------------|-------------------------------------|
| `NEXT_PUBLIC_API_URL`  | `http://localhost:8000`   | URL of the Python FastAPI backend   |

Copy `.env.local.example` to `.env.local` and update the URL if your backend runs on a different host/port.

---

## Production Build

```bash
# Build optimised frontend
npm run build

# Serve production build (after backend is running)
npm start
```

---

## Project Structure — Frontend Components

| Component           | Purpose                                    |
|---------------------|--------------------------------------------|
| `Header.tsx`        | Sticky top navigation bar                  |
| `PredictionForm.tsx`| 4-dropdown input form with validation      |
| `PredictionResult.tsx` | Prediction result card with colour coding |
| `ScoreCard.tsx`     | Sleep Score / Lifestyle Score cards        |
| `ProbabilityChart.tsx` | Horizontal bar chart of class probabilities |
| `HowItWorks.tsx`    | 4-step pipeline walkthrough                |
| `Footer.tsx`        | Page footer                                |

---

## Disclaimer

This application is an academic coursework project. Predictions are model estimates based on synthetic and survey data and **should not be used as medical advice**.

---

*Daily Focus Predictor · Machine Learning Coursework · Next.js + FastAPI*
