#!/bin/bash

echo "🚀 Setting up AeroML Backend..."

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.8+ first."
    exit 1
fi

# Navigate to backend directory
cd backend

# Create virtual environment
echo "📦 Creating virtual environment..."
python3 -m venv venv

# Activate virtual environment
echo "🔧 Activating virtual environment..."
source venv/bin/activate

# Install dependencies
echo "📥 Installing dependencies..."
pip install -r requirements.txt

echo "✅ Backend setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Place your model.pkl and encoders.pkl files in the backend directory"
echo "2. Activate the virtual environment: source venv/bin/activate"
echo "3. Start the server: python main.py"
echo ""
echo "🌐 The API will be available at: http://localhost:8000"
echo "📚 API documentation: http://localhost:8000/docs" 