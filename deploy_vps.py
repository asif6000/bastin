import paramiko, time, sys, io

HOST = '77.37.45.161'
PASSWORD = 'd.KB,aw2?mJWnb1?'

client = paramiko.SSHClient()
client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
client.connect(HOST, port=22, username='root', password=PASSWORD, timeout=15)

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

def run(cmd, timeout=60):
    stdin, stdout, stderr = client.exec_command(cmd, timeout=timeout)
    exit_code = stdout.channel.recv_exit_status()
    out = stdout.read().decode('utf-8', errors='replace').strip()
    err = stderr.read().decode('utf-8', errors='replace').strip()
    return out, err, exit_code

print("=== Step 1: Pull latest code ===")
out, err, code = run("cd /bastin && git pull origin master 2>&1", timeout=60)
print(out)

print("\n=== Step 2: Rebuild backend ===")
out, err, code = run("cd /bastin && docker compose build backend 2>&1", timeout=600)
print(out[-1500:] if len(out) > 1500 else out)
if err and code != 0:
    print("ERR:", err[-500:])
    sys.exit(1)

print("\n=== Step 3: Rebuild web frontend ===")
out, err, code = run("cd /bastin && docker compose build web 2>&1", timeout=600)
print(out[-1500:] if len(out) > 1500 else out)
if err and code != 0:
    print("ERR:", err[-500:])
    sys.exit(1)

print("\n=== Step 4: Restart all services ===")
out, err, code = run("cd /bastin && docker compose up -d --force-recreate 2>&1", timeout=120)
print(out)

time.sleep(10)

print("\n=== Step 5: Check status ===")
out, err, _ = run("docker ps --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'")
print(out)

print("\n=== Step 6: Check logs ===")
out, err, _ = run("cd /bastin && docker compose logs --tail=20 backend 2>&1")
print("Backend logs:")
print(out[-1000:] if len(out) > 1000 else out)

client.close()
print("\n=== Deployment Complete ===")
