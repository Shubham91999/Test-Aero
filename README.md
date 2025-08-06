# AeroML - Truck Aerodynamic Drag Predictor

A full-stack web application for predicting aerodynamic drag (CdA) based on truck configuration using machine learning. The application consists of a FastAPI backend and React frontend with a modern, responsive UI.

## Features

- **Machine Learning Prediction**: Predicts aerodynamic drag coefficient (CdA) and drag coefficient (Cd) based on truck configuration
- **Comprehensive Form**: 23 different truck configuration parameters organized in logical sections
- **Real-time API**: FastAPI backend with automatic API documentation
- **Modern UI**: React frontend with Tailwind CSS for a beautiful, responsive design
- **Performance Analysis**: Categorizes predictions and provides recommendations
- **Error Handling**: Robust error handling and user feedback

## Project Structure

```
AeroML/
├── backend/                 # FastAPI backend
│   ├── main.py             # Main FastAPI application
│   └── requirements.txt    # Python dependencies
├── frontend/               # React frontend
│   ├── public/            # Static files
│   ├── src/               # React components
│   │   ├── components/    # React components
│   │   ├── App.js         # Main App component
│   │   ├── index.js       # React entry point
│   │   └── index.css      # Tailwind CSS styles
│   ├── package.json       # Node.js dependencies
│   ├── tailwind.config.js # Tailwind configuration
│   └── postcss.config.js  # PostCSS configuration
├── code.txt               # Original ML model code
├── flaskapp.txt          # Original Flask app code
└── README.md             # This file
```

## Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn

## Setup Instructions

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Place your ML model files in the backend directory
# - model.pkl (trained model)
# - encoders.pkl (feature encoders)

# Start the backend server
python main.py
```

The backend will be available at `http://localhost:8000`

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will be available at `http://localhost:3000`

## API Endpoints

### Health Check
- `GET /health` - Check API health and model status

### Features
- `GET /features` - Get available feature options for truck configuration

### Predictions
- `POST /predict` - Predict aerodynamic drag based on truck configuration

### Model Information
- `GET /model-info` - Get information about the loaded model

## Truck Configuration Parameters

The application accepts 23 different truck configuration parameters:

### Basic Configuration
- Tractor
- Sleeper Length
- Hood
- Bumper

### Aerodynamic Components
- Mirrors
- Fairings
- Side Extenders
- Air Dam
- Turning Vanes
- Tandem Fairings
- Lower Fairing Extenders

### Wheel & Tire Components
- Wheel Close-outs
- Wheel Covers
- Fender Flares

### Exhaust & Air Systems
- Side of Cab Exhaust
- Air Cleaner

### Lighting & Accessories
- Visor
- Hood Mirrors
- Cab Spot Lamps
- Upper Side Extender Lamps
- Lower Side Extender Lamps
- Beacon Lights
- Satellite Receiver

## Model Requirements

To use this application, you need to provide:

1. **model.pkl**: Your trained machine learning model (Random Forest, etc.)
2. **encoders.pkl**: Label encoders for categorical features

The model should:
- Accept 23 features as input
- Output CdA (Drag Coefficient × Area) values
- Be compatible with scikit-learn's predict method

## Performance Categories

The application categorizes predictions based on CdA values:

- **Excellent**: CdA < 4.0
- **Good**: CdA < 5.0
- **Average**: CdA < 6.0
- **Poor**: CdA ≥ 6.0

## Development

### Backend Development

```bash
cd backend
# Install development dependencies
pip install -r requirements.txt

# Run with auto-reload
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Development

```bash
cd frontend
npm install
npm start
```

## API Documentation

Once the backend is running, you can access the automatic API documentation at:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact:
- Email: support@aeroml.com
- GitHub: github.com/aeroml 