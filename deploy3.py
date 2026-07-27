import paramiko, sys, time

HOST = '77.37.45.161'
PASSWORD = 'd.KB,aw2?mJWnb1?'

client = paramiko.SSHClient()
client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
client.connect(HOST, port=22, username='root', password=PASSWORD, timeout=10)

def run(cmd, timeout=60):
    stdin, stdout, stderr = client.exec_command(cmd, timeout=timeout)
    out = stdout.read().decode('utf-8', errors='replace').strip()
    err = stderr.read().decode('utf-8', errors='replace').strip()
    return out, err, stdout.channel.recv_exit_status()

def safe_print(text, max_len=2000):
    safe = text.encode('ascii', errors='replace').decode()
    if len(safe) > max_len:
        print(safe[-max_len:])
    else:
        print(safe)

# Check current Docker status
print("=== Current Docker Status ===")
out, err, _ = run("docker ps --format 'table {{.Names}}\t{{.Status}}'", timeout=10)
safe_print(out)

# Check if web image exists
print("\n=== Check Web Image ===")
out, err, _ = run("cd /bastin && docker compose images web", timeout=10)
safe_print(out)

# Build web
print("\n=== Building Web Frontend ===")
out, err, code = run("cd /bastin && docker compose build web 2>&1", timeout=600)
safe_print(out, 2000)
if err:
    print("STDERR:")
    safe_print(err, 1000)
print(f"Exit code: {code}")

if code != 0:
    print("Web build failed!")
    sys.exit(1)

# Start all services
print("\n=== Starting Services ===")
out, err, code = run("cd /bastin && docker compose up -d 2>&1", timeout=120)
safe_print(out)
if err: safe_print(err)

time.sleep(8)

# Check status
print("\n=== Final Status ===")
out, err, _ = run("cd /bastin && docker compose ps", timeout=10)
safe_print(out)

out, err, _ = run("docker ps --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'", timeout=10)
safe_print(out)

# Run Prisma push
print("\n=== Running Prisma DB Push ===")
out, err, code = run("cd /bastin && docker compose exec -T backend npx prisma db push 2>&1", timeout=60)
safe_print(out, 1000)
if err: safe_print(err, 500)

print("\n=== Deployment Complete ===")
out, err, _ = run("docker ps --format 'table {{.Names}}\t{{.Status}}'", timeout=10)
safe_print(out)

client.close()
