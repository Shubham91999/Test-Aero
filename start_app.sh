#!/bin/bash

echo "🚀 Starting AeroML Application..."

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "❌ Virtual environment not found. Please run setup first."
    echo "   Run: python3 -m venv venv"
    echo "   Then: source venv/bin/activate"
    echo "   Then: pip install -r backend/requirements.txt"
    echo "   Then: cd frontend && npm install"
    exit 1
fi

# Activate virtual environment
echo "🔧 Activating virtual environment..."
source venv/bin/activate

# Check if model files exist
if [ ! -f "backend/model.pkl" ] || [ ! -f "backend/encoders.pkl" ]; then
    echo "⚠️  Model files not found. Creating sample model..."
    cd backend && python sample_model.py && cd ..
fi

# Start backend in background
echo "🌐 Starting backend server..."
python backend/main.py &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 3

# Start frontend in background
echo "🎨 Starting frontend server..."
cd frontend && npm start &
FRONTEND_PID=$!

echo ""
echo "✅ AeroML Application is starting!"
echo ""
echo "📱 Frontend: http://localhost:3000"
echo "🔗 Backend API: http://localhost:8000"
echo "📚 API Docs: http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Wait for user to stop
wait 