#!/bin/bash

echo "🚀 Starting AeroML Backend..."

# Navigate to backend directory
cd backend

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "❌ Virtual environment not found. Please run setup_backend.sh first."
    exit 1
fi

# Activate virtual environment
echo "🔧 Activating virtual environment..."
source venv/bin/activate

# Check if model files exist
if [ ! -f "model.pkl" ] || [ ! -f "encoders.pkl" ]; then
    echo "⚠️  Warning: model.pkl or encoders.pkl not found in backend directory."
    echo "   The application will start but predictions will not work."
    echo "   Please place your model files in the backend directory."
fi

# Start the server
echo "🌐 Starting FastAPI server..."
echo "📚 API documentation will be available at: http://localhost:8000/docs"
echo "🔗 API endpoint: http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

python main.py 