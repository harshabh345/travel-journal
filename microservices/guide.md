# Travel Journal Microservices Deployment Guide

This guide provides step-by-step instructions to deploy the Travel Journal microservices using three methods:
1.  **Docker Compose** (for simple local testing)
2.  **Kubernetes with Minikube** (Manual)
3.  **Ansible** (Automated Kubernetes Deployment)

---

## Prerequisites

- **Docker Desktop** installed and running.
- **Minikube** installed (`minikube setup` complete).
- **Kubectl** installed and configured to use Minikube.
- **Node.js** (optional, for local development).
- **Ansible** (Required for Method 3) - *Note: On Windows, use WSL.*

---

## Method 1: Docker Compose

This is the simplest way to run all services locally.

### Steps

1.  **Navigate to the microservices directory**:
    ```powershell
    cd "d:\Engineering notes from college\3rd year\5th Sem\Cloud Computing\Travel journal\microservices"
    ```

2.  **Update .env file**:
    Ensure you have a `.env` file with `GEMINI_API_KEY`.

3.  **Run**:
    ```powershell
    docker-compose up --build
    ```

---

## Method 2: Kubernetes (Minikube) - Manual

### Steps

1.  **Start Minikube**:
    ```powershell
    minikube start
    ```

2.  **Build Images (Crucial Step)**:
    Build inside Minikube's Docker daemon:
    ```powershell
    minikube -p minikube docker-env --shell powershell | Invoke-Expression
    docker build -t auth-service:latest ./auth-service
    docker build -t user-service:latest ./user-service
    docker build -t journal-service:latest ./journal-service
    docker build -t media-service:latest ./media-service
    docker build -t ai-service:latest ./ai-service
    ```

3.  **Apply Manifests**:
    ```powershell
    kubectl apply -f k8s/
    ```

4.  **Verify**:
    ```powershell
    kubectl get pods
    ```

---

## Method 3: Ansible (Automated)

This method automates the deployment using Ansible from WSL.

### Prerequisites for Ansible
- **WSL** (Windows Subsystem for Linux) installed.
- **Ansible** installed in WSL:
  ```bash
  sudo apt update && sudo apt install -y ansible
  ```
- No other Python libraries needed!

### Steps

1.  **Start Minikube** (on Windows host):
    ```powershell
    minikube start
    ```

2.  **Ensure Images are Built**:
    (Follow Step 2 from Method 2).

3.  **Run Playbook**:
    Open your **WSL terminal**, navigate to the `microservices` directory, and run:

    ```bash
    ansible-playbook -i ansible/inventory ansible/deploy-k8s.yml
    ```
    *Note: This playbook cleverly uses `kubectl.exe` from Windows to bypass network configuration issues.*

4.  **Verify Deployment**:
    The playbook displays the pod status.

---

## Checking Deployment Status

### 1. Check Pod Status
Ensure all pods are `1/1 Running`:
```powershell
kubectl get pods
```

### 2. Check Services
Get the URLs for your running services:
```powershell
minikube service list
```

### 3. Access Monitoring
- **Prometheus**: Access the URL for `prometheus-service`.
- **Grafana**: Access the URL for `grafana-service`.

---

## Stopping and Restarting

### Option A: Pause Minikube (Recommended)
This stops the Virtual Machine but keeps all your pods, images, and data intact. When you start it again, everything resumes.

**Stop:**
```powershell
minikube stop
```

**Resume:**
```powershell
minikube start
```
*(After resuming, give it a minute for pods to become `Running` again).*

### Option B: Clean Up (Delete Deployments)
If you want to remove the pods but keep the cluster running:

**Using kubectl:**
```powershell
kubectl delete -f k8s/
```
*To run them again, just run the Ansible playbook or `kubectl apply` commands.*

**Using Ansible (Create a cleanup playbook):**
You can run a similar playbook but change `command: kubectl apply` to `command: kubectl delete`.

