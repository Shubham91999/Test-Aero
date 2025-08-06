"""
Sample script to create test model files for AeroML.
This creates a simple Random Forest model for demonstration purposes.
"""

import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import LabelEncoder
import joblib

def create_sample_model():
    """Create sample model and encoders for testing"""
    
    # Sample feature names (matching the application)
    features = [
        'tractor', 'sleeper length', 'hood', 'bumper', 'mirrors', 'fairings',
        'side extenders', 'side of cab exhaust', 'air cleaner', 'air dam',
        'turning vanes', 'wheel close-outs', 'wheel covers', 'tandem fairings',
        'lower fairing extenders', 'visor', 'hood mirrors', 'cab spot lamps',
        'upper side extender lamps', 'lower side extender lamps', 'beacon lights',
        'fender flares', 'satellite receiver'
    ]
    
    # Generate sample training data
    np.random.seed(42)
    n_samples = 1000
    
    # Create sample data with realistic values
    data = {}
    for feature in features:
        if feature == 'tractor':
            data[feature] = np.random.choice(['T680', 'T880', 'T800'], n_samples)
        elif feature == 'sleeper length':
            data[feature] = np.random.choice(['48 in', '60 in', '72 in', '76 in'], n_samples)
        elif feature == 'hood':
            data[feature] = np.random.choice(['Short', 'Medium', 'Long'], n_samples)
        elif feature == 'bumper':
            data[feature] = np.random.choice(['Standard', 'Aero', 'Semi-Aero'], n_samples)
        elif feature == 'mirrors':
            data[feature] = np.random.choice(['Standard', 'Aero', 'Heated'], n_samples)
        elif feature == 'fairings':
            data[feature] = np.random.choice(['None', 'Partial', 'Full', 'Full Aero'], n_samples)
        elif feature == 'side extenders':
            data[feature] = np.random.choice(['None', '12 in', '19 in', '24 in'], n_samples)
        elif feature == 'side of cab exhaust':
            data[feature] = np.random.choice(['None', 'Standard', 'Aero'], n_samples)
        elif feature == 'air cleaner':
            data[feature] = np.random.choice(['None', 'Standard', 'High Flow'], n_samples)
        elif feature in ['air dam', 'turning vanes', 'wheel close-outs', 'wheel covers', 
                        'tandem fairings', 'lower fairing extenders', 'visor', 
                        'hood mirrors', 'cab spot lamps', 'upper side extender lamps',
                        'lower side extender lamps', 'beacon lights', 'fender flares',
                        'satellite receiver']:
            data[feature] = np.random.choice(['Y', 'N'], n_samples)
    
    # Create DataFrame
    df = pd.DataFrame(data)
    
    # Generate realistic CdA values based on features
    # Lower CdA for better aerodynamic configurations
    base_cda = 5.0
    
    # Adjust based on fairings
    fairing_adjustment = np.where(df['fairings'] == 'Full Aero', -0.8,
                        np.where(df['fairings'] == 'Full', -0.5,
                        np.where(df['fairings'] == 'Partial', -0.2, 0.0)))
    
    # Adjust based on side extenders
    extender_adjustment = np.where(df['side extenders'] == '24 in', -0.4,
                         np.where(df['side extenders'] == '19 in', -0.3,
                         np.where(df['side extenders'] == '12 in', -0.1, 0.0)))
    
    # Adjust based on mirrors
    mirror_adjustment = np.where(df['mirrors'] == 'Aero', -0.2, 0.0)
    
    # Adjust based on wheel covers
    wheel_adjustment = np.where(df['wheel covers'] == 'Y', -0.3, 0.0)
    
    # Add some random variation
    noise = np.random.normal(0, 0.2, n_samples)
    
    # Calculate final CdA
    cda = base_cda + fairing_adjustment + extender_adjustment + mirror_adjustment + wheel_adjustment + noise
    
    # Ensure CdA is positive
    cda = np.maximum(cda, 2.0)
    
    # Create encoders
    encoders = {}
    for feature in features:
        le = LabelEncoder()
        le.fit(df[feature].astype(str))
        encoders[feature] = le
    
    # Encode features for training
    X_encoded = np.zeros((n_samples, len(features)))
    for i, feature in enumerate(features):
        X_encoded[:, i] = encoders[feature].transform(df[feature].astype(str))
    
    # Train a simple Random Forest model
    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(X_encoded, cda)
    
    # Save model and encoders
    joblib.dump(model, 'model.pkl')
    joblib.dump(encoders, 'encoders.pkl')
    
    print("✅ Sample model and encoders created successfully!")
    print(f"📊 Model trained on {n_samples} samples")
    print(f"🎯 Features: {len(features)}")
    print(f"📈 CdA range: {cda.min():.2f} - {cda.max():.2f} m²")
    print("💾 Files saved: model.pkl, encoders.pkl")

if __name__ == "__main__":
    create_sample_model() 