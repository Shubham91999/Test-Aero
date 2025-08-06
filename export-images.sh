#!/bin/bash

echo "🐳 Building and exporting AeroML Docker images..."

# Build images
echo "🔨 Building Docker images..."
docker-compose build

# Create export directory
mkdir -p docker-exports

# Export backend image
echo "📦 Exporting backend image..."
docker save aeroml-backend:latest -o docker-exports/aeroml-backend.tar

# Export frontend image
echo "📦 Exporting frontend image..."
docker save aeroml-frontend:latest -o docker-exports/aeroml-frontend.tar

# Create a simple run script
cat > docker-exports/run-aeroml.sh << 'EOF'
#!/bin/bash

echo "🚀 Loading AeroML Docker images..."

# Load images
docker load -i aeroml-backend.tar
docker load -i aeroml-frontend.tar

# Create docker-compose file for standalone run
cat > docker-compose-standalone.yml << 'COMPOSE_EOF'
version: '3.8'

services:
  backend:
    image: aeroml-backend:latest
    container_name: aeroml-backend
    ports:
      - "8000:8000"
    environment:
      - PYTHONPATH=/app
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8000/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s

  frontend:
    image: aeroml-frontend:latest
    container_name: aeroml-frontend
    ports:
      - "80:80"
    depends_on:
      backend:
        condition: service_healthy
    restart: unless-stopped
    environment:
      - REACT_APP_API_URL=http://localhost:8000

networks:
  default:
    name: aeroml-network
COMPOSE_EOF

# Start services
echo "🚀 Starting AeroML services..."
docker-compose -f docker-compose-standalone.yml up -d

echo "✅ AeroML is now running!"
echo "🌐 Access your application:"
echo "   Frontend: http://localhost"
echo "   Backend API: http://localhost:8000"
echo "   API Documentation: http://localhost:8000/docs"
EOF

chmod +x docker-exports/run-aeroml.sh

echo "✅ Images exported to docker-exports/"
echo "📦 Transfer the docker-exports/ folder to your target machine"
echo "🚀 On target machine, run: ./docker-exports/run-aeroml.sh" 