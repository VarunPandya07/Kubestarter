# 🚀 Cloud-Native DevOps Portfolio Deployment on Kubernetes

A full-stack containerized portfolio application deployed on a Kubernetes cluster provisioned using kubeadm inside Vagrant virtual machines.

This project demonstrates practical DevOps concepts including:

- Docker containerization
- Kubernetes cluster orchestration
- kubeadm cluster setup
- Kubernetes deployments & services
- Namespace isolation
- NodePort networking
- Multi-tier architecture
- Container orchestration
- Git & GitHub workflow

---

# 📌 Tech Stack

## Frontend
- React.js
- Tailwind CSS
- Nginx

## Backend
- Node.js
- Express.js

## DevOps Stack
- Docker
- Kubernetes
- kubeadm
- YAML
- Git
- GitHub
- Vagrant
- Linux

---

# 🖥️ Infrastructure Setup

The Kubernetes cluster was manually provisioned using kubeadm on Vagrant-based virtual machines.

## Cluster Components

- Control Plane Node
- Worker Node(s)
- kubeadm
- kubelet
- container runtime
- Kubernetes Services & Deployments

## Environment

- Ubuntu Linux
- Vagrant Virtual Machines
- kubeadm Kubernetes Cluster

---

# 🏗️ Project Architecture

```text
                    User
                      │
                      ▼
            NodePort Service
                      │
                      ▼
        Frontend Pod (React + Nginx)
                      │
                      ▼
              Backend Service
                      │
                      ▼
         Backend Pod (Node.js API)
```

---

# 📂 Project Structure

```text
Kubestarter/

├── front-end/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── public/
│   │
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
│
├── k8s/
│   ├── namespace.yaml
│   ├── frontend-deployment.yaml
│   ├── frontend-service.yaml
│   ├── backend-deployment.yaml
│   └── backend-service.yaml
│
└── README.md
```

---

# ⚙️ Features

- Responsive DevOps-themed portfolio
- Kubernetes cluster setup using kubeadm
- Multi-node Kubernetes environment using Vagrant
- Dockerized frontend and backend
- Frontend served using Nginx
- Backend REST API integration
- Kubernetes Deployments & Services
- NodePort-based application exposure
- Namespace isolation
- Multi-replica backend deployment

---

# 🐳 Docker Setup

## Build Frontend Image

```bash
cd front-end

docker build -t portfolio-frontend:v1 .
```

## Build Backend Image

```bash
cd backend

docker build -t portfolio-backend:v1 .
```

---

# ☁️ Push Images to Docker Hub

## Tag Frontend Image

```bash
docker tag portfolio-frontend:v1 <dockerhub-username>/portfolio-frontend:v1
```

## Push Frontend Image

```bash
docker push <dockerhub-username>/portfolio-frontend:v1
```

## Tag Backend Image

```bash
docker tag portfolio-backend:v1 <dockerhub-username>/portfolio-backend:v1
```

## Push Backend Image

```bash
docker push <dockerhub-username>/portfolio-backend:v1
```

---

# ☸️ Kubernetes Deployment

## Create Namespace

```bash
kubectl apply -f namespace.yaml
```

## Deploy Backend

```bash
kubectl apply -f backend-deployment.yaml

kubectl apply -f backend-service.yaml
```

## Deploy Frontend

```bash
kubectl apply -f frontend-deployment.yaml

kubectl apply -f frontend-service.yaml
```

---

# 🔍 Verification Commands

## Check Pods

```bash
kubectl get pods -n kubestarter
```

## Check Services

```bash
kubectl get svc -n kubestarter
```

## Check Deployments

```bash
kubectl get deployments -n kubestarter
```

## Check All Resources

```bash
kubectl get all -n kubestarter
```

---

# 🌐 Access Application

## Get Node IP

```bash
kubectl get nodes -o wide
```

## Access Frontend

```text
http://NODE-IP:NODEPORT
```

Example:

```text
http://<worker_ip>:nodeport
```

---

# 📈 Learning Outcomes

Through this project, I gained hands-on experience with:

- Kubernetes cluster setup using kubeadm
- Docker image creation
- Multi-container architecture
- Kubernetes deployments
- Kubernetes services
- NodePort networking
- Container orchestration
- YAML configuration
- Debugging Kubernetes workloads
- Image registry management
- Vagrant-based infrastructure setup
- DevOps deployment workflow

---

# 🔮 Future Improvements

- CI/CD Pipeline Integration
- Ingress Controller
- Helm Charts
- Monitoring Stack
- GitHub Actions Automation

---

# 👨‍💻 Author

## Varun Pandya

DevOps Engineer | Kubernetes | Docker | Linux | Cloud-Native Infrastructure

- GitHub: https://github.com/VarunPandya07
- LinkedIn: https://www.linkedin.com/in/varun-pandya-703751223/

---

# ⭐ Project Status

✅ Frontend Containerized  
✅ Backend Containerized  
✅ Docker Hub Integration  
✅ Kubernetes Deployment  
✅ Services & Networking  
✅ Running on kubeadm Cluster  
✅ Multi-Node Kubernetes Environment  
✅ Vagrant-Based Infrastructure  

---

# 🧠 Key DevOps Concepts Demonstrated

- Kubernetes Deployments
- Kubernetes Services
- NodePort Networking
- Namespace Isolation
- Containerized Application Deployment
- Docker Image Management
- Kubernetes Resource Management
- Cluster Networking
- Multi-Tier Application Architecture
- Infrastructure Provisioning with kubeadm