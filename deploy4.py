import paramiko, time, sys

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

print("=== Adding Traefik labels to docker-compose ===")

with sftp.open('/bastin/docker-compose.yml', 'r') as f:
    content = f.read().decode('utf-8', errors='replace')

backend_label_block = """
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.bastin-api.rule=Host(`basitn.com`) && (PathPrefix(`/api`) || PathPrefix(`/socket.io`))"
      - "traefik.http.routers.bastin-api.entrypoints=websecure"
      - "traefik.http.routers.bastin-api.tls=true"
      - "traefik.http.routers.bastin-api.tls.certresolver=letsencrypt"
      - "traefik.http.services.bastin-api.loadbalancer.server.port=5000"
"""

web_label_block = """
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.bastin-web.rule=Host(`basitn.com`)"
      - "traefik.http.routers.bastin-web.entrypoints=websecure"
      - "traefik.http.routers.bastin-web.tls=true"
      - "traefik.http.routers.bastin-web.tls.certresolver=letsencrypt"
      - "traefik.http.services.bastin-web.loadbalancer.server.port=80"
"""

# Add labels after networks line for each service
content = content.replace(
    "    networks:\n      - bastin\n\nnetworks:",
    "    networks:\n      - bastin" + backend_label_block + "\nnetworks:"
)

# Find web section and add labels
web_marker = "  web:\n    build:"
web_idx = content.find(web_marker)
if web_idx > 0:
    web_networks = content.find("    networks:", web_idx)
    if web_networks > 0:
        web_networks_end = content.find("\n", web_networks + 15)
        insert_pos = web_networks_end
        content = content[:insert_pos] + web_label_block + content[insert_pos:]

with sftp.open('/bastin/docker-compose.yml', 'w') as f:
    f.write(content)

print("Docker compose updated")
print("\nVerifying labels were added:")
print(content[content.find("backend:"):content.find("backend:")+500])
print("---")
web_pos = content.find("web:")
print(content[web_pos:web_pos+500])

print("\n=== Restarting containers ===")
out, err, code = run("cd /bastin && docker compose up -d 2>&1", timeout=60)
print(out[-800:])
if err: print("ERR:", err[-500:])

print("\n=== Checking Traefik routing ===")
time.sleep(3)
out, err, _ = run("docker inspect bastin-backend-1 --format '{{json .Config.Labels}}' 2>/dev/null | python3 -m json.tool 2>/dev/null")
print("Backend labels:")
print(out[:800])

out, err, _ = run("docker inspect bastin-web-1 --format '{{json .Config.Labels}}' 2>/dev/null | python3 -m json.tool 2>/dev/null")
print("\nWeb labels:")
print(out[:800])

print("\n=== Testing HTTP access ===")
out, err, _ = run("curl -sk -o /dev/null -w '%{http_code}' https://basitn.com/ 2>/dev/null || echo 'Failed'")
print(f"Web (HTTPS): {out}")

out, err, _ = run("curl -sk -o /dev/null -w '%{http_code}' https://basitn.com/api/v1 2>/dev/null || echo 'Failed'")
print(f"API  (HTTPS): {out}")

out, err, _ = run("curl -sk -o /dev/null -w '%{http_code}' http://77.37.45.161/ 2>/dev/null || echo 'Failed'")
print(f"HTTP (IP): {out}")

sftp.close()
client.close()
print("\n=== Done ===")
