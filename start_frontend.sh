#!/bin/bash

echo "🚀 Starting AeroML Frontend..."

# Navigate to frontend directory
cd frontend

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "❌ Dependencies not installed. Please run setup_frontend.sh first."
    exit 1
fi

# Start the development server
echo "🌐 Starting React development server..."
echo "🔗 Frontend will be available at: http://localhost:3000"
echo ""
echo "Make sure the backend is running at http://localhost:8000"
echo "Press Ctrl+C to stop the server"
echo ""

npm start 