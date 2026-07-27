import paramiko, sys, time

HOST = '77.37.45.161'
PASSWORD = 'd.KB,aw2?mJWnb1?'

client = paramiko.SSHClient()
client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
client.connect(HOST, port=22, username='root', password=PASSWORD, timeout=10)

sftp = client.open_sftp()

def run(cmd, timeout=60):
    stdin, stdout, stderr = client.exec_command(cmd, timeout=timeout)
    out = stdout.read().decode().strip()
    err = stderr.read().decode().strip()
    exit_code = stdout.channel.recv_exit_status()
    return out, err, exit_code

print("=== Step 1: Checking cloned files ===")
out, err, _ = run("ls /bastin/")
print(out[:500])

print("\n=== Step 2: Generating credentials ===")
out, err, _ = run("openssl rand -hex 16")
jwt_access = out.strip()
out, err, _ = run("openssl rand -hex 16")
jwt_refresh = out.strip()
out, err, _ = run("openssl rand -hex 16")
enc_key = out.strip()
db_pass = "bastin_" + jwt_access[:12]

print(f"DB Pass: {db_pass}")

print("\n=== Step 3: Creating .env ===")
env = f"""DB_PASSWORD={db_pass}
JWT_ACCESS_SECRET={jwt_access}
JWT_REFRESH_SECRET={jwt_refresh}
DOMAIN=basitn.com
CORS_ORIGIN=https://basitn.com
APP_URL=https://basitn.com
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxx
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
SMTP_FROM=noreply@basitn.com
APP_NAME=Bastin
ENCRYPTION_KEY={enc_key}
"""
with sftp.open('/bastin/.env', 'w') as f:
    f.write(env)

print("=== Step 4: Creating docker-compose.yml for deployment ===")
compose = """services:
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

networks:
  bastin:
    name: bastin

volumes:
  postgres_data:
  redis_data:
"""
with sftp.open('/bastin/docker-compose.yml', 'w') as f:
    f.write(compose)

print("=== Step 5: Building images ===")
print("Building backend...")
out, err, code = run("cd /bastin && docker compose build backend 2>&1", timeout=600)
print(out[-1000:] if len(out) > 1000 else out)
if err: print(f"ERR: {err[-500:]}")
if code != 0:
    print("Backend build FAILED")
    sys.exit(1)

print("\nBuilding web frontend...")
out, err, code = run("cd /bastin && docker compose build web 2>&1", timeout=600)
print(out[-1000:] if len(out) > 1000 else out)
if err: print(f"ERR: {err[-500:]}")
if code != 0:
    print("Web build FAILED")
    sys.exit(1)

print("\n=== Step 6: Starting services ===")
out, err, code = run("cd /bastin && docker compose up -d 2>&1", timeout=120)
print(out)
if err: print(f"ERR: {err}")

time.sleep(10)

print("\n=== Step 7: Status ===")
out, err, _ = run("cd /bastin && docker compose ps")
print(out)

print("\n=== Step 8: Running database seed ===")
out, err, code = run("cd /bastin && docker compose exec -T backend npx prisma db push 2>&1", timeout=60)
print(out[-500:] if len(out) > 500 else out)
if err: print(f"ERR: {err[-500:]}")

print("\n=== Deployment Complete! ===")
out, err, _ = run("docker ps --format 'table {{.Names}}\t{{.Status}}'")
print(out)

sftp.close()
client.close()
