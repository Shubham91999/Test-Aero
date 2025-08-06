#!/bin/bash

echo "🚀 Setting up AeroML Frontend..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

# Navigate to frontend directory
cd frontend

# Install dependencies
echo "📥 Installing dependencies..."
npm install

echo "✅ Frontend setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Start the development server: npm start"
echo "2. Make sure the backend is running at http://localhost:8000"
echo ""
echo "🌐 The frontend will be available at: http://localhost:3000" 