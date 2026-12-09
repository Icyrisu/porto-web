# Docker Deployment Guide (`porto` / `icy-porto`)

## Naming & Port Conventions

- **Compose Project Name**: `icy-porto`
- **Container Name**: `porto`
- **Image Name**: `icy-porto:latest` (all custom images in this repository must use the `icy-` prefix)
- **Host Port**: `127.0.0.1:8080` -> Container Port `80` (configurable via `PORTO_PORT` in `.env`)
- **Scope**: Dedicated static portfolio web server only. No backend APIs, databases, or message brokers are exposed, avoiding any port overlap with `20_REA_Dobot` (`5173`, `8000`, `1880`, `1883`, `9001`, `29999`-`30006`).

## Architecture

1. **Build Stage (`node:22-alpine`)**: Installs dependencies (`npm ci`) and compiles TypeScript + Vite production bundle (`npm run build`) into `/app/dist`.
2. **Runtime Stage (`nginx:stable-alpine`)**: Serves `/usr/share/nginx/html` with custom `docker/nginx.conf`:
   - Explicit MIME types for `.wasm` (`application/wasm`), `.glb` (`model/gltf-binary`), `.webp`, and `.pdf`
   - Gzip compression for JS, CSS, SVG, JSON, and WASM
   - Immutable long-term caching for hashed `/assets/*` bundles
   - SPA fallback to `/index.html`

## Common Commands

```powershell
# Build image (icy-porto:latest) and start container (porto)
docker compose up -d --build

# Check container status and port mapping
docker compose ps

# View Nginx access/error logs
docker compose logs -f porto

# Stop and remove container
docker compose down
```

## Accessing the Portfolio

Open `http://localhost:8080` (or `http://127.0.0.1:8080`) once the container reports `healthy`.
