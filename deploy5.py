import paramiko, sys, time

HOST = '77.37.45.161'
PASSWORD = 'd.KB,aw2?mJWnb1?'

client = paramiko.SSHClient()
client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
client.connect(HOST, port=22, username='root', password=PASSWORD, timeout=10)
sftp = client.open_sftp()

def run(cmd, timeout=60):
    stdin, stdout, stderr = client.exec_command(cmd, timeout=timeout)
    out = stdout.read().decode('utf-8', errors='replace').strip()
    err = stderr.read().decode('utf-8', errors='replace').strip()
    return out, err, stdout.channel.recv_exit_status()

print("=== Writing clean docker-compose.yml ===")

compose = r"""services:
  postgres:
    image: postgres:16-alpine
    restart: unless-stopped
    volumes:
      - postgres_data:/var/lib/postgresql/data
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: ${DB_PASSWORD}
      POSTGRES_DB: bastin
    networks:
      - bastin
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    restart: unless-stopped
    volumes:
      - redis_data:/data
    networks:
      - bastin
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    restart: unless-stopped
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy
    env_file:
      - .env
    environment:
      NODE_ENV: production
      PORT: 5000
      DATABASE_URL: postgresql://postgres:${DB_PASSWORD}@postgres:5432/bastin?schema=public
      REDIS_URI: redis://redis:6379
      CORS_ORIGIN: https://basitn.com
      APP_URL: https://basitn.com
    networks:
      - bastin
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.bastin-api.rule=Host(`basitn.com`) && (PathPrefix(`/api`) || PathPrefix(`/socket.io`))"
      - "traefik.http.routers.bastin-api.entrypoints=websecure"
      - "traefik.http.routers.bastin-api.tls=true"
      - "traefik.http.routers.bastin-api.tls.certresolver=letsencrypt"
      - "traefik.http.services.bastin-api.loadbalancer.server.port=5000"

  web:
    build:
      context: ./web
      dockerfile: Dockerfile
      args:
        VITE_API_URL: /api/v1
        VITE_SOCKET_URL: https://basitn.com
    restart: unless-stopped
    depends_on:
      - backend
    networks:
      - bastin
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.bastin-web.rule=Host(`basitn.com`)"
      - "traefik.http.routers.bastin-web.entrypoints=websecure"
      - "traefik.http.routers.bastin-web.tls=true"
      - "traefik.http.routers.bastin-web.tls.certresolver=letsencrypt"
      - "traefik.http.services.bastin-web.loadbalancer.server.port=80"

networks:
  bastin:
    name: bastin

volumes:
  postgres_data:
  redis_data:
"""

with sftp.open('/bastin/docker-compose.yml', 'w') as f:
    f.write(compose)
print("Clean docker-compose.yml written")

print("\n=== Restarting containers with Traefik labels ===")
out, err, code = run("cd /bastin && docker compose up -d 2>&1", timeout=60)
print(out[-1000:])
if err: print("ERR:", err[-500:])

print("\n=== Verifying Traefik labels ===")
time.sleep(3)
out, err, _ = run("docker inspect bastin-backend-1 --format '{{range $k,$v := .Config.Labels}}{{if eq $k \"traefik.enable\"}}{{$v}}{{end}}{{end}}'")
print(f"Backend traefik.enable: {out}")
out, err, _ = run("docker inspect bastin-web-1 --format '{{range $k,$v := .Config.Labels}}{{if eq $k \"traefik.enable\"}}{{$v}}{{end}}{{end}}'")
print(f"Web traefik.enable: {out}")

print("\n=== Checking Traefik logs ===")
out, err, _ = run("docker logs traefik-traefik-1 --tail 30 2>&1", timeout=10)
print(out[-2000:])

print("\n=== Testing HTTP endpoint ===")
out, err, _ = run("curl -sk -o /dev/null -w '%{http_code}' https://basitn.com/ 2>/dev/null || echo 'fail'")
print(f"HTTPS /: {out}")
out, err, _ = run("curl -sk -o /dev/null -w '%{http_code}' https://basitn.com/api/v1 2>/dev/null || echo 'fail'")
print(f"HTTPS /api/v1: {out}")

sftp.close()
client.close()
print("\n=== Done ===")
