import paramiko, sys, ssl, urllib.request

HOST = '77.37.45.161'
PASSWORD = 'd.KB,aw2?mJWnb1?'

client = paramiko.SSHClient()
client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
client.connect(HOST, port=22, username='root', password=PASSWORD, timeout=10)

def run(cmd, timeout=30):
    stdin, stdout, stderr = client.exec_command(cmd, timeout=timeout)
    out = stdout.read().decode('utf-8', errors='replace').strip()
    err = stderr.read().decode('utf-8', errors='replace').strip()
    return out, err, stdout.channel.recv_exit_status()

print("=== Backend health ===")
out, err, _ = run("docker ps --filter name=bastin-backend --format '{{.Status}}'")
print(f"Status: {out}")

print("\n=== Backend logs ===")
out, err, _ = run("docker logs bastin-backend-1 --tail 20 2>&1")
print(out[-2000:])

print("\n=== Check if backend API responds internally ===")
out, err, _ = run("docker exec bastin-backend-1 curl -s -o /dev/null -w '%{http_code}' http://localhost:5000/ 2>/dev/null || echo 'curl failed'")
print(f"Backend root: {out}")

out, err, _ = run("docker exec bastin-backend-1 curl -s -o /dev/null -w '%{http_code}' http://localhost:5000/api/v1/services 2>/dev/null || echo 'curl failed'")
print(f"Backend /api/v1/services: {out}")

# Try via Traefik from inside Docker
out, err, _ = run("docker exec bastin-backend-1 curl -sk -o /dev/null -w '%{http_code}' -H 'Host: basitn.com' https://traefik/api/v1/services 2>/dev/null || echo 'failed'")
print(f"Via Traefik /api/v1/services: {out}")

print("\n=== Web frontend check ===")
out, err, _ = run("docker exec bastin-web-1 curl -s -o /dev/null -w '%{http_code}' http://localhost:80/ 2>/dev/null || echo 'failed'")
print(f"Nginx localhost: {out}")

# Check from external
print("\n=== External HTTP check via Python ===")
ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

try:
    req = urllib.request.Request('https://basitn.com/', headers={'User-Agent': 'curl/8.0', 'Host': 'basitn.com'})
    resp = urllib.request.urlopen(req, timeout=10, context=ctx)
    print(f"Web HTTPS /: {resp.status}")
except Exception as e:
    print(f"Web HTTPS error: {e}")

try:
    req = urllib.request.Request('https://basitn.com/api/v1/services', headers={'User-Agent': 'curl/8.0', 'Host': 'basitn.com'})
    resp = urllib.request.urlopen(req, timeout=10, context=ctx)
    print(f"API /api/v1/services: {resp.status}")
    print(f"Body: {resp.read().decode('utf-8', errors='replace')[:300]}")
except Exception as e:
    print(f"API error: {e}")

client.close()
print("\n=== Done ===")
