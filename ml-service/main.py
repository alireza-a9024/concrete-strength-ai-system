from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import pandas as pd

app = FastAPI(title="Concrete Strength ML API")

# Load models on startup
try:
    rf_model = joblib.load('models/random_forest_model.pkl')
    scaler = joblib.load('models/standard_scaler.pkl')
except Exception as e:
    print(f"Error loading models: {e}")

# Define the expected JSON payload
class ConcreteMix(BaseModel):
    cement: float
    slag: float
    flyash: float
    water: float
    superplasticizer: float
    coarseaggregate: float
    fineaggregate: float
    age: int

@app.post("/predict")
def predict(mix: ConcreteMix):
    try:
        # Convert JSON to DataFrame
        input_data = pd.DataFrame([mix.dict()])
        
        # Scale features
        scaled_data = pd.DataFrame(scaler.transform(input_data), columns=input_data.columns)
        
        # Predict
        prediction = rf_model.predict(scaled_data)[0]
        
        return {
            "status": "success",
            "predicted_csMPa": round(prediction, 2)
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/health")
def health_check():
    return {"status": "ML Service is running"}