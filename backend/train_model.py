"""
train_model.py
Run this script once to train the model and save the .pkl files.
Usage: python train_model.py
"""

import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier, ExtraTreesClassifier
from sklearn.metrics import accuracy_score, classification_report
import joblib
import os

print("=" * 60)
print("  Daily Focus Predictor - Model Training Script")
print("=" * 60)

# ─────────────────────────────────────────────
# 1. Generate synthetic training dataset
# ─────────────────────────────────────────────
np.random.seed(42)
n = 5000

sleep_score_map = {
    "Less than 5 hours": 20,
    "5-6 hours": 45,
    "6-7 hours": 70,
    "7-8 hours": 90,
    "More than 8 hours": 80,
}

quality_score_map = {
    "Very bad": 20,
    "Bad": 40,
    "Good": 75,
    "Very good": 95,
}

nutrition_score_map = {
    "Junk food": 20,
    "Bad nutrition": 40,
    "Neutral nutrition": 60,
    "Good nutrition": 80,
    "Very good nutrition": 95,
}

synthetic_model = pd.DataFrame({
    "Current_Position": np.random.choice(
        ["School student", "University student", "Employee", "Unemployed"],
        size=n, p=[0.24, 0.26, 0.25, 0.25]
    ),
    "Sleep_Hours": np.random.choice(
        ["Less than 5 hours", "5-6 hours", "6-7 hours", "7-8 hours", "More than 8 hours"],
        size=n, p=[0.20, 0.21, 0.22, 0.20, 0.17]
    ),
    "Sleep_Quality": np.random.choice(
        ["Very bad", "Bad", "Good", "Very good"],
        size=n, p=[0.25, 0.25, 0.25, 0.25]
    ),
    "Nutrition": np.random.choice(
        ["Junk food", "Bad nutrition", "Neutral nutrition", "Good nutrition", "Very good nutrition"],
        size=n, p=[0.20, 0.18, 0.20, 0.22, 0.20]
    ),
})

# Feature engineering
synthetic_model["Sleep_Score"] = synthetic_model["Sleep_Hours"].map(sleep_score_map)
synthetic_model["Sleep_Quality_Score"] = synthetic_model["Sleep_Quality"].map(quality_score_map)
synthetic_model["Nutrition_Score"] = synthetic_model["Nutrition"].map(nutrition_score_map)

synthetic_model["Lifestyle_Score"] = (
    synthetic_model["Sleep_Score"] * 0.45
    + synthetic_model["Sleep_Quality_Score"] * 0.35
    + synthetic_model["Nutrition_Score"] * 0.20
)

noise = np.random.normal(0, 12, n)
final_score = synthetic_model["Lifestyle_Score"] + noise
synthetic_model["Focus_Binary"] = np.where(final_score >= 60, "High Focus", "Low Focus")

print(f"\nDataset created: {synthetic_model.shape}")
print(synthetic_model["Focus_Binary"].value_counts())

# ─────────────────────────────────────────────
# 2. Features, target, split
# ─────────────────────────────────────────────
features = ["Current_Position", "Sleep_Hours", "Sleep_Quality", "Nutrition"]
X = synthetic_model[features].copy()
y = synthetic_model["Focus_Binary"].copy()

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.20, random_state=42, stratify=y
)

# ─────────────────────────────────────────────
# 3. Preprocessor (OneHotEncoder for all 4)
# ─────────────────────────────────────────────
preprocessor = ColumnTransformer(
    transformers=[
        ("cat", OneHotEncoder(handle_unknown="ignore"), features)
    ]
)

X_train_encoded = preprocessor.fit_transform(X_train)
X_test_encoded = preprocessor.transform(X_test)

print(f"\nEncoded training shape: {X_train_encoded.shape}")
print(f"Encoded testing  shape: {X_test_encoded.shape}")

# ─────────────────────────────────────────────
# 4. Train and compare 3 models
# ─────────────────────────────────────────────
lr = LogisticRegression(max_iter=2000, random_state=42)
rf = RandomForestClassifier(n_estimators=200, random_state=42)
et = ExtraTreesClassifier(n_estimators=200, random_state=42)

lr.fit(X_train_encoded, y_train)
rf.fit(X_train_encoded, y_train)
et.fit(X_train_encoded, y_train)

lr_acc = accuracy_score(y_test, lr.predict(X_test_encoded)) * 100
rf_acc = accuracy_score(y_test, rf.predict(X_test_encoded)) * 100
et_acc = accuracy_score(y_test, et.predict(X_test_encoded)) * 100

print("\n" + "=" * 40)
print("  Model Comparison")
print("=" * 40)
print(f"  Logistic Regression : {lr_acc:.2f}%")
print(f"  Random Forest       : {rf_acc:.2f}%")
print(f"  Extra Trees         : {et_acc:.2f}%")
print("=" * 40)

# ─────────────────────────────────────────────
# 5. Final model = Logistic Regression
# ─────────────────────────────────────────────
final_model = LogisticRegression(max_iter=2000, random_state=42)
final_model.fit(X_train_encoded, y_train)

y_pred_final = final_model.predict(X_test_encoded)
final_accuracy = accuracy_score(y_test, y_pred_final) * 100

print(f"\nFinal Model Accuracy: {final_accuracy:.2f}%")
print("\nClassification Report:")
print(classification_report(y_test, y_pred_final))

# ─────────────────────────────────────────────
# 6. Save model and preprocessor
# ─────────────────────────────────────────────
os.makedirs("models", exist_ok=True)
joblib.dump(final_model, "models/focus_prediction_model.pkl")
joblib.dump(preprocessor, "models/focus_preprocessor.pkl")

# Also save score maps for use in FastAPI
import json
score_maps = {
    "sleep_score_map": sleep_score_map,
    "quality_score_map": quality_score_map,
    "nutrition_score_map": nutrition_score_map,
}
with open("models/score_maps.json", "w") as f:
    json.dump(score_maps, f, indent=2)

print("\nSaved:")
print("  models/focus_prediction_model.pkl")
print("  models/focus_preprocessor.pkl")
print("  models/score_maps.json")
print("\nDone! You can now run: python main.py")
