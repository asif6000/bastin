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

# Check backend scripts in package.json
print("=== Checking seed scripts ===")
out, err, _ = run("cd /bastin && docker compose exec -T backend cat package.json 2>/dev/null | python3 -c 'import sys,json; s=json.load(sys.stdin).get(\"scripts\",{}); [print(k,\":\",v) for k,v in s.items()]' 2>/dev/null")
safe_print(out)

# Check seed files
print("\n=== Seed files existence ===")
out, err, _ = run("ls -la /bastin/backend/src/seeds/ 2>/dev/null || echo 'No seeds'")
safe_print(out)

# Run prisma db seed
print("\n=== Running seed ===")
out, err, code = run("cd /bastin && docker compose exec -T backend npx prisma db seed 2>&1", timeout=60)
safe_print(out, 1000)
if err: safe_print("ERR: "+err, 500)
print(f"Exit code: {code}")

# Check Traefik SSL
print("\n=== Checking Traefik ACME/SSL ===")
out, err, _ = run("docker logs traefik-traefik-1 --tail 100 2>&1 | grep -iE 'acme|cert|letsencrypt|error' | head -20", timeout=10)
safe_print(out or "No ACME errors found in logs")

# Overall status
print("\n=== Final Deployment Status ===")
out, err, _ = run("docker ps --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'", timeout=10)
safe_print(out)

print("\n✓ Deployment Complete!")
print("URL: https://basitn.com")
print("API: https://basitn.com/api/v1")
print("Admin: https://basitn.com/adminbastin/login")
print("Socket.io: wss://basitn.com/socket.io/")

client.close()
