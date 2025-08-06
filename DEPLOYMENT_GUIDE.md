# 🚀 AeroML Deployment Guide - Using on Another Machine

This guide shows you exactly how to deploy AeroML on any machine using Docker containers.

## 📋 Prerequisites on Target Machine

Before deploying, ensure the target machine has:
- **Docker** installed ([Install Docker](https://docs.docker.com/get-docker/))
- **Docker Compose** installed ([Install Docker Compose](https://docs.docker.com/compose/install/))
- **At least 4GB RAM** available
- **Ports 80 and 8000** available

## 🎯 Method 1: Complete Project Transfer (Recommended)

### **Step 1: Prepare on Source Machine**

```bash
# Create deployment package
./create-deployment-package.sh
```

This creates a `aeroml-deployment/` folder with everything needed.

### **Step 2: Transfer to Target Machine**

**Option A: Using SCP (Secure Copy)**
```bash
scp -r aeroml-deployment/ user@target-machine:/home/user/
```

**Option B: Using USB/External Drive**
- Copy the `aeroml-deployment/` folder to your drive
- Transfer to target machine

**Option C: Using Git Repository**
```bash
# Push your project to Git
git add .
git commit -m "Add Docker deployment files"
git push origin main

# On target machine
git clone <your-repo-url>
cd AeroML
```

### **Step 3: Deploy on Target Machine**

```bash
# Navigate to deployment folder
cd aeroml-deployment/

# Make scripts executable
chmod +x start-aeroml.sh
chmod +x docker-setup.sh

# Run the application
./start-aeroml.sh
```

## 🎯 Method 2: Docker Image Export

### **Step 1: Export Images on Source Machine**

```bash
# Build and export Docker images
./export-images.sh
```

This creates a `docker-exports/` folder with:
- `aeroml-backend.tar` - Backend Docker image
- `aeroml-frontend.tar` - Frontend Docker image
- `run-aeroml.sh` - Setup script

### **Step 2: Transfer and Run on Target Machine**

```bash
# Transfer the docker-exports/ folder to target machine
# Then run:
cd docker-exports/
chmod +x run-aeroml.sh
./run-aeroml.sh
```

## 🎯 Method 3: Manual Setup

### **Step 1: Transfer Essential Files**

Copy these files to target machine:
```
AeroML/
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── model.pkl
│   ├── encoders.pkl
│   ├── sample_model.py
│   └── Dockerfile
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── Dockerfile
│   └── nginx.conf
├── docker-compose.yml
└── docker-setup.sh
```

### **Step 2: Deploy on Target Machine**

```bash
# Navigate to project directory
cd AeroML

# Make setup script executable
chmod +x docker-setup.sh

# Run setup
./docker-setup.sh
```

## 🌐 Accessing the Application

Once deployed, access the application at:

- **Frontend**: http://localhost
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/health

## 📋 Useful Commands on Target Machine

### **Basic Operations**
```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Restart services
docker-compose restart

# Check status
docker-compose ps
```

### **Troubleshooting**
```bash
# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Access container shell
docker-compose exec backend bash
docker-compose exec frontend sh

# Check resource usage
docker stats

# Rebuild containers
docker-compose up --build -d
```

## 🚨 Common Issues and Solutions

### **Issue 1: Port Already in Use**
```bash
# Check what's using the ports
lsof -i :80
lsof -i :8000

# Stop conflicting services
sudo systemctl stop nginx  # if nginx is running
sudo systemctl stop apache2  # if apache is running
```

### **Issue 2: Docker Not Running**
```bash
# Start Docker
sudo systemctl start docker

# On macOS/Windows, start Docker Desktop
```

### **Issue 3: Permission Denied**
```bash
# Add user to docker group
sudo usermod -aG docker $USER

# Logout and login again, or run:
newgrp docker
```

### **Issue 4: Model Files Missing**
```bash
# Create sample model
cd backend && python sample_model.py && cd ..

# Rebuild containers
docker-compose up --build -d
```

### **Issue 5: Memory Issues**
```bash
# Check available memory
free -h

# Increase Docker memory limit in Docker Desktop settings
# Or add swap space if needed
```

## 🔧 Customization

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

### **Using Custom Model**
1. Replace `backend/model.pkl` and `backend/encoders.pkl` with your model files
2. Rebuild: `docker-compose up --build -d`

## 📊 Monitoring

### **Check Application Health**
```bash
# Backend health
curl http://localhost:8000/health

# Frontend health
curl http://localhost/health

# Container health
docker-compose ps
```

### **View Real-time Logs**
```bash
# All services
docker-compose logs -f

# Specific service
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

### **Cloud Platforms**
- **AWS**: ECS, EKS, App Runner
- **Google Cloud**: GKE, Cloud Run
- **Azure**: AKS, Container Instances
- **DigitalOcean**: App Platform, Droplets

## 📝 Environment-Specific Notes

### **Linux**
- May need to run Docker commands with `sudo`
- Ensure Docker service is running: `sudo systemctl start docker`

### **macOS**
- Install Docker Desktop
- Ensure Docker Desktop is running
- May need to allocate more memory in Docker Desktop settings

### **Windows**
- Install Docker Desktop
- Enable WSL2 if using Windows 10/11
- Ensure Docker Desktop is running

### **Cloud VMs**
- Install Docker: `curl -fsSL https://get.docker.com | sh`
- Add user to docker group: `sudo usermod -aG docker $USER`
- Reboot or logout/login

## 🎉 Success Checklist

After deployment, verify:

- [ ] Frontend accessible at http://localhost
- [ ] Backend API accessible at http://localhost:8000
- [ ] API documentation accessible at http://localhost:8000/docs
- [ ] Health check returns 200 OK
- [ ] Form loads without errors
- [ ] Predictions work correctly
- [ ] Logs show no errors

## 📞 Support

If you encounter issues:

1. **Check logs**: `docker-compose logs -f`
2. **Verify Docker**: `docker --version && docker-compose --version`
3. **Check ports**: `netstat -tulpn | grep :80 && netstat -tulpn | grep :8000`
4. **Review this guide**: Check the troubleshooting section above

---

**Happy Deploying! 🚛💨🐳** 