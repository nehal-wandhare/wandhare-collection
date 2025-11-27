# 🛍️ Wandhare Collection — Luxury Fashion E-Commerce (DevOps Project)

This project showcases a **complete DevOps workflow** for deploying a fully responsive, animated e-commerce website using **Docker, Kubernetes, Nginx, and AWS**.  
The website belongs to **Wandhare Collection**, featuring 30 luxury fashion products with real images and WhatsApp integration for direct buying.

---

## 🎯 Project Goals

- Build a production-ready fashion website  
- Containerize it using Docker  
- Deploy on Kubernetes with high availability  
- Expose via NodePort and optionally CloudFront  
- Use DevOps best practices (versioning, CI/CD-ready)

---

## 🚀 Live URL  
http://<EC2-PUBLIC-IP>:30080

yaml
Copy code
(Replace with real IP)

---

## 🏗️ Architecture Overview

User → NodePort Service → K8s Deployment → Docker Container → Nginx → Static Website

yaml
Copy code

### Components:
- **HTML/CSS/JS** — Frontend  
- **Nginx (Alpine)** — Web server  
- **Docker** — Containerization  
- **Kubernetes** — Orchestration  
- **AWS EC2** — Hosting  
- **WhatsApp API** — Buy Now integration  

---

## 🧱 Tech Stack

| Component | Tool |
|----------|------|
| Frontend | HTML, CSS, JavaScript |
| Server | Nginx |
| Containerization | Docker |
| Orchestration | Kubernetes (EKS) |
| Cloud | AWS EC2 |
| Storage | Nginx static hosting |
| Messaging | WhatsApp API |

---

## 📁 Project Structure

wandhare-collection/
│── index.html
│── style.css
│── script.js
│── products.html
│── contact.html
│── Dockerfile
│── deployment.yaml
│── service.yml
└── logo.txt

yaml
Copy code

---

## 🖥️ User Interface Features

- Premium **black-gold luxury theme**
- Smooth animations  
- 30 real product images  
- Responsive grid layout  
- Hover animation for product cards  
- WhatsApp "Buy Now" button  
- Lightweight (under 60 MB image)  
- Fast loading  

---

## 🐳 Docker Setup

### Build Image
docker build -t wandhare-collection:v1 .

shell
Copy code

### Run Locally
docker run -d -p 8080:80 wandhare-collection:v1

yaml
Copy code

---

## ☸️ Kubernetes Deployment

### Apply Deployment
kubectl apply -f deployment.yaml

shell
Copy code

### Apply Service
kubectl apply -f service.yml

shell
Copy code

### Check Pods
kubectl get pods

shell
Copy code

### Access Website
http://<public-ip>:30080

yaml
Copy code

---

## 🚀 Updating Website (Rolling Update)

### 1. Build new version
docker build -t nehalwandhare/wandharecollection:v5 .
docker push nehalwandhare/wandharecollection:v5

shell
Copy code

### 2. Update running pods
kubectl set image deployment/wandhare-deploy wandhare=nehalwandhare/wandharecollection:v5

shell
Copy code

### 3. Check rollout
kubectl rollout status deployment/wandhare-deploy

yaml
Copy code

---

## 📸 Screenshots  
(Add when live website is ready)

- Homepage  
- Product Grid  
- Mobile View  
- Kubernetes Dashboard  

---

## 🧪 Future Enhancements
- Move to CloudFront CDN  
- Add backend (NodeJS / Python)  
- Add database (MongoDB / DynamoDB)  
- CI/CD with GitHub Actions  
- Auto-image optimization  
- Add cart system  

---

## 👨‍💻 Developer  
**Nehal Wandhare**  
Fashion Website + DevOps Deployment Project  
GitHub: https://github.com/nehal-wandhare  

---

## ⭐ Support  
If you like this project, please ⭐ the repo. 
