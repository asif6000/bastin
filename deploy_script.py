import paramiko, os, sys

host = '77.37.45.161'
password = 'd.KB,aw2?mJWnb1?'

client = paramiko.SSHClient()
client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
client.connect(host, port=22, username='root', password=password, timeout=10)

def run(cmd):
    stdin, stdout, stderr = client.exec_command(cmd)
    out = stdout.read().decode().strip()
    err = stderr.read().decode().strip()
    return out, err

# Check existing PostgreSQL env
out, err = run("docker exec postgresql-c6zn-postgresql-1 env | grep -E 'POSTGRES_|USER|DB' 2>/dev/null")
print("=== PostgreSQL Env ===")
print(out)
if err: print("ERR:", err)

# Check ACME email
out, err = run("docker inspect traefik-traefik-1 --format '{{range .Config.Env}}{{println .}}{{end}}' 2>/dev/null | grep -i email")
print("\n=== Traefik Email ===")
print(out)

# Check Docker networks and available space
out, err = run("docker network ls")
print("\n=== Docker Networks ===")
print(out)

out, err = run("df -h /")
print("\n=== Disk ===")
print(out)

client.close()
