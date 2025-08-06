# 🐳 AeroML Docker Deployment Guide

This guide explains how to containerize and deploy the AeroML application using Docker.

## 📋 Prerequisites

- **Docker**: [Install Docker](https://docs.docker.com/get-docker/)
- **Docker Compose**: [Install Docker Compose](https://docs.docker.com/compose/install/)

## 🚀 Quick Start

### **Option 1: Automated Setup**
```bash
# Run the automated setup script
./docker-setup.sh
```

### **Option 2: Manual Setup**
```bash
# Build and start all services
docker-compose up --build -d

# Check service status
docker-compose ps
```

## 📁 Project Structure

```
AeroML/
├── docker-compose.yml          # Main orchestration file
├── docker-setup.sh            # Automated setup script
├── backend/
│   ├── Dockerfile             # Backend container definition
│   ├── .dockerignore          # Files to exclude from build
│   ├── main.py                # FastAPI application
│   ├── requirements.txt       # Python dependencies
│   ├── model.pkl             # ML model (will be created)
│   └── encoders.pkl          # Feature encoders (will be created)
├── frontend/
│   ├── Dockerfile             # Frontend container definition
│   ├── .dockerignore          # Files to exclude from build
│   ├── nginx.conf             # Nginx configuration
│   ├── package.json           # Node.js dependencies
│   └── src/                   # React source code
└── README.md                  # Main documentation
```

## 🔧 Docker Services

### **Backend Service**
- **Image**: Python 3.11-slim
- **Port**: 8000
- **Features**: FastAPI, ML model serving, health checks
- **Health Check**: `/health` endpoint

### **Frontend Service**
- **Image**: Nginx Alpine (multi-stage build)
- **Port**: 80
- **Features**: React app, API proxy, static file serving
- **Proxy**: `/api/*` → Backend service

## 🌐 Access Points

Once running, access the application at:

- **Frontend**: http://localhost
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/health

## 📋 Docker Commands

### **Basic Operations**
```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# View logs for specific service
docker-compose logs -f backend
docker-compose logs -f frontend

# Restart services
docker-compose restart

# Rebuild and start
docker-compose up --build -d
```

### **Development Commands**
```bash
# Access backend container
docker-compose exec backend bash

# Access frontend container
docker-compose exec frontend sh

# Run commands in containers
docker-compose exec backend python -c "print('Hello from backend')"
```

### **Troubleshooting**
```bash
# Check service status
docker-compose ps

# Check resource usage
docker stats

# View container details
docker-compose exec backend cat /app/main.py

# Check network connectivity
docker-compose exec frontend ping backend
```

## 🔄 Environment Variables

### **Backend Environment Variables**
```yaml
environment:
  - PYTHONPATH=/app
  - MODEL_PATH=/app/model.pkl
  - ENCODERS_PATH=/app/encoders.pkl
```

### **Frontend Environment Variables**
```yaml
environment:
  - REACT_APP_API_URL=http://localhost:8000
```

## 📦 Customization

### **Adding Your ML Model**
1. Place your `model.pkl` and `encoders.pkl` files in the `backend/` directory
2. Rebuild the containers: `docker-compose up --build -d`

### **Changing Ports**
Edit `docker-compose.yml`:
```yaml
services:
  backend:
    ports:
      - "8001:8000"  # Change 8001 to your preferred port
  frontend:
    ports:
      - "8080:80"    # Change 8080 to your preferred port
```

### **Adding Environment Variables**
Edit `docker-compose.yml`:
```yaml
services:
  backend:
    environment:
      - NEW_VAR=value
```

## 🚨 Troubleshooting

### **Common Issues**

#### **1. Port Already in Use**
```bash
# Check what's using the port
lsof -i :8000
lsof -i :80

# Stop conflicting services
sudo systemctl stop nginx  # if nginx is running
```

#### **2. Model Files Missing**
```bash
# Create sample model
cd backend && python sample_model.py && cd ..

# Rebuild containers
docker-compose up --build -d
```

#### **3. Frontend Can't Connect to Backend**
```bash
# Check if backend is healthy
curl http://localhost:8000/health

# Check container logs
docker-compose logs backend
```

#### **4. Build Failures**
```bash
# Clean up and rebuild
docker-compose down
docker system prune -f
docker-compose up --build -d
```

### **Debug Commands**
```bash
# Check container status
docker-compose ps

# View real-time logs
docker-compose logs -f

# Access container shell
docker-compose exec backend bash

# Check network connectivity
docker network ls
docker network inspect aeroml_aeroml-network
```

## 🔒 Security Considerations

### **Production Deployment**
1. **Use HTTPS**: Configure SSL certificates
2. **Environment Variables**: Store secrets in `.env` files
3. **Network Security**: Use reverse proxy (Nginx/Traefik)
4. **Resource Limits**: Set memory and CPU limits

### **Security Headers**
The nginx configuration includes security headers:
- X-Frame-Options
- X-XSS-Protection
- X-Content-Type-Options
- Content-Security-Policy

## 📊 Monitoring

### **Health Checks**
- Backend: `/health` endpoint
- Frontend: Nginx health check
- Docker: Container health checks

### **Logs**
```bash
# View all logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend
```

## 🚀 Production Deployment

### **Using Docker Swarm**
```bash
# Initialize swarm
docker swarm init

# Deploy stack
docker stack deploy -c docker-compose.yml aeroml
```

### **Using Kubernetes**
Convert `docker-compose.yml` to Kubernetes manifests or use tools like Kompose.

### **Cloud Deployment**
- **AWS**: ECS, EKS
- **Google Cloud**: GKE, Cloud Run
- **Azure**: AKS, Container Instances
- **DigitalOcean**: App Platform

## 📝 Environment-Specific Configurations

### **Development**
```bash
# Use development configuration
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up -d
```

### **Production**
```bash
# Use production configuration
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

## 🤝 Contributing

When contributing to the Docker setup:

1. Test locally: `docker-compose up --build`
2. Check logs: `docker-compose logs`
3. Verify functionality: Access all endpoints
4. Update documentation: Modify this README

---

**Happy Containerizing! 🐳🚛💨** 