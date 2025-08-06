# Quick Start Guide - AeroML

Get your truck aerodynamic drag prediction application running in minutes!

## Prerequisites

- **Python 3.8+** - [Download here](https://www.python.org/downloads/)
- **Node.js 16+** - [Download here](https://nodejs.org/)
- **Your ML model files**: `model.pkl` and `encoders.pkl`

## 🚀 Quick Setup (5 minutes)

### 1. Setup Backend
```bash
# Make scripts executable (if not already)
chmod +x setup_backend.sh start_backend.sh

# Setup backend
./setup_backend.sh

# Place your model files in the backend directory
cp /path/to/your/model.pkl backend/
cp /path/to/your/encoders.pkl backend/
```

### 2. Setup Frontend
```bash
# Make scripts executable (if not already)
chmod +x setup_frontend.sh start_frontend.sh

# Setup frontend
./setup_frontend.sh
```

### 3. Start the Application

**Terminal 1 - Start Backend:**
```bash
./start_backend.sh
```

**Terminal 2 - Start Frontend:**
```bash
./start_frontend.sh
```

### 4. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

## 📋 What You'll See

1. **Modern Web Interface** with truck configuration form
2. **23 Configuration Parameters** organized in logical sections
3. **Real-time Predictions** with performance categorization
4. **Beautiful Visualizations** of aerodynamic drag results
5. **Performance Recommendations** based on predictions

## 🔧 Troubleshooting

### Backend Issues
- **"Model not loaded"**: Ensure `model.pkl` and `encoders.pkl` are in the `backend/` directory
- **Port 8000 in use**: Change port in `backend/main.py` or kill existing process
- **Python version**: Ensure you're using Python 3.8+

### Frontend Issues
- **Port 3000 in use**: React will automatically suggest an alternative port
- **Node modules missing**: Run `cd frontend && npm install`
- **Backend connection failed**: Ensure backend is running on port 8000

### Model Compatibility
Your model should:
- Accept 23 features as input
- Output CdA (Drag Coefficient × Area) values
- Be compatible with scikit-learn's `predict()` method

## 📊 Understanding Results

- **CdA**: Drag Coefficient × Area (m²) - Lower is better
- **Cd**: Drag Coefficient (dimensionless) - Lower is better
- **Performance Categories**:
  - Excellent: CdA < 4.0
  - Good: CdA < 5.0
  - Average: CdA < 6.0
  - Poor: CdA ≥ 6.0

## 🎯 Next Steps

1. **Customize the UI**: Modify components in `frontend/src/components/`
2. **Add new features**: Extend the API in `backend/main.py`
3. **Improve predictions**: Update your ML model and retrain
4. **Deploy**: Use Docker or cloud platforms for production

## 📞 Need Help?

- Check the full [README.md](README.md) for detailed documentation
- Review API documentation at http://localhost:8000/docs
- Check console logs for error messages

---

**Happy Predicting! 🚛💨** 