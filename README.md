# Travel Journal

Full-stack travel journal application and deployment configurations.

## Project structure

- `Travel_Journal_Backend/`: Node.js/Express API with MongoDB
- `Travel_Journal_Frontend/`: React frontend
- `microservices/`: independent API services, Docker Compose, Kubernetes, and Ansible configuration
- `k8s/`: Kubernetes manifests for the full-stack deployment
- `getting-started-app/`: sample application

## Run the full-stack application

Prerequisites: Docker and Docker Compose.

```powershell
docker compose up --build
```

The frontend is available at http://localhost:3000 and the backend API at
http://localhost:5000. The root Compose file contains placeholder credential
values; configure secrets locally and never commit real credentials.

## Run the microservices

See [microservices/guide.md](microservices/guide.md) for Docker Compose,
Kubernetes, and Ansible deployment instructions. Configure `GEMINI_API_KEY`
locally before starting the AI service.

## Secrets and generated files

Environment files, Kubernetes secret manifests, dependencies, and generated
build output are excluded by `.gitignore`. The local kubeconfig file
`microservices/raw_config.yaml` is also excluded because it contains client
credentials. Generate a kubeconfig for your own cluster instead of publishing
private keys. Example environment files are included where available.
