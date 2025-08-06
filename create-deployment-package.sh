#!/bin/bash

echo "📦 Creating AeroML deployment package..."

# Create deployment directory
mkdir -p aeroml-deployment
cd aeroml-deployment

# Copy essential files
echo "📋 Copying project files..."
cp -r ../backend ./
cp -r ../frontend ./
cp ../docker-compose.yml ./
cp ../docker-setup.sh ./
cp ../README.md ./
cp ../DOCKER_README.md ./

# Remove unnecessary files for deployment
echo "🧹 Cleaning up unnecessary files..."
rm -rf backend/venv/
rm -rf frontend/node_modules/
rm -rf frontend/build/
rm -f backend/*.log
rm -f frontend/*.log

# Create model files if they don't exist
if [ ! -f "backend/model.pkl" ] || [ ! -f "backend/encoders.pkl" ]; then
    echo "🔧 Creating sample model files..."
    cd backend && python sample_model.py && cd ..
fi

# Create a simple README for deployment
cat > DEPLOYMENT_README.md << 'EOF'
# 🚀 AeroML Deployment Package

## Quick Start

1. **Install Docker and Docker Compose** on your machine
2. **Run the setup script:**
   ```bash
   chmod +x docker-setup.sh
   ./docker-setup.sh
   ```
3. **Access the application:**
   - Frontend: http://localhost
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

## Manual Setup

If the automated script doesn't work:

```bash
# Build and start services
docker-compose up --build -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f
```

## Troubleshooting

- **Port conflicts**: Change ports in docker-compose.yml
- **Model issues**: Check if model.pkl and encoders.pkl exist in backend/
- **Network issues**: Ensure Docker is running and ports are available

## Commands

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Restart services
docker-compose restart
```
EOF

# Create a simple start script
cat > start-aeroml.sh << 'EOF'
#!/bin/bash

echo "🚀 Starting AeroML..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

# Check if model files exist
if [ ! -f "backend/model.pkl" ] || [ ! -f "backend/encoders.pkl" ]; then
    echo "⚠️  Model files not found. Creating sample model..."
    cd backend && python sample_model.py && cd ..
fi

# Start services
echo "🔨 Building and starting services..."
docker-compose up --build -d

echo "⏳ Waiting for services to start..."
sleep 10

# Check status
echo "🔍 Checking service status..."
docker-compose ps

echo ""
echo "✅ AeroML is now running!"
echo ""
echo "🌐 Access your application:"
echo "   Frontend: http://localhost"
echo "   Backend API: http://localhost:8000"
echo "   API Documentation: http://localhost:8000/docs"
echo ""
echo "📋 Useful commands:"
echo "   View logs: docker-compose logs -f"
echo "   Stop services: docker-compose down"
echo "   Restart: docker-compose restart"
EOF

chmod +x start-aeroml.sh

echo "✅ Deployment package created in aeroml-deployment/"
echo "📦 Transfer the aeroml-deployment/ folder to your target machine"
echo "🚀 On target machine, run: ./start-aeroml.sh" 