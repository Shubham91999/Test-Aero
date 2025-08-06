from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, Any, Optional
import numpy as np
import joblib
import os
from pathlib import Path

# Initialize FastAPI app
app = FastAPI(
    title="AeroML - Truck Aerodynamic Drag Predictor",
    description="API for predicting aerodynamic drag (CdA) based on truck configuration",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the model and encoders
try:
    model = joblib.load('model.pkl')
    encoders = joblib.load('encoders.pkl')
    FEATURES = [
        'tractor', 'sleeper length', 'hood', 'bumper', 'mirrors', 'fairings',
        'side extenders', 'side of cab exhaust', 'air cleaner', 'air dam',
        'turning vanes', 'wheel close-outs', 'wheel covers', 'tandem fairings',
        'lower fairing extenders', 'visor', 'hood mirrors', 'cab spot lamps',
        'upper side extender lamps', 'lower side extender lamps', 'beacon lights',
        'fender flares', 'satellite receiver'
    ]
    MODEL_LOADED = True
except FileNotFoundError:
    MODEL_LOADED = False
    print("Warning: Model files not found. Please ensure model.pkl and encoders.pkl are in the backend directory.")

class TruckConfiguration(BaseModel):
    tractor: str
    sleeper_length: str
    hood: str
    bumper: str
    mirrors: str
    fairings: str
    side_extenders: str
    side_of_cab_exhaust: str
    air_cleaner: str
    air_dam: str
    turning_vanes: str
    wheel_close_outs: str
    wheel_covers: str
    tandem_fairings: str
    lower_fairing_extenders: str
    visor: str
    hood_mirrors: str
    cab_spot_lamps: str
    upper_side_extender_lamps: str
    lower_side_extender_lamps: str
    beacon_lights: str
    fender_flares: str
    satellite_receiver: str

class PredictionResponse(BaseModel):
    cda_prediction: float
    cd_prediction: float
    confidence: Optional[float] = None
    message: str

def encode_features(features_dict: Dict[str, Any]) -> np.ndarray:
    """Encode categorical features using the trained encoders"""
    if not MODEL_LOADED:
        raise HTTPException(status_code=500, detail="Model not loaded")
    
    encoded = []
    feature_mapping = {
        'tractor': 'tractor',
        'sleeper_length': 'sleeper length',
        'hood': 'hood',
        'bumper': 'bumper',
        'mirrors': 'mirrors',
        'fairings': 'fairings',
        'side_extenders': 'side extenders',
        'side_of_cab_exhaust': 'side of cab exhaust',
        'air_cleaner': 'air cleaner',
        'air_dam': 'air dam',
        'turning_vanes': 'turning vanes',
        'wheel_close_outs': 'wheel close-outs',
        'wheel_covers': 'wheel covers',
        'tandem_fairings': 'tandem fairings',
        'lower_fairing_extenders': 'lower fairing extenders',
        'visor': 'visor',
        'hood_mirrors': 'hood mirrors',
        'cab_spot_lamps': 'cab spot lamps',
        'upper_side_extender_lamps': 'upper side extender lamps',
        'lower_side_extender_lamps': 'lower side extender lamps',
        'beacon_lights': 'beacon lights',
        'fender_flares': 'fender flares',
        'satellite_receiver': 'satellite receiver'
    }
    
    for feat in FEATURES:
        val = features_dict.get(feature_mapping.get(feat, feat), None)
        if val is None:
            encoded.append(-1)
        else:
            if isinstance(val, str):
                val = val.lower().strip()
            try:
                encoded_val = encoders[feat].transform([val])[0]
                encoded.append(encoded_val)
            except ValueError:
                # Handle unseen categories
                encoded.append(len(encoders[feat].classes_) + 1)
    
    return np.array(encoded).reshape(1, -1)

@app.get("/")
async def root():
    return {"message": "AeroML API - Truck Aerodynamic Drag Predictor"}

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "model_loaded": MODEL_LOADED,
        "features_count": len(FEATURES) if MODEL_LOADED else 0
    }

@app.get("/features")
async def get_features():
    """Get the list of features and their possible values"""
    if not MODEL_LOADED:
        raise HTTPException(status_code=500, detail="Model not loaded")
    
    feature_options = {}
    for feat in FEATURES:
        if feat in encoders:
            feature_options[feat] = encoders[feat].classes_.tolist()
    
    return {"features": feature_options}

@app.post("/predict", response_model=PredictionResponse)
async def predict_drag(truck_config: TruckConfiguration):
    """Predict aerodynamic drag based on truck configuration"""
    if not MODEL_LOADED:
        raise HTTPException(status_code=500, detail="Model not loaded")
    
    try:
        # Convert Pydantic model to dict
        config_dict = truck_config.dict()
        
        # Encode features
        encoded_features = encode_features(config_dict)
        
        # Make prediction
        prediction = model.predict(encoded_features)[0]
        
        # Calculate Cd (assuming area = 10.38 m² as in your original code)
        AREA = 10.38
        cd_prediction = prediction / AREA
        
        return PredictionResponse(
            cda_prediction=float(prediction),
            cd_prediction=float(cd_prediction),
            message="Prediction successful"
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

@app.get("/model-info")
async def get_model_info():
    """Get information about the loaded model"""
    if not MODEL_LOADED:
        raise HTTPException(status_code=500, detail="Model not loaded")
    
    return {
        "model_type": type(model).__name__,
        "features": FEATURES,
        "feature_count": len(FEATURES),
        "area_m2": 10.38
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000) 